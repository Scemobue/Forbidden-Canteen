import "dotenv/config";
import crypto from "node:crypto";
import fs from "node:fs";
import fsp from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import express, { type NextFunction, type Request, type Response } from "express";

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";
const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, ".data");
const STORE_PATH = path.join(DATA_DIR, "canteen-store.json");
const SECRET_PATH = path.join(DATA_DIR, ".session-secret");

const SESSION_COOKIE_NAME = "mhw_canteen_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days
const FORUM_POST_MAX_CHARS = 300;
const PRIVATE_MSG_MAX_CHARS = 4000;
const NICKNAME_MIN_CHARS = 3;
const NICKNAME_MAX_CHARS = 20;
const PASSWORD_MIN_CHARS = 8;
const PASSWORD_MAX_CHARS = 72;

const ALLOWED_CATEGORIES = [
  "Generale",
  "Build & Armi",
  "Aiuto Caccia",
  "Lore & Mostri",
] as const;

type ForumCategory = (typeof ALLOWED_CATEGORIES)[number];

interface StoredUser {
  userId: string;
  nickname: string;
  nicknameLower: string;
  passwordHash: string; // scrypt "salt:hash"
  createdAt: number;
  isSeedAccount?: boolean;
  bio?: string;
  avatarUrl?: string;
  bannerUrl?: string;
  isPrivate?: boolean;
}

interface StoredPost {
  id: string;
  authorId: string;
  authorNickname: string;
  category: ForumCategory;
  content: string;
  createdAt: number;
  commentCount: number;
  isAdmin?: boolean;
  pinned?: boolean;
  pinnedAt?: number;
}

interface StoredComment {
  id: string;
  postId: string;
  authorId: string;
  authorNickname: string;
  content: string;
  createdAt: number;
  isAdmin?: boolean;
}

interface StoredBannedUser {
  userId: string;
  nickname: string;
  bannedAt: number;
}

interface StoredChatThread {
  chatId: string;
  participants: [string, string];
  participantNames: Record<string, string>;
  updatedAt: number;
  lastMessagePreview: string;
}

interface StoredChatMessage {
  id: string;
  chatId: string;
  senderId: string;
  senderNickname: string;
  text: string;
  createdAt: number;
}

interface StoreData {
  version: number;
  users: Record<string, StoredUser>;
  nickIndex: Record<string, string>; // nicknameLower -> userId
  posts: StoredPost[];
  commentsByPost: Record<string, StoredComment[]>;
  chats: Record<string, StoredChatThread>;
  messagesByChat: Record<string, StoredChatMessage[]>;
  bannedUsers: Record<string, StoredBannedUser>;
}

// ============================================================================
// CRYPTO & SESSION SECRET
// ============================================================================

function ensureDataDirSync(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

function loadOrCreateSessionSecret(): Buffer {
  const fromEnv = process.env.SESSION_SECRET?.trim();
  if (fromEnv && fromEnv.length >= 32) {
    return crypto.createHash("sha256").update(fromEnv).digest();
  }
  ensureDataDirSync();
  try {
    if (fs.existsSync(SECRET_PATH)) {
      const hex = fs.readFileSync(SECRET_PATH, "utf8").trim();
      if (/^[0-9a-f]{64}$/i.test(hex)) {
        return Buffer.from(hex, "hex");
      }
    }
  } catch {
    // regenerate below
  }
  const generated = crypto.randomBytes(32);
  try {
    fs.writeFileSync(SECRET_PATH, generated.toString("hex"), { mode: 0o600 });
  } catch {
    // keep in memory if fs write fails
  }
  return generated;
}

const SESSION_SECRET = loadOrCreateSessionSecret();

// SHA-256 digest for timing-safe verification of the Admin Supremo code
const DEFAULT_ADMIN_CODE_DIGEST_HEX =
  "a885237bb729da4d61c19c1be7b42df4a51c63ea4b15d422f1dc3f6bea99e619";

function getExpectedAdminCodeDigest(): Buffer {
  const configured = process.env.ADMIN_SUPREME_CODE?.trim();
  if (configured) {
    return crypto.createHash("sha256").update(configured).digest();
  }
  return Buffer.from(DEFAULT_ADMIN_CODE_DIGEST_HEX, "hex");
}

function verifyAdminCodeValue(candidate: unknown): boolean {
  if (typeof candidate !== "string") return false;
  const trimmed = candidate.trim();
  if (!trimmed || trimmed.length > 128) return false;
  const candidateDigest = crypto.createHash("sha256").update(trimmed).digest();
  const expectedDigest = getExpectedAdminCodeDigest();
  if (candidateDigest.length !== expectedDigest.length) return false;
  return crypto.timingSafeEqual(candidateDigest, expectedDigest);
}

function isAdminRequest(req: Request): boolean {
  return verifyAdminCodeValue(req.headers["x-admin-code"]);
}

function sortForumPosts(posts: StoredPost[]): StoredPost[] {
  return [...posts].sort((a, b) => {
    const aPinned = a.pinned ? 1 : 0;
    const bPinned = b.pinned ? 1 : 0;
    if (aPinned !== bPinned) return bPinned - aPinned;
    if (a.pinned && b.pinned) {
      return (b.pinnedAt || b.createdAt) - (a.pinnedAt || a.createdAt);
    }
    return b.createdAt - a.createdAt;
  });
}

function hashPasswordScrypt(password: string, saltHex?: string): Promise<string> {
  const salt = saltHex || crypto.randomBytes(16).toString("hex");
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, 64, { N: 16384, r: 8, p: 1 }, (err, derived) => {
      if (err) return reject(err);
      resolve(`${salt}:${derived.toString("hex")}`);
    });
  });
}

async function verifyPasswordScrypt(password: string, stored: string): Promise<boolean> {
  const parts = stored.split(":");
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  try {
    const computed = await hashPasswordScrypt(password, salt);
    const computedHex = computed.split(":")[1];
    const a = Buffer.from(expectedHex, "hex");
    const b = Buffer.from(computedHex, "hex");
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

interface SessionPayload {
  uid: string;
  exp: number;
  nonce: string;
}

function signSessionToken(userId: string): string {
  const payload: SessionPayload = {
    uid: userId,
    exp: Date.now() + SESSION_TTL_MS,
    nonce: crypto.randomBytes(8).toString("hex"),
  };
  const body = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(body)
    .digest("base64url");
  return `${body}.${sig}`;
}

function verifySessionToken(token: string): SessionPayload | null {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  if (!body || !sig || body.length > 512 || sig.length > 128) return null;

  const expectedSig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(body)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const decoded = JSON.parse(
      Buffer.from(body, "base64url").toString("utf8")
    ) as Partial<SessionPayload>;
    if (
      !decoded ||
      typeof decoded.uid !== "string" ||
      typeof decoded.exp !== "number" ||
      decoded.exp <= Date.now()
    ) {
      return null;
    }
    return decoded as SessionPayload;
  } catch {
    return null;
  }
}

// ============================================================================
// SANITIZATION & INPUT VALIDATION
// ============================================================================

const DANGEROUS_UNICODE_RE =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g;

function stripUnsafeChars(raw: string): string {
  return raw.replace(DANGEROUS_UNICODE_RE, "");
}

function sanitizePostContent(raw: unknown, maxLen: number): string {
  if (typeof raw !== "string") return "";
  const cleaned = stripUnsafeChars(raw)
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/\n{4,}/g, "\n\n\n")
    .trim();
  return cleaned.slice(0, maxLen);
}

function validateAndNormalizeNickname(raw: unknown): {
  valid: boolean;
  cleaned: string;
  lower: string;
  error?: string;
} {
  if (typeof raw !== "string") {
    return { valid: false, cleaned: "", lower: "", error: "Nickname non valido." };
  }
  const cleaned = stripUnsafeChars(raw).replace(/\s+/g, " ").trim();
  if (cleaned.length < NICKNAME_MIN_CHARS) {
    return {
      valid: false,
      cleaned,
      lower: cleaned.toLowerCase(),
      error: `Il nickname deve contenere almeno ${NICKNAME_MIN_CHARS} caratteri.`,
    };
  }
  if (cleaned.length > NICKNAME_MAX_CHARS) {
    return {
      valid: false,
      cleaned,
      lower: cleaned.toLowerCase(),
      error: `Il nickname può contenere al massimo ${NICKNAME_MAX_CHARS} caratteri.`,
    };
  }
  if (!/^[a-zA-Z0-9À-ÖØ-öø-ÿ_.\- ]+$/.test(cleaned)) {
    return {
      valid: false,
      cleaned,
      lower: cleaned.toLowerCase(),
      error:
        "Il nickname può contenere solo lettere, numeri, spazi e i simboli _ . -",
    };
  }
  const alnumCount = (cleaned.match(/[a-zA-Z0-9À-ÖØ-öø-ÿ]/g) || []).length;
  if (alnumCount < 2) {
    return {
      valid: false,
      cleaned,
      lower: cleaned.toLowerCase(),
      error: "Il nickname deve contenere almeno 2 lettere o numeri.",
    };
  }
  return { valid: true, cleaned, lower: cleaned.toLowerCase() };
}

const WEAK_PASSWORDS = new Set([
  "12345678",
  "123456789",
  "1234567890",
  "password",
  "password1",
  "qwerty123",
  "abcdefgh",
  "cacciatore",
  "mhwilds1",
]);

function validatePassword(raw: unknown): { valid: boolean; error?: string } {
  if (typeof raw !== "string") {
    return { valid: false, error: "Password non valida." };
  }
  if (raw.length < PASSWORD_MIN_CHARS) {
    return {
      valid: false,
      error: `La password deve contenere almeno ${PASSWORD_MIN_CHARS} caratteri.`,
    };
  }
  if (raw.length > PASSWORD_MAX_CHARS) {
    return {
      valid: false,
      error: `La password non può superare ${PASSWORD_MAX_CHARS} caratteri.`,
    };
  }
  if (!/[a-zA-Z]/.test(raw) || !/[0-9]/.test(raw)) {
    return {
      valid: false,
      error: "La password deve includere almeno una lettera e almeno un numero.",
    };
  }
  if (WEAK_PASSWORDS.has(raw.toLowerCase())) {
    return {
      valid: false,
      error: "Password troppo comune: scegli una combinazione più sicura.",
    };
  }
  return { valid: true };
}

// ============================================================================
// IN-MEMORY SLIDING WINDOW RATE LIMITER
// ============================================================================

interface RateBucket {
  timestamps: number[];
}

const rateBuckets = new Map<string, RateBucket>();

function checkRateLimit(key: string, maxRequests: number, windowMs: number): {
  allowed: boolean;
  retryAfterSec: number;
} {
  const now = Date.now();
  const bucket = rateBuckets.get(key) || { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((t) => now - t < windowMs);
  if (bucket.timestamps.length >= maxRequests) {
    const oldest = bucket.timestamps[0] || now;
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    rateBuckets.set(key, bucket);
    return { allowed: false, retryAfterSec };
  }
  bucket.timestamps.push(now);
  rateBuckets.set(key, bucket);
  return { allowed: true, retryAfterSec: 0 };
}

// Periodically prune stale buckets to prevent unbounded memory growth
setInterval(() => {
  const cutoff = Date.now() - 10 * 60_000;
  for (const [k, b] of rateBuckets.entries()) {
    if (b.timestamps.every((t) => t < cutoff)) {
      rateBuckets.delete(k);
    }
  }
}, 5 * 60_000).unref();

// ============================================================================
// ATOMIC FILE STORE & SEEDING
// ============================================================================

let storeCache: StoreData | null = null;
let writeQueue: Promise<unknown> = Promise.resolve();

function withStoreLock<T>(fn: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(fn, fn);
  writeQueue = next.catch(() => undefined);
  return next;
}

async function createSeedStore(): Promise<StoreData> {
  const now = Date.now();
  const seedSpecs = [
    {
      userId: "seed_kurogane_gs",
      nickname: "Kurogane_GS",
      offsetMs: 3600_000 * 14,
      bio: "Main Spadone e Martello. Sempre alla ricerca di build aggressive con Gore Magala e Arkveld nelle Terre Proibite.",
      avatarUrl: "/assets/monsters/Gore_Magala.webp",
      bannerUrl: "/assets/aistudio/wilds_high_rank_04222627.webp",
    },
    {
      userId: "seed_lyra_bow",
      nickname: "Lyra_Arco",
      offsetMs: 3600_000 * 11,
      bio: "Arciere Tuono & Drago. Disponibile ogni sera per cacce temprate e farm di gemme nelle Piane Ventose.",
      avatarUrl: "/assets/monsters/Rey_Dau.webp",
      bannerUrl: "/assets/aistudio/wilds_low_rank_a6632325.jpeg",
    },
    {
      userId: "seed_fabbro_avis",
      nickname: "Fabbro_Avis",
      offsetMs: 3600_000 * 8,
      bio: "Mastro Forgiatore dell'Avamposto Avis. Catalogo ogni pezzo armatura e ottimizzazione abilità della Gilda.",
      avatarUrl: "/assets/wilds_emblem_transparent.webp",
      bannerUrl: "/assets/aistudio/wilds_Landing_boxtext_4063e9d1.jpeg",
    },
    {
      userId: "seed_nata_wyveria",
      nickname: "Nata_Wyveria",
      offsetMs: 3600_000 * 5,
      bio: "Studioso della lore di Wyveria, dei Guardiani e dei misteri legati al Drago Torch.",
      avatarUrl: "/assets/monsters/Arkveld.webp",
      bannerUrl: "/assets/aistudio/MHWilds-Gogmazios_Key_Art_001_bf5437aa.webp",
    },
  ];

  const users: Record<string, StoredUser> = {};
  const nickIndex: Record<string, string> = {};

  for (const spec of seedSpecs) {
    const unguessable = crypto.randomBytes(24).toString("hex");
    const hash = await hashPasswordScrypt(unguessable);
    const lower = spec.nickname.toLowerCase();
    users[spec.userId] = {
      userId: spec.userId,
      nickname: spec.nickname,
      nicknameLower: lower,
      passwordHash: hash,
      createdAt: now - spec.offsetMs,
      isSeedAccount: true,
      bio: spec.bio,
      avatarUrl: spec.avatarUrl,
      bannerUrl: spec.bannerUrl,
      isPrivate: false,
    };
    nickIndex[lower] = spec.userId;
  }

  const posts: StoredPost[] = [
    {
      id: "seed_post_4",
      authorId: "seed_fabbro_avis",
      authorNickname: "Fabbro_Avis",
      category: "Generale",
      content:
        "Benvenuti nella Bacheca della Gilda! I nickname sono univoci e protetti da password. I post pubblici restano brevi (300 battute); cliccate su un nickname per aprire una chat 1-a-1.",
      createdAt: now - 3600_000 * 1,
      commentCount: 0,
    },
    {
      id: "seed_post_3",
      authorId: "seed_nata_wyveria",
      authorNickname: "Nata_Wyveria",
      category: "Lore & Mostri",
      content:
        "Avete notato come l'armatura dello Spettro Bianco richiami le catene di Wyveria? I Guardiani sembrano forgiati per assorbire l'energia del Drago Torch.",
      createdAt: now - 3600_000 * 2.5,
      commentCount: 0,
    },
    {
      id: "seed_post_2",
      authorId: "seed_lyra_bow",
      authorNickname: "Lyra_Arco",
      category: "Aiuto Caccia",
      content:
        "Cerco cacciatori per farmare Gemme di Arkveld e Zanne Rey Dau temprato stasera nelle Piane Ventose. Chi si unisce mi scriva in chat privata!",
      createdAt: now - 3600_000 * 4,
      commentCount: 1,
    },
    {
      id: "seed_post_1",
      authorId: "seed_kurogane_gs",
      authorNickname: "Kurogane_GS",
      category: "Build & Armi",
      content:
        "Con 4 pezzi Gore Magala β e busto Arkveld Guardiano la frenesia si purifica in due fendenti. Per Spadone consiglio Concentrazione e Istigatore al massimo!",
      createdAt: now - 3600_000 * 6,
      commentCount: 2,
    },
  ];

  const commentsByPost: Record<string, StoredComment[]> = {
    seed_post_1: [
      {
        id: "seed_comment_1",
        postId: "seed_post_1",
        authorId: "seed_fabbro_avis",
        authorNickname: "Fabbro_Avis",
        content:
          "Confermo! Anche con Martello quella combinazione dà +25% affinità quasi costante.",
        createdAt: now - 3600_000 * 5.2,
      },
      {
        id: "seed_comment_2",
        postId: "seed_post_1",
        authorId: "seed_lyra_bow",
        authorNickname: "Lyra_Arco",
        content: "Ottima dritta, la provo subito con Arco Tuono contro Uth Duna.",
        createdAt: now - 3600_000 * 4.5,
      },
    ],
    seed_post_2: [
      {
        id: "seed_comment_3",
        postId: "seed_post_2",
        authorId: "seed_kurogane_gs",
        authorNickname: "Kurogane_GS",
        content: "Ci sono! Ti mando l'ID lobby in chat privata tra dieci minuti.",
        createdAt: now - 3600_000 * 3.4,
      },
    ],
  };

  return {
    version: 1,
    users,
    nickIndex,
    posts,
    commentsByPost,
    chats: {},
    messagesByChat: {},
    bannedUsers: {},
  };
}

async function getStore(): Promise<StoreData> {
  if (storeCache) return storeCache;
  ensureDataDirSync();
  try {
    const raw = await fsp.readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    if (
      parsed &&
      typeof parsed === "object" &&
      parsed.users &&
      parsed.nickIndex &&
      Array.isArray(parsed.posts)
    ) {
      storeCache = {
        version: 1,
        users: parsed.users,
        nickIndex: parsed.nickIndex,
        posts: parsed.posts,
        commentsByPost: parsed.commentsByPost || {},
        chats: parsed.chats || {},
        messagesByChat: parsed.messagesByChat || {},
        bannedUsers: parsed.bannedUsers || {},
      };
      const seedDefaults: Record<
        string,
        { bio: string; avatarUrl: string; bannerUrl: string }
      > = {
        seed_kurogane_gs: {
          bio: "Main Spadone e Martello. Sempre alla ricerca di build aggressive con Gore Magala e Arkveld nelle Terre Proibite.",
          avatarUrl: "/assets/monsters/Gore_Magala.webp",
          bannerUrl: "/assets/aistudio/wilds_high_rank_04222627.webp",
        },
        seed_lyra_bow: {
          bio: "Arciere Tuono & Drago. Disponibile ogni sera per cacce temprate e farm di gemme nelle Piane Ventose.",
          avatarUrl: "/assets/monsters/Rey_Dau.webp",
          bannerUrl: "/assets/aistudio/wilds_low_rank_a6632325.jpeg",
        },
        seed_fabbro_avis: {
          bio: "Mastro Forgiatore dell'Avamposto Avis. Catalogo ogni pezzo armatura e ottimizzazione abilità della Gilda.",
          avatarUrl: "/assets/wilds_emblem_transparent.webp",
          bannerUrl: "/assets/aistudio/wilds_Landing_boxtext_4063e9d1.jpeg",
        },
        seed_nata_wyveria: {
          bio: "Studioso della lore di Wyveria, dei Guardiani e dei misteri legati al Drago Torch.",
          avatarUrl: "/assets/monsters/Arkveld.webp",
          bannerUrl: "/assets/aistudio/MHWilds-Gogmazios_Key_Art_001_bf5437aa.webp",
        },
      };
      for (const [uid, def] of Object.entries(seedDefaults)) {
        const u = storeCache.users[uid];
        if (u && u.isSeedAccount) {
          if (!u.bio) u.bio = def.bio;
          if (!u.avatarUrl) u.avatarUrl = def.avatarUrl;
          if (!u.bannerUrl) u.bannerUrl = def.bannerUrl;
        }
      }
      return storeCache;
    }
  } catch {
    // create fresh seed store
  }
  storeCache = await createSeedStore();
  await persistStore(storeCache);
  return storeCache;
}

async function persistStore(store: StoreData): Promise<void> {
  ensureDataDirSync();
  const tmpPath = `${STORE_PATH}.${crypto.randomBytes(6).toString("hex")}.tmp`;
  await fsp.writeFile(tmpPath, JSON.stringify(store), { mode: 0o600 });
  await fsp.rename(tmpPath, STORE_PATH);
}

// ============================================================================
// HTTP HELPERS (COOKIES, CSRF, AUTH)
// ============================================================================

function parseCookies(req: Request): Record<string, string> {
  const header = req.headers.cookie;
  const result: Record<string, string> = {};
  if (!header) return result;
  for (const chunk of header.split(";")) {
    const eq = chunk.indexOf("=");
    if (eq === -1) continue;
    const key = chunk.slice(0, eq).trim();
    const val = chunk.slice(eq + 1).trim();
    if (key) {
      try {
        result[key] = decodeURIComponent(val);
      } catch {
        result[key] = val;
      }
    }
  }
  return result;
}

function isHttpsRequest(req: Request): boolean {
  const xfProto = req.headers["x-forwarded-proto"];
  if (typeof xfProto === "string" && xfProto.toLowerCase().includes("https")) {
    return true;
  }
  return req.secure;
}

function setSessionCookie(req: Request, res: Response, token: string): void {
  const secure = isHttpsRequest(req);
  const attrs = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`,
    "HttpOnly",
  ];
  if (secure) {
    attrs.push("Secure", "SameSite=None", "Partitioned");
  } else {
    attrs.push("SameSite=Lax");
  }
  res.setHeader("Set-Cookie", attrs.join("; "));
}

function clearSessionCookie(req: Request, res: Response): void {
  const secure = isHttpsRequest(req);
  const attrs = [
    `${SESSION_COOKIE_NAME}=`,
    "Path=/",
    "Max-Age=0",
    "HttpOnly",
  ];
  if (secure) {
    attrs.push("Secure", "SameSite=None", "Partitioned");
  } else {
    attrs.push("SameSite=Lax");
  }
  res.setHeader("Set-Cookie", attrs.join("; "));
}

function extractSessionToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
    const t = authHeader.slice(7).trim();
    if (t) return t;
  }
  const cookies = parseCookies(req);
  return cookies[SESSION_COOKIE_NAME] || null;
}

function getClientIp(req: Request): string {
  const xf = req.headers["x-forwarded-for"];
  if (typeof xf === "string" && xf.length > 0) {
    return xf.split(",")[0].trim();
  }
  return req.ip || req.socket.remoteAddress || "unknown";
}

function getAllowedRequestHosts(req: Request): {
  hosts: Set<string>;
  hostnames: Set<string>;
} {
  const hosts = new Set<string>();
  const hostnames = new Set<string>();

  const addHost = (raw?: string | string[] | null) => {
    if (!raw) return;
    const list = Array.isArray(raw) ? raw : [raw];
    for (const item of list) {
      for (const part of item.split(",")) {
        const cleaned = part.trim().toLowerCase();
        if (!cleaned) continue;
        hosts.add(cleaned);
        const colonIdx = cleaned.lastIndexOf(":");
        const hostnameOnly =
          colonIdx > 0 && !cleaned.includes("]")
            ? cleaned.slice(0, colonIdx)
            : cleaned;
        hostnames.add(hostnameOnly);
      }
    }
  };

  addHost(req.headers.host);
  addHost(req.headers["x-forwarded-host"]);
  if (req.hostname) {
    hostnames.add(req.hostname.toLowerCase());
  }

  const appUrl = process.env.APP_URL?.trim();
  if (appUrl) {
    try {
      const parsed = new URL(appUrl);
      addHost(parsed.host);
      if (parsed.hostname.startsWith("ais-dev-")) {
        addHost(parsed.host.replace(/^ais-dev-/, "ais-pre-"));
      } else if (parsed.hostname.startsWith("ais-pre-")) {
        addHost(parsed.host.replace(/^ais-pre-/, "ais-dev-"));
      }
    } catch {
      // ignore invalid APP_URL
    }
  }

  return { hosts, hostnames };
}

function verifyCsrf(req: Request, res: Response, next: NextFunction): void {
  const method = req.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    next();
    return;
  }
  const xrw = req.headers["x-requested-with"];
  if (xrw !== "XMLHttpRequest") {
    res.status(403).json({
      error: "Richiesta bloccata per sicurezza (header CSRF mancante).",
    });
    return;
  }
  const origin = req.headers.origin;
  if (origin && origin !== "null") {
    try {
      const parsedOrigin = new URL(origin);
      const originHost = parsedOrigin.host.toLowerCase();
      const originHostname = parsedOrigin.hostname.toLowerCase();
      const { hosts, hostnames } = getAllowedRequestHosts(req);
      const isAllowed =
        hosts.size === 0 ||
        hosts.has(originHost) ||
        hostnames.has(originHostname);
      if (!isAllowed) {
        res.status(403).json({
          error: "Origine della richiesta non autorizzata.",
        });
        return;
      }
    } catch {
      res.status(403).json({ error: "Origine non valida." });
      return;
    }
  }
  next();
}

async function getAuthenticatedUser(req: Request): Promise<StoredUser | null> {
  const token = extractSessionToken(req);
  if (!token) return null;
  const payload = verifySessionToken(token);
  if (!payload) return null;
  const store = await getStore();
  return store.users[payload.uid] || null;
}

const PROFILE_BIO_MAX_CHARS = 300;
const AVATAR_DATA_URL_MAX_CHARS = 140_000;
const BANNER_DATA_URL_MAX_CHARS = 360_000;

function validateProfileImageUrl(
  raw: unknown,
  maxDataChars: number,
  allowAssetPaths = true
): { valid: boolean; value?: string; error?: string } {
  if (raw === null || raw === undefined || raw === "") {
    return { valid: true, value: undefined };
  }
  if (typeof raw !== "string") {
    return { valid: false, error: "Formato immagine non valido." };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: true, value: undefined };
  }
  if (trimmed.startsWith("/assets/")) {
    if (!allowAssetPaths) {
      return {
        valid: false,
        error: "Il banner profilo può essere caricato solo dal dispositivo.",
      };
    }
    if (
      !trimmed.includes("..") &&
      /^\/assets\/[a-zA-Z0-9_\-\/.]+\.(png|jpe?g|webp)$/i.test(trimmed)
    ) {
      return { valid: true, value: trimmed };
    }
    return { valid: false, error: "Percorso immagine predefinita non valido." };
  }
  if (trimmed.startsWith("data:image/")) {
    if (trimmed.length > maxDataChars) {
      return {
        valid: false,
        error: "Immagine troppo pesante. Riduci o seleziona un file più leggero.",
      };
    }
    if (/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
      return { valid: true, value: trimmed };
    }
    return {
      valid: false,
      error: "Formato immagine non supportato (ammessi solo PNG, JPG e WEBP).",
    };
  }
  return { valid: false, error: "Sorgente immagine non consentita." };
}

function getVisibleAvatarUrl(
  target: StoredUser | undefined,
  viewerId: string
): string | undefined {
  if (!target || !target.avatarUrl) return undefined;
  if (target.isPrivate && target.userId !== viewerId) return undefined;
  return target.avatarUrl;
}

function toPublicProfile(user: StoredUser, isBanned = false) {
  return {
    userId: user.userId,
    nickname: user.nickname,
    createdAt: user.createdAt,
    locked: true as const,
    isBanned,
    bio: user.bio || "",
    avatarUrl: user.avatarUrl || undefined,
    bannerUrl: user.bannerUrl || undefined,
    isPrivate: Boolean(user.isPrivate),
  };
}

function makePrivateChatId(userIdA: string, userIdB: string): string {
  return [userIdA, userIdB].sort().join("__");
}

// ============================================================================
// EXPRESS APP & API ROUTES
// ============================================================================

async function startServer() {
  await getStore();
  const app = express();
  app.set("trust proxy", 1);

  // Baseline security headers
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("X-XSS-Protection", "0");
    next();
  });

  app.use("/api/auth/profile", express.json({ limit: "640kb" }));
  app.use("/api", express.json({ limit: "32kb" }));
  app.use("/api", verifyCsrf);

  // Handle malformed JSON bodies cleanly
  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith("/api")) {
      if (
        err &&
        typeof err === "object" &&
        "type" in err &&
        (err as { type?: string }).type === "entity.too.large"
      ) {
        res.status(413).json({ error: "Contenuto troppo grande per essere elaborato." });
        return;
      }
      if (err instanceof SyntaxError) {
        res.status(400).json({ error: "Formato JSON non valido." });
        return;
      }
    }
    next(err);
  });

  // 1. Check nickname availability
  app.get("/api/auth/check-nickname", async (req, res) => {
    const ip = getClientIp(req);
    const rl = checkRateLimit(`nickcheck:${ip}`, 60, 60_000);
    if (!rl.allowed) {
      res.status(429).json({
        error: `Troppi controlli rapidi. Riprova tra ${rl.retryAfterSec} secondi.`,
      });
      return;
    }

    const check = validateAndNormalizeNickname(req.query.nickname);
    if (!check.valid) {
      res.json({ available: false, reason: check.error || "Nickname non valido." });
      return;
    }

    const store = await getStore();
    const taken = Boolean(store.nickIndex[check.lower]);
    res.json({
      available: !taken,
      cleaned: check.cleaned,
      reason: taken
        ? "Questo nickname è già registrato da un altro cacciatore."
        : undefined,
    });
  });

  // 2. Get current authenticated session
  app.get("/api/auth/me", async (req, res) => {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      res.json({ authenticated: false, profile: null });
      return;
    }
    const store = await getStore();
    const isBanned = Boolean(store.bannedUsers[user.userId]);
    res.json({ authenticated: true, profile: toPublicProfile(user, isBanned) });
  });

  // 3. Register new unique nickname + password
  app.post("/api/auth/register", async (req, res) => {
    const ip = getClientIp(req);
    const rl = checkRateLimit(`auth:reg:${ip}`, 10, 120_000);
    if (!rl.allowed) {
      res.status(429).json({
        error: `Troppi tentativi di registrazione. Riprova tra ${rl.retryAfterSec} secondi.`,
      });
      return;
    }

    const nickCheck = validateAndNormalizeNickname(req.body?.nickname);
    if (!nickCheck.valid) {
      res.status(400).json({ error: nickCheck.error || "Nickname non valido." });
      return;
    }

    const passCheck = validatePassword(req.body?.password);
    if (!passCheck.valid) {
      res.status(400).json({ error: passCheck.error || "Password non valida." });
      return;
    }

    const password = String(req.body.password);

    try {
      const createdUser = await withStoreLock(async () => {
        const store = await getStore();
        if (store.nickIndex[nickCheck.lower]) {
          return null;
        }
        const userId = `hunter_${crypto.randomUUID()}`;
        const passwordHash = await hashPasswordScrypt(password);
        const user: StoredUser = {
          userId,
          nickname: nickCheck.cleaned,
          nicknameLower: nickCheck.lower,
          passwordHash,
          createdAt: Date.now(),
        };
        store.users[userId] = user;
        store.nickIndex[nickCheck.lower] = userId;
        await persistStore(store);
        return user;
      });

      if (!createdUser) {
        res.status(409).json({
          error:
            "Questo nickname è già in uso (anche con maiuscole/minuscole diverse). Scegline un altro o accedi con la tua password.",
        });
        return;
      }

      const token = signSessionToken(createdUser.userId);
      setSessionCookie(req, res, token);
      res.status(201).json({
        profile: toPublicProfile(createdUser),
        token,
      });
    } catch {
      res.status(500).json({
        error: "Errore interno durante la registrazione. Riprova tra poco.",
      });
    }
  });

  // 4. Login existing hunter with nickname + password
  app.post("/api/auth/login", async (req, res) => {
    const ip = getClientIp(req);
    const nickCheck = validateAndNormalizeNickname(req.body?.nickname);
    const ipLimit = checkRateLimit(`auth:login:ip:${ip}`, 12, 120_000);
    const nickLimit = nickCheck.lower
      ? checkRateLimit(`auth:login:nick:${nickCheck.lower}`, 8, 120_000)
      : { allowed: true, retryAfterSec: 0 };

    if (!ipLimit.allowed || !nickLimit.allowed) {
      const wait = Math.max(ipLimit.retryAfterSec, nickLimit.retryAfterSec);
      res.status(429).json({
        error: `Troppi tentativi di accesso falliti. Attendi ${wait} secondi prima di riprovare.`,
      });
      return;
    }

    const rawPass = typeof req.body?.password === "string" ? req.body.password : "";
    if (!nickCheck.valid || rawPass.length === 0 || rawPass.length > PASSWORD_MAX_CHARS) {
      res.status(401).json({ error: "Nickname o password non corretti." });
      return;
    }

    const store = await getStore();
    const userId = store.nickIndex[nickCheck.lower];
    const user = userId ? store.users[userId] : undefined;

    if (!user || user.isSeedAccount) {
      // Constant-time-like delay to prevent fast user enumeration
      await hashPasswordScrypt(rawPass, "00000000000000000000000000000000");
      res.status(401).json({ error: "Nickname o password non corretti." });
      return;
    }

    const ok = await verifyPasswordScrypt(rawPass, user.passwordHash);
    if (!ok) {
      res.status(401).json({ error: "Nickname o password non corretti." });
      return;
    }

    const token = signSessionToken(user.userId);
    setSessionCookie(req, res, token);
    const isBanned = Boolean(store.bannedUsers[user.userId]);
    res.json({
      profile: toPublicProfile(user, isBanned),
      token,
    });
  });

  // 5. Logout
  app.post("/api/auth/logout", (req, res) => {
    clearSessionCookie(req, res);
    res.json({ ok: true });
  });

  // 5b. Update authenticated hunter profile (avatar, banner, bio, privacy)
  app.put("/api/auth/profile", async (req, res) => {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      res.status(401).json({ error: "Sessione non valida. Effettua l'accesso." });
      return;
    }

    const rl = checkRateLimit(`profile:${user.userId}`, 20, 60_000);
    if (!rl.allowed) {
      res.status(429).json({
        error: `Troppi aggiornamenti rapidi. Riprova tra ${rl.retryAfterSec} secondi.`,
      });
      return;
    }

    const body = (req.body && typeof req.body === "object" ? req.body : {}) as Record<string, unknown>;

    let nextBio = user.bio || "";
    if ("bio" in body) {
      if (typeof body.bio !== "string") {
        res.status(400).json({ error: "Bio non valida." });
        return;
      }
      const rawBio = stripUnsafeChars(body.bio).trim();
      if (rawBio.length > PROFILE_BIO_MAX_CHARS) {
        res.status(400).json({
          error: `La bio può contenere al massimo ${PROFILE_BIO_MAX_CHARS} caratteri.`,
        });
        return;
      }
      nextBio = sanitizePostContent(rawBio, PROFILE_BIO_MAX_CHARS);
    }

    let nextAvatar = user.avatarUrl;
    if ("avatarUrl" in body) {
      const check = validateProfileImageUrl(body.avatarUrl, AVATAR_DATA_URL_MAX_CHARS);
      if (!check.valid) {
        res.status(400).json({ error: check.error || "Foto profilo non valida." });
        return;
      }
      nextAvatar = check.value;
    }

    let nextBanner = user.bannerUrl;
    if ("bannerUrl" in body) {
      const check = validateProfileImageUrl(
        body.bannerUrl,
        BANNER_DATA_URL_MAX_CHARS,
        false
      );
      if (!check.valid) {
        res.status(400).json({ error: check.error || "Banner profilo non valido." });
        return;
      }
      nextBanner = check.value;
    }

    let nextPrivate = Boolean(user.isPrivate);
    if ("isPrivate" in body) {
      if (typeof body.isPrivate !== "boolean") {
        res.status(400).json({ error: "Impostazione privacy non valida." });
        return;
      }
      nextPrivate = body.isPrivate;
    }

    const updated = await withStoreLock(async () => {
      const store = await getStore();
      const target = store.users[user.userId];
      if (!target) return null;
      target.bio = nextBio;
      if (nextAvatar) target.avatarUrl = nextAvatar;
      else delete target.avatarUrl;
      if (nextBanner) target.bannerUrl = nextBanner;
      else delete target.bannerUrl;
      target.isPrivate = nextPrivate;
      await persistStore(store);
      return {
        user: target,
        isBanned: Boolean(store.bannedUsers[target.userId]),
      };
    });

    if (!updated) {
      res.status(404).json({ error: "Account non trovato." });
      return;
    }

    res.json({ profile: toPublicProfile(updated.user, updated.isBanned) });
  });

  // 6. List public posts + ban info
  app.get("/api/forum/posts", async (req, res) => {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      res.status(401).json({ error: "Devi accedere con il tuo profilo cacciatore." });
      return;
    }
    const store = await getStore();
    const posts = sortForumPosts(store.posts)
      .slice(0, 100)
      .map((p) => {
        const avatar = getVisibleAvatarUrl(store.users[p.authorId], user.userId);
        return avatar ? { ...p, authorAvatarUrl: avatar } : p;
      });
    res.json({
      posts,
      bannedUserIds: Object.keys(store.bannedUsers),
      currentUserBanned: Boolean(store.bannedUsers[user.userId]),
    });
  });

  // 7. Create public post (author derived strictly from authenticated session)
  app.post("/api/forum/posts", async (req, res) => {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      res.status(401).json({ error: "Sessione non valida. Effettua nuovamente l'accesso." });
      return;
    }

    const storePreCheck = await getStore();
    const isAdminAuthor = isAdminRequest(req);
    if (storePreCheck.bannedUsers[user.userId] && !isAdminAuthor) {
      res.status(403).json({
        error:
          "Il tuo account è stato bannato da un amministratore e non può pubblicare nuovi post.",
      });
      return;
    }

    const rl = checkRateLimit(`post:${user.userId}`, 6, 60_000);
    if (!rl.allowed) {
      res.status(429).json({
        error: `Stai pubblicando troppo velocemente. Attendi ${rl.retryAfterSec} secondi.`,
      });
      return;
    }

    const rawCat = req.body?.category;
    const category = ALLOWED_CATEGORIES.includes(rawCat) ? (rawCat as ForumCategory) : null;
    if (!category) {
      res.status(400).json({ error: "Categoria del post non valida." });
      return;
    }

    const rawContent = typeof req.body?.content === "string" ? stripUnsafeChars(req.body.content) : "";
    const trimmedRaw = rawContent.trim();
    if (!trimmedRaw) {
      res.status(400).json({ error: "Scrivi un messaggio prima di pubblicare." });
      return;
    }
    if (trimmedRaw.length > FORUM_POST_MAX_CHARS) {
      res.status(400).json({
        error: `Il post supera il limite massimo di ${FORUM_POST_MAX_CHARS} battute.`,
      });
      return;
    }

    const content = sanitizePostContent(trimmedRaw, FORUM_POST_MAX_CHARS);
    if (!content) {
      res.status(400).json({ error: "Il messaggio non contiene testo valido." });
      return;
    }

    const created = await withStoreLock(async () => {
      const store = await getStore();
      if (store.bannedUsers[user.userId] && !isAdminAuthor) {
        return null;
      }
      const post: StoredPost = {
        id: `post_${crypto.randomUUID()}`,
        authorId: user.userId,
        authorNickname: user.nickname,
        category,
        content,
        createdAt: Date.now(),
        commentCount: 0,
        ...(isAdminAuthor ? { isAdmin: true } : {}),
      };
      store.posts.unshift(post);
      if (store.posts.length > 500) {
        store.posts = store.posts.slice(0, 500);
      }
      await persistStore(store);
      return post;
    });

    if (!created) {
      res.status(403).json({
        error:
          "Il tuo account è stato bannato da un amministratore e non può pubblicare nuovi post.",
      });
      return;
    }

    res.status(201).json({
      post: user.avatarUrl
        ? { ...created, authorAvatarUrl: user.avatarUrl }
        : created,
    });
  });

  // 8. Delete own post (or any post when valid X-Admin-Code is presented)
  app.delete("/api/forum/posts/:postId", async (req, res) => {
    const user = await getAuthenticatedUser(req);
    const adminOverride = isAdminRequest(req);
    if (!user && !adminOverride) {
      res.status(401).json({ error: "Sessione non valida." });
      return;
    }

    const postId = String(req.params.postId || "");
    const outcome = await withStoreLock(async () => {
      const store = await getStore();
      const idx = store.posts.findIndex((p) => p.id === postId);
      if (idx === -1) return "not_found" as const;
      if (!adminOverride && store.posts[idx].authorId !== user?.userId) {
        return "forbidden" as const;
      }
      store.posts.splice(idx, 1);
      delete store.commentsByPost[postId];
      await persistStore(store);
      return "deleted" as const;
    });

    if (outcome === "not_found") {
      res.status(404).json({ error: "Post non trovato." });
      return;
    }
    if (outcome === "forbidden") {
      res.status(403).json({ error: "Puoi eliminare solo i tuoi post." });
      return;
    }
    res.json({ ok: true });
  });

  // 9. Get comments for a post
  app.get("/api/forum/posts/:postId/comments", async (req, res) => {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      res.status(401).json({ error: "Sessione non valida." });
      return;
    }
    const postId = String(req.params.postId || "");
    const store = await getStore();
    const list = [...(store.commentsByPost[postId] || [])]
      .sort((a, b) => a.createdAt - b.createdAt)
      .map((c) => {
        const avatar = getVisibleAvatarUrl(store.users[c.authorId], user.userId);
        return avatar ? { ...c, authorAvatarUrl: avatar } : c;
      });
    res.json({ comments: list });
  });

  // 10. Create comment on a post
  app.post("/api/forum/posts/:postId/comments", async (req, res) => {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      res.status(401).json({ error: "Sessione non valida." });
      return;
    }

    const storePreCheck = await getStore();
    const isAdminAuthor = isAdminRequest(req);
    if (storePreCheck.bannedUsers[user.userId] && !isAdminAuthor) {
      res.status(403).json({
        error:
          "Il tuo account è stato bannato da un amministratore e non può pubblicare commenti.",
      });
      return;
    }

    const rl = checkRateLimit(`comment:${user.userId}`, 12, 60_000);
    if (!rl.allowed) {
      res.status(429).json({
        error: `Stai commentando troppo velocemente. Attendi ${rl.retryAfterSec} secondi.`,
      });
      return;
    }

    const postId = String(req.params.postId || "");
    const rawContent = typeof req.body?.content === "string" ? stripUnsafeChars(req.body.content) : "";
    const trimmedRaw = rawContent.trim();
    if (!trimmedRaw) {
      res.status(400).json({ error: "Scrivi un commento prima di inviare." });
      return;
    }
    if (trimmedRaw.length > FORUM_POST_MAX_CHARS) {
      res.status(400).json({
        error: `Il commento supera il limite massimo di ${FORUM_POST_MAX_CHARS} battute.`,
      });
      return;
    }

    const content = sanitizePostContent(trimmedRaw, FORUM_POST_MAX_CHARS);
    if (!content) {
      res.status(400).json({ error: "Il commento non contiene testo valido." });
      return;
    }

    const result = await withStoreLock(async () => {
      const store = await getStore();
      if (store.bannedUsers[user.userId] && !isAdminAuthor) {
        return "banned" as const;
      }
      const post = store.posts.find((p) => p.id === postId);
      if (!post) return null;
      const list = store.commentsByPost[postId] || [];
      const comment: StoredComment = {
        id: `comment_${crypto.randomUUID()}`,
        postId,
        authorId: user.userId,
        authorNickname: user.nickname,
        content,
        createdAt: Date.now(),
        ...(isAdminAuthor ? { isAdmin: true } : {}),
      };
      list.push(comment);
      store.commentsByPost[postId] = list;
      post.commentCount = list.length;
      await persistStore(store);
      return comment;
    });

    if (result === "banned") {
      res.status(403).json({
        error:
          "Il tuo account è stato bannato da un amministratore e non può pubblicare commenti.",
      });
      return;
    }
    if (!result) {
      res.status(404).json({ error: "Il post non esiste più." });
      return;
    }
    res.status(201).json({
      comment: user.avatarUrl
        ? { ...result, authorAvatarUrl: user.avatarUrl }
        : result,
    });
  });

  // 11. List known hunters
  app.get("/api/forum/hunters", async (req, res) => {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      res.status(401).json({ error: "Sessione non valida." });
      return;
    }
    const store = await getStore();
    const hunters = Object.values(store.users)
      .map((u) => {
        const avatar = getVisibleAvatarUrl(u, user.userId);
        return {
          userId: u.userId,
          nickname: u.nickname,
          createdAt: u.createdAt,
          isBanned: Boolean(store.bannedUsers[u.userId]),
          isPrivate: Boolean(u.isPrivate),
          ...(avatar ? { avatarUrl: avatar } : {}),
        };
      })
      .sort((a, b) => b.createdAt - a.createdAt);
    res.json({ hunters });
  });

  // 11b. View dedicated hunter profile (server-enforced privacy check)
  app.get("/api/hunters/:userId/profile", async (req, res) => {
    const viewer = await getAuthenticatedUser(req);
    if (!viewer) {
      res.status(401).json({ error: "Devi accedere con il tuo account per vedere i profili." });
      return;
    }

    const userId = String(req.params.userId || "").trim();
    if (!userId || userId.length > 128 || !/^[a-zA-Z0-9_\-]+$/.test(userId)) {
      res.status(400).json({ error: "ID cacciatore non valido." });
      return;
    }

    const store = await getStore();
    const target = store.users[userId];
    if (!target) {
      res.status(404).json({ error: "Cacciatore non trovato." });
      return;
    }

    const isSelf = viewer.userId === target.userId;
    const isPrivate = Boolean(target.isPrivate);

    if (!isSelf && isPrivate) {
      res.json({
        canView: false,
        isPrivate: true,
        isSelf: false,
        profile: {
          userId: target.userId,
          nickname: target.nickname,
          isPrivate: true,
        },
        posts: [],
      });
      return;
    }

    const avatar = target.avatarUrl || undefined;
    const posts = sortForumPosts(
      store.posts.filter((p) => p.authorId === target.userId)
    )
      .slice(0, 50)
      .map((p) => (avatar ? { ...p, authorAvatarUrl: avatar } : p));

    res.json({
      canView: true,
      isPrivate,
      isSelf,
      profile: {
        userId: target.userId,
        nickname: target.nickname,
        createdAt: target.createdAt,
        bio: target.bio || "",
        avatarUrl: avatar,
        bannerUrl: target.bannerUrl || undefined,
        isPrivate,
        isBanned: Boolean(store.bannedUsers[target.userId]),
      },
      posts,
    });
  });

  // =========================================================================
  // ADMIN SUPREMO ROUTES (Verificati server-side tramite X-Admin-Code)
  // =========================================================================

  // Verify secret Admin Supremo code
  app.post("/api/admin/verify", (req, res) => {
    const ip = getClientIp(req);
    const rl = checkRateLimit(`admin:verify:${ip}`, 15, 120_000);
    if (!rl.allowed) {
      res.status(429).json({
        valid: false,
        error: `Troppi tentativi errati. Attendi ${rl.retryAfterSec} secondi.`,
      });
      return;
    }
    const candidate = req.body?.code ?? req.headers["x-admin-code"];
    if (!verifyAdminCodeValue(candidate)) {
      res.status(403).json({ valid: false, error: "Codice Admin non valido." });
      return;
    }
    res.json({ valid: true });
  });

  // Admin: immediately delete any post
  app.delete("/api/admin/posts/:postId", async (req, res) => {
    if (!isAdminRequest(req)) {
      res.status(403).json({ error: "Accesso Admin Supremo richiesto." });
      return;
    }
    const postId = String(req.params.postId || "");
    const deleted = await withStoreLock(async () => {
      const store = await getStore();
      const idx = store.posts.findIndex((p) => p.id === postId);
      if (idx === -1) return false;
      store.posts.splice(idx, 1);
      delete store.commentsByPost[postId];
      await persistStore(store);
      return true;
    });
    if (!deleted) {
      res.status(404).json({ error: "Post non trovato." });
      return;
    }
    res.json({ ok: true });
  });

  // Admin: immediately delete any comment
  app.delete("/api/admin/posts/:postId/comments/:commentId", async (req, res) => {
    if (!isAdminRequest(req)) {
      res.status(403).json({ error: "Accesso Admin Supremo richiesto." });
      return;
    }
    const postId = String(req.params.postId || "");
    const commentId = String(req.params.commentId || "");
    const outcome = await withStoreLock(async () => {
      const store = await getStore();
      const list = store.commentsByPost[postId];
      if (!list) return "not_found" as const;
      const idx = list.findIndex((c) => c.id === commentId);
      if (idx === -1) return "not_found" as const;
      list.splice(idx, 1);
      const post = store.posts.find((p) => p.id === postId);
      if (post) {
        post.commentCount = list.length;
      }
      await persistStore(store);
      return "deleted" as const;
    });
    if (outcome === "not_found") {
      res.status(404).json({ error: "Commento non trovato." });
      return;
    }
    res.json({ ok: true });
  });

  // Admin: pin/unpin post at top of forum
  app.post("/api/admin/posts/:postId/pin", async (req, res) => {
    if (!isAdminRequest(req)) {
      res.status(403).json({ error: "Accesso Admin Supremo richiesto." });
      return;
    }
    const postId = String(req.params.postId || "");
    const updatedPost = await withStoreLock(async () => {
      const store = await getStore();
      const post = store.posts.find((p) => p.id === postId);
      if (!post) return null;
      const nextPinned =
        typeof req.body?.pinned === "boolean" ? req.body.pinned : !post.pinned;
      post.pinned = nextPinned;
      post.pinnedAt = nextPinned ? Date.now() : undefined;
      await persistStore(store);
      return post;
    });
    if (!updatedPost) {
      res.status(404).json({ error: "Post non trovato." });
      return;
    }
    res.json({ post: updatedPost });
  });

  // Admin: ban user ID
  app.post("/api/admin/ban", async (req, res) => {
    if (!isAdminRequest(req)) {
      res.status(403).json({ error: "Accesso Admin Supremo richiesto." });
      return;
    }
    const userId = typeof req.body?.userId === "string" ? req.body.userId.trim() : "";
    if (!userId || userId.length > 128 || !/^[a-zA-Z0-9_\-]+$/.test(userId)) {
      res.status(400).json({ error: "ID utente non valido." });
      return;
    }
    const rawNick =
      typeof req.body?.nickname === "string"
        ? stripUnsafeChars(req.body.nickname).trim().slice(0, NICKNAME_MAX_CHARS)
        : "";
    const bannedUserIds = await withStoreLock(async () => {
      const store = await getStore();
      const knownUser = store.users[userId];
      store.bannedUsers[userId] = {
        userId,
        nickname: rawNick || knownUser?.nickname || "Cacciatore",
        bannedAt: Date.now(),
      };
      await persistStore(store);
      return Object.keys(store.bannedUsers);
    });
    res.json({ ok: true, bannedUserIds });
  });

  // Admin: unban user ID
  app.delete("/api/admin/ban/:userId", async (req, res) => {
    if (!isAdminRequest(req)) {
      res.status(403).json({ error: "Accesso Admin Supremo richiesto." });
      return;
    }
    const userId = String(req.params.userId || "").trim();
    const bannedUserIds = await withStoreLock(async () => {
      const store = await getStore();
      delete store.bannedUsers[userId];
      await persistStore(store);
      return Object.keys(store.bannedUsers);
    });
    res.json({ ok: true, bannedUserIds });
  });

  // Admin: sync banned userIds mirrored from Firestore
  app.post("/api/admin/banned-sync", async (req, res) => {
    if (!isAdminRequest(req)) {
      res.status(403).json({ error: "Accesso Admin Supremo richiesto." });
      return;
    }
    const rawEntries = Array.isArray(req.body?.entries) ? req.body.entries.slice(0, 200) : [];
    const bannedUserIds = await withStoreLock(async () => {
      const store = await getStore();
      for (const item of rawEntries) {
        if (
          item &&
          typeof item === "object" &&
          typeof item.userId === "string" &&
          /^[a-zA-Z0-9_\-]+$/.test(item.userId) &&
          item.userId.length <= 128
        ) {
          if (!store.bannedUsers[item.userId]) {
            store.bannedUsers[item.userId] = {
              userId: item.userId,
              nickname:
                typeof item.nickname === "string"
                  ? stripUnsafeChars(item.nickname).slice(0, NICKNAME_MAX_CHARS)
                  : store.users[item.userId]?.nickname || "Cacciatore",
              bannedAt: Date.now(),
            };
          }
        }
      }
      await persistStore(store);
      return Object.keys(store.bannedUsers);
    });
    res.json({ ok: true, bannedUserIds });
  });

  // 12. List my private chat threads ONLY
  app.get("/api/forum/chats", async (req, res) => {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      res.status(401).json({ error: "Sessione non valida." });
      return;
    }
    const store = await getStore();
    const threads = Object.values(store.chats)
      .filter((t) => t.participants.includes(user.userId))
      .sort((a, b) => b.updatedAt - a.updatedAt);
    res.json({ threads });
  });

  // 13. Get private messages with specific peer (strict participant check)
  app.get("/api/forum/chats/:peerId/messages", async (req, res) => {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      res.status(401).json({ error: "Sessione non valida." });
      return;
    }
    const peerId = String(req.params.peerId || "");
    if (!peerId || peerId === user.userId) {
      res.status(400).json({ error: "Destinatario non valido." });
      return;
    }

    const store = await getStore();
    const chatId = makePrivateChatId(user.userId, peerId);
    const thread = store.chats[chatId];
    if (thread && !thread.participants.includes(user.userId)) {
      res.status(403).json({ error: "Accesso negato alla conversazione." });
      return;
    }

    const messages = [...(store.messagesByChat[chatId] || [])]
      .sort((a, b) => a.createdAt - b.createdAt)
      .slice(-200);
    res.json({ messages });
  });

  // 14. Send private message to peer
  app.post("/api/forum/chats/:peerId/messages", async (req, res) => {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      res.status(401).json({ error: "Sessione non valida." });
      return;
    }

    const rl = checkRateLimit(`dm:${user.userId}`, 25, 60_000);
    if (!rl.allowed) {
      res.status(429).json({
        error: `Stai inviando troppi messaggi. Attendi ${rl.retryAfterSec} secondi.`,
      });
      return;
    }

    const peerId = String(req.params.peerId || "");
    if (!peerId || peerId === user.userId) {
      res.status(400).json({ error: "Non puoi inviare messaggi privati a te stesso." });
      return;
    }

    const rawText = typeof req.body?.text === "string" ? stripUnsafeChars(req.body.text) : "";
    const trimmed = rawText.trim();
    if (!trimmed) {
      res.status(400).json({ error: "Scrivi un messaggio da inviare." });
      return;
    }
    if (trimmed.length > PRIVATE_MSG_MAX_CHARS) {
      res.status(400).json({
        error: `Il messaggio privato non può superare ${PRIVATE_MSG_MAX_CHARS} caratteri per singolo invio.`,
      });
      return;
    }

    const text = sanitizePostContent(trimmed, PRIVATE_MSG_MAX_CHARS);
    if (!text) {
      res.status(400).json({ error: "Il messaggio non contiene testo valido." });
      return;
    }

    const result = await withStoreLock(async () => {
      const store = await getStore();
      const peer = store.users[peerId];
      if (!peer) return null;

      const chatId = makePrivateChatId(user.userId, peerId);
      const participants = [user.userId, peerId].sort() as [string, string];
      const preview = text.length > 90 ? `${text.slice(0, 90)}…` : text;
      const now = Date.now();

      store.chats[chatId] = {
        chatId,
        participants,
        participantNames: {
          [user.userId]: user.nickname,
          [peerId]: peer.nickname,
        },
        updatedAt: now,
        lastMessagePreview: preview,
      };

      const msg: StoredChatMessage = {
        id: `msg_${crypto.randomUUID()}`,
        chatId,
        senderId: user.userId,
        senderNickname: user.nickname,
        text,
        createdAt: now,
      };

      const list = store.messagesByChat[chatId] || [];
      list.push(msg);
      if (list.length > 400) {
        store.messagesByChat[chatId] = list.slice(-400);
      } else {
        store.messagesByChat[chatId] = list;
      }

      await persistStore(store);
      return msg;
    });

    if (!result) {
      res.status(404).json({ error: "Cacciatore destinatario non trovato." });
      return;
    }
    res.status(201).json({ message: result });
  });

  // Health check endpoint for hosting & uptime monitors
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, status: "healthy" });
  });

  // Catch-all for unknown /api routes
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "Endpoint non trovato." });
  });

  const resolvePublicOrigin = (req: Request): string => {
    const xfProto = typeof req.headers["x-forwarded-proto"] === "string"
      ? req.headers["x-forwarded-proto"].split(",")[0].trim().toLowerCase()
      : "";
    const proto = xfProto === "https" || xfProto === "http" ? xfProto : req.secure ? "https" : "http";
    const xfHost = typeof req.headers["x-forwarded-host"] === "string"
      ? req.headers["x-forwarded-host"].split(",")[0].trim()
      : "";
    const candidateHost = xfHost || (typeof req.headers.host === "string" ? req.headers.host.trim() : "");
    if (candidateHost && /^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(candidateHost)) {
      return `${proto}://${candidateHost}`;
    }
    const envUrl = process.env.APP_URL?.trim();
    if (envUrl) {
      try {
        return new URL(envUrl).origin;
      } catch {
        // ignore invalid APP_URL
      }
    }
    return `http://localhost:${PORT}`;
  };

  // Dynamic robots.txt & sitemap.xml with resolved site origin
  app.get("/robots.txt", (req, res) => {
    const origin = resolvePublicOrigin(req);
    res.type("text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.send(
      [
        "User-agent: *",
        "Allow: /",
        "Disallow: /api/",
        "Disallow: /barrothxxx",
        "Disallow: /BarrothXXX",
        `Sitemap: ${origin}/sitemap.xml`,
        "",
      ].join("\n")
    );
  });

  app.get("/sitemap.xml", (req, res) => {
    const origin = resolvePublicOrigin(req);
    res.type("application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/xmlns/sitemap/0.9">
  <url>
    <loc>${origin}/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`);
  });

  const httpServer = http.createServer(app);

  // Frontend middleware (Vite in dev, static dist in prod)
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: { server: httpServer },
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(ROOT_DIR, "dist");
    const distIndexPath = path.join(distDir, "index.html");

    app.use(
      express.static(distDir, {
        index: false,
        setHeaders: (res, filePath) => {
          const base = path.basename(filePath);
          if (base === "sw.js" || base === "registerSW.js" || base.startsWith("workbox-")) {
            res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
          } else if (base === "manifest.webmanifest") {
            res.setHeader("Content-Type", "application/manifest+json; charset=utf-8");
            res.setHeader("Cache-Control", "no-cache");
          } else if (filePath.includes(`${path.sep}assets${path.sep}`) && /\.[a-f0-9]{8}\.(js|css)$/i.test(base)) {
            res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          } else if (base.endsWith(".png") || base.endsWith(".jpg") || base.endsWith(".webp") || base.endsWith(".svg")) {
            res.setHeader("Cache-Control", "public, max-age=86400");
          }
        },
      })
    );

    let cachedDistHtml: string | null = null;
    app.use(async (req, res) => {
      try {
        if (!cachedDistHtml) {
          cachedDistHtml = await fsp.readFile(distIndexPath, "utf8");
        }
        const origin = resolvePublicOrigin(req);
        const safeOrigin = origin.replace(/"/g, "");
        const html = cachedDistHtml
          .replace('</head>', `  <link rel="canonical" href="${safeOrigin}/" />\n  </head>`)
          .replace('<meta property="og:url" content="/" />', `<meta property="og:url" content="${safeOrigin}/" />`)
          .replace('<meta property="og:image" content="/og-image.jpg" />', `<meta property="og:image" content="${safeOrigin}/og-image.jpg" />`)
          .replace('<meta name="twitter:image" content="/og-image.jpg" />', `<meta name="twitter:image" content="${safeOrigin}/og-image.jpg" />`);
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.setHeader("Cache-Control", "no-cache");
        res.send(html);
      } catch {
        res.sendFile(distIndexPath);
      }
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server active on http://0.0.0.0:${PORT} (${IS_PROD ? "prod" : "dev"})`);
  });
}

void startServer();
