import type {
  ForumCategory,
  ForumComment,
  ForumPost,
  HunterProfile,
  KnownHunter,
  PrivateChatMessage,
  PrivateChatThread,
  PublicHunterProfileResponse,
} from "../types";
import {
  auth,
  banUserInFirestore,
  signInAdminGooglePopup,
  unbanUserInFirestore,
} from "../firebaseConfig";

export const PROFILE_BIO_MAX_CHARS = 300;

export const ADMIN_CODE_STORAGE_KEY = "mhwilds_admin_code";

export const FORUM_POST_MAX_CHARS = 300;
export const PRIVATE_MSG_MAX_CHARS = 4000;
export const NICKNAME_MIN_CHARS = 3;
export const NICKNAME_MAX_CHARS = 20;
export const PASSWORD_MIN_CHARS = 8;
export const PASSWORD_MAX_CHARS = 72;

export const FORUM_CATEGORIES: ForumCategory[] = [
  "Generale",
  "Build & Armi",
  "Aiuto Caccia",
  "Lore & Mostri",
];

const LOCAL_SYNC_EVENT = "mhwilds-forum-sync";
const SESSION_SYNC_EVENT = "mhwilds-session-sync";
const POLL_INTERVAL_MS = 4500;

// Held strictly in JS memory (never written to localStorage/sessionStorage)
// as a fallback for environments where third-party iframe cookies are blocked.
let memorySessionToken: string | null = null;

function emitForumSync(): void {
  try {
    window.dispatchEvent(new CustomEvent(LOCAL_SYNC_EVENT));
  } catch {
    // ignore
  }
}

export function emitSessionSync(profile: HunterProfile | null): void {
  try {
    window.dispatchEvent(
      new CustomEvent<HunterProfile | null>(SESSION_SYNC_EVENT, { detail: profile })
    );
  } catch {
    // ignore
  }
}

export function subscribeToSessionSync(
  listener: (profile: HunterProfile | null) => void
): () => void {
  const handler = (e: Event) => {
    const custom = e as CustomEvent<HunterProfile | null>;
    listener(custom.detail ?? null);
  };
  window.addEventListener(SESSION_SYNC_EVENT, handler);
  return () => window.removeEventListener(SESSION_SYNC_EVENT, handler);
}

export function getStoredAdminCode(): string | null {
  try {
    const val = window.sessionStorage.getItem(ADMIN_CODE_STORAGE_KEY);
    return val && val.trim().length > 0 ? val.trim() : null;
  } catch {
    return null;
  }
}

export function setStoredAdminCode(code: string | null): void {
  try {
    if (code && code.trim().length > 0) {
      window.sessionStorage.setItem(ADMIN_CODE_STORAGE_KEY, code.trim());
    } else {
      window.sessionStorage.removeItem(ADMIN_CODE_STORAGE_KEY);
    }
  } catch {
    // ignore storage failures
  }
}

const DANGEROUS_UNICODE_RE =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g;

export function stripUnsafeChars(raw: string): string {
  return raw.replace(DANGEROUS_UNICODE_RE, "");
}

export function validateNickname(raw: string): {
  valid: boolean;
  cleaned: string;
  error?: string;
} {
  const cleaned = stripUnsafeChars(raw).replace(/\s+/g, " ").trim();
  if (cleaned.length < NICKNAME_MIN_CHARS) {
    return {
      valid: false,
      cleaned,
      error: `Il nickname deve contenere almeno ${NICKNAME_MIN_CHARS} caratteri.`,
    };
  }
  if (cleaned.length > NICKNAME_MAX_CHARS) {
    return {
      valid: false,
      cleaned,
      error: `Il nickname può contenere al massimo ${NICKNAME_MAX_CHARS} caratteri.`,
    };
  }
  if (!/^[a-zA-Z0-9À-ÖØ-öø-ÿ_.\- ]+$/.test(cleaned)) {
    return {
      valid: false,
      cleaned,
      error: "Usa solo lettere, numeri, spazi o i simboli _ . -",
    };
  }
  const alnumCount = (cleaned.match(/[a-zA-Z0-9À-ÖØ-öø-ÿ]/g) || []).length;
  if (alnumCount < 2) {
    return {
      valid: false,
      cleaned,
      error: "Inserisci almeno 2 lettere o numeri.",
    };
  }
  return { valid: true, cleaned };
}

export function validatePassword(raw: string): {
  valid: boolean;
  error?: string;
} {
  if (raw.length < PASSWORD_MIN_CHARS) {
    return {
      valid: false,
      error: `La password deve avere almeno ${PASSWORD_MIN_CHARS} caratteri.`,
    };
  }
  if (raw.length > PASSWORD_MAX_CHARS) {
    return {
      valid: false,
      error: `La password può avere al massimo ${PASSWORD_MAX_CHARS} caratteri.`,
    };
  }
  if (!/[a-zA-Z]/.test(raw) || !/[0-9]/.test(raw)) {
    return {
      valid: false,
      error: "Inserisci almeno una lettera e almeno un numero.",
    };
  }
  return { valid: true };
}

async function apiRequest<T>(
  path: string,
  options: {
    method?: "GET" | "POST" | "PUT" | "DELETE";
    body?: unknown;
  } = {}
): Promise<T> {
  const method = options.method || "GET";
  const headers: Record<string, string> = {
    Accept: "application/json",
  };
  if (method !== "GET") {
    headers["Content-Type"] = "application/json";
    headers["X-Requested-With"] = "XMLHttpRequest";
  }
  if (memorySessionToken) {
    headers["Authorization"] = `Bearer ${memorySessionToken}`;
  }
  const adminCode = getStoredAdminCode();
  if (adminCode) {
    headers["X-Admin-Code"] = adminCode;
  }

  let response: Response;
  try {
    response = await fetch(path, {
      method,
      headers,
      credentials: "include",
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new Error("Connessione al server non riuscita. Verifica la rete e riprova.");
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const serverErr =
      data &&
      typeof data === "object" &&
      "error" in data &&
      typeof (data as { error?: unknown }).error === "string"
        ? (data as { error: string }).error
        : `Errore richiesta (${response.status}).`;
    if (response.status === 401) {
      memorySessionToken = null;
    }
    throw new Error(serverErr);
  }

  return data as T;
}

export function sanitizeSafeImageSrc(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (
    trimmed.startsWith("/assets/") &&
    !trimmed.includes("..") &&
    /^\/assets\/[a-zA-Z0-9_\-\/.]+\.(png|jpe?g|webp)$/i.test(trimmed)
  ) {
    return trimmed;
  }
  if (/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
    return trimmed;
  }
  return undefined;
}

function normalizeProfile(raw: unknown): HunterProfile | null {
  if (!raw || typeof raw !== "object") return null;
  const p = raw as Partial<HunterProfile>;
  if (
    typeof p.userId !== "string" ||
    !p.userId ||
    typeof p.nickname !== "string" ||
    p.nickname.trim().length < NICKNAME_MIN_CHARS
  ) {
    return null;
  }
  return {
    userId: p.userId,
    nickname: stripUnsafeChars(p.nickname).trim(),
    createdAt: typeof p.createdAt === "number" ? p.createdAt : Date.now(),
    locked: true,
    isBanned: Boolean(p.isBanned),
    bio:
      typeof p.bio === "string"
        ? stripUnsafeChars(p.bio).slice(0, PROFILE_BIO_MAX_CHARS)
        : "",
    avatarUrl: sanitizeSafeImageSrc(p.avatarUrl),
    bannerUrl: sanitizeSafeImageSrc(p.bannerUrl),
    isPrivate: Boolean(p.isPrivate),
  };
}

function normalizePost(raw: unknown): ForumPost | null {
  if (!raw || typeof raw !== "object") return null;
  const p = raw as Partial<ForumPost>;
  if (typeof p.id !== "string" || typeof p.content !== "string") return null;
  const category = FORUM_CATEGORIES.includes(p.category as ForumCategory)
    ? (p.category as ForumCategory)
    : "Generale";
  return {
    id: p.id,
    authorId: typeof p.authorId === "string" ? p.authorId : "",
    authorNickname:
      typeof p.authorNickname === "string"
        ? stripUnsafeChars(p.authorNickname)
        : "Cacciatore",
    authorAvatarUrl: sanitizeSafeImageSrc(p.authorAvatarUrl),
    category,
    content: stripUnsafeChars(p.content).slice(0, FORUM_POST_MAX_CHARS),
    createdAt: typeof p.createdAt === "number" ? p.createdAt : Date.now(),
    commentCount:
      typeof p.commentCount === "number" && p.commentCount >= 0
        ? p.commentCount
        : 0,
    isAdmin: Boolean(p.isAdmin),
    pinned: Boolean(p.pinned),
    pinnedAt: typeof p.pinnedAt === "number" ? p.pinnedAt : undefined,
  };
}

function normalizeComment(raw: unknown): ForumComment | null {
  if (!raw || typeof raw !== "object") return null;
  const c = raw as Partial<ForumComment>;
  if (typeof c.id !== "string" || typeof c.content !== "string") return null;
  return {
    id: c.id,
    postId: typeof c.postId === "string" ? c.postId : "",
    authorId: typeof c.authorId === "string" ? c.authorId : "",
    authorNickname:
      typeof c.authorNickname === "string"
        ? stripUnsafeChars(c.authorNickname)
        : "Cacciatore",
    authorAvatarUrl: sanitizeSafeImageSrc(c.authorAvatarUrl),
    content: stripUnsafeChars(c.content).slice(0, FORUM_POST_MAX_CHARS),
    createdAt: typeof c.createdAt === "number" ? c.createdAt : Date.now(),
    isAdmin: Boolean(c.isAdmin),
  };
}

// ============================================================================
// AUTENTICAZIONE CACCIATORE (NICKNAME UNIVOCO + PASSWORD)
// ============================================================================

export async function fetchCurrentSession(): Promise<HunterProfile | null> {
  try {
    const res = await apiRequest<{ authenticated: boolean; profile: unknown }>(
      "/api/auth/me"
    );
    if (!res.authenticated) return null;
    return normalizeProfile(res.profile);
  } catch {
    return null;
  }
}

export async function checkNicknameAvailability(nickname: string): Promise<{
  available: boolean;
  cleaned?: string;
  reason?: string;
}> {
  const check = validateNickname(nickname);
  if (!check.valid) {
    return { available: false, reason: check.error };
  }
  const res = await apiRequest<{
    available: boolean;
    cleaned?: string;
    reason?: string;
  }>(`/api/auth/check-nickname?nickname=${encodeURIComponent(check.cleaned)}`);
  return res;
}

export async function registerHunterAccount(
  rawNickname: string,
  password: string
): Promise<HunterProfile> {
  const nickCheck = validateNickname(rawNickname);
  if (!nickCheck.valid) {
    throw new Error(nickCheck.error || "Nickname non valido.");
  }
  const passCheck = validatePassword(password);
  if (!passCheck.valid) {
    throw new Error(passCheck.error || "Password non valida.");
  }

  const res = await apiRequest<{ profile: unknown; token?: string }>(
    "/api/auth/register",
    {
      method: "POST",
      body: {
        nickname: nickCheck.cleaned,
        password,
      },
    }
  );
  if (typeof res.token === "string" && res.token.length > 0) {
    memorySessionToken = res.token;
  }
  const profile = normalizeProfile(res.profile);
  if (!profile) {
    throw new Error("Risposta registrazione non valida.");
  }
  emitForumSync();
  emitSessionSync(profile);
  return profile;
}

export async function loginHunterAccount(
  rawNickname: string,
  password: string
): Promise<HunterProfile> {
  const nickCheck = validateNickname(rawNickname);
  if (!nickCheck.valid) {
    throw new Error(nickCheck.error || "Nickname non valido.");
  }
  if (!password) {
    throw new Error("Inserisci la tua password.");
  }

  const res = await apiRequest<{ profile: unknown; token?: string }>(
    "/api/auth/login",
    {
      method: "POST",
      body: {
        nickname: nickCheck.cleaned,
        password,
      },
    }
  );
  if (typeof res.token === "string" && res.token.length > 0) {
    memorySessionToken = res.token;
  }
  const profile = normalizeProfile(res.profile);
  if (!profile) {
    throw new Error("Risposta accesso non valida.");
  }
  emitForumSync();
  emitSessionSync(profile);
  return profile;
}

export async function logoutHunterAccount(): Promise<void> {
  try {
    await apiRequest<{ ok: boolean }>("/api/auth/logout", { method: "POST" });
  } finally {
    memorySessionToken = null;
    emitSessionSync(null);
  }
}

export async function updateMyProfile(patch: {
  bio?: string;
  avatarUrl?: string | null;
  bannerUrl?: string | null;
  isPrivate?: boolean;
}): Promise<HunterProfile> {
  const payload: Record<string, unknown> = {};
  if (patch.bio !== undefined) {
    payload.bio = stripUnsafeChars(patch.bio).slice(0, PROFILE_BIO_MAX_CHARS);
  }
  if (patch.avatarUrl !== undefined) {
    payload.avatarUrl = patch.avatarUrl ? sanitizeSafeImageSrc(patch.avatarUrl) ?? null : null;
  }
  if (patch.bannerUrl !== undefined) {
    payload.bannerUrl = patch.bannerUrl ? sanitizeSafeImageSrc(patch.bannerUrl) ?? null : null;
  }
  if (patch.isPrivate !== undefined) {
    payload.isPrivate = Boolean(patch.isPrivate);
  }

  const res = await apiRequest<{ profile: unknown }>("/api/auth/profile", {
    method: "PUT",
    body: payload,
  });
  const profile = normalizeProfile(res.profile);
  if (!profile) {
    throw new Error("Risposta aggiornamento profilo non valida.");
  }
  emitForumSync();
  emitSessionSync(profile);
  return profile;
}

export async function fetchHunterProfile(
  userId: string
): Promise<PublicHunterProfileResponse> {
  const res = await apiRequest<{
    canView?: boolean;
    isPrivate?: boolean;
    isSelf?: boolean;
    profile?: Record<string, unknown>;
    posts?: unknown[];
  }>(`/api/hunters/${encodeURIComponent(userId)}/profile`);

  const rawProfile = res.profile || {};
  const canView = Boolean(res.canView);
  return {
    canView,
    isPrivate: Boolean(res.isPrivate),
    isSelf: Boolean(res.isSelf),
    profile: {
      userId: typeof rawProfile.userId === "string" ? rawProfile.userId : userId,
      nickname:
        typeof rawProfile.nickname === "string"
          ? stripUnsafeChars(rawProfile.nickname)
          : "Cacciatore",
      createdAt:
        canView && typeof rawProfile.createdAt === "number"
          ? rawProfile.createdAt
          : undefined,
      bio:
        canView && typeof rawProfile.bio === "string"
          ? stripUnsafeChars(rawProfile.bio).slice(0, PROFILE_BIO_MAX_CHARS)
          : undefined,
      avatarUrl: canView ? sanitizeSafeImageSrc(rawProfile.avatarUrl) : undefined,
      bannerUrl: canView ? sanitizeSafeImageSrc(rawProfile.bannerUrl) : undefined,
      isPrivate: Boolean(rawProfile.isPrivate ?? res.isPrivate),
      isBanned: Boolean(rawProfile.isBanned),
    },
    posts:
      canView && Array.isArray(res.posts)
        ? res.posts.map(normalizePost).filter((p): p is ForumPost => p !== null)
        : [],
  };
}

// ============================================================================
// FORUM PUBBLICO (MAX 300 BATTUTE)
// ============================================================================

function createPollingSubscription(
  fetcher: () => Promise<void>,
  onError: (err: Error) => void
): () => void {
  let active = true;
  let running = false;

  const run = async () => {
    if (!active || running) return;
    running = true;
    try {
      await fetcher();
    } catch (err) {
      if (active) {
        onError(err instanceof Error ? err : new Error("Errore caricamento dati."));
      }
    } finally {
      running = false;
    }
  };

  void run();
  const timer = window.setInterval(() => {
    void run();
  }, POLL_INTERVAL_MS);

  const onSync = () => {
    void run();
  };
  const onFocus = () => {
    void run();
  };

  window.addEventListener(LOCAL_SYNC_EVENT, onSync);
  window.addEventListener("focus", onFocus);

  return () => {
    active = false;
    window.clearInterval(timer);
    window.removeEventListener(LOCAL_SYNC_EVENT, onSync);
    window.removeEventListener("focus", onFocus);
  };
}

export interface PostsMeta {
  bannedUserIds: string[];
  currentUserBanned: boolean;
}

export function subscribeToPosts(
  onData: (posts: ForumPost[], meta: PostsMeta) => void,
  onError: (err: Error) => void
): () => void {
  return createPollingSubscription(async () => {
    const res = await apiRequest<{
      posts?: unknown[];
      bannedUserIds?: unknown[];
      currentUserBanned?: boolean;
    }>("/api/forum/posts");
    const list = Array.isArray(res.posts)
      ? res.posts.map(normalizePost).filter((p): p is ForumPost => p !== null)
      : [];
    list.sort((a, b) => {
      const aPinned = a.pinned ? 1 : 0;
      const bPinned = b.pinned ? 1 : 0;
      if (aPinned !== bPinned) return bPinned - aPinned;
      if (a.pinned && b.pinned) {
        return (b.pinnedAt || b.createdAt) - (a.pinnedAt || a.createdAt);
      }
      return b.createdAt - a.createdAt;
    });
    const bannedUserIds = Array.isArray(res.bannedUserIds)
      ? res.bannedUserIds.filter((id): id is string => typeof id === "string")
      : [];
    onData(list, {
      bannedUserIds,
      currentUserBanned: Boolean(res.currentUserBanned),
    });
  }, onError);
}

export async function createForumPost(
  category: ForumCategory,
  rawContent: string
): Promise<void> {
  const cleaned = stripUnsafeChars(rawContent).trim();
  if (!cleaned) {
    throw new Error("Scrivi un messaggio prima di pubblicare.");
  }
  if (cleaned.length > FORUM_POST_MAX_CHARS) {
    throw new Error(
      `Il post supera il limite massimo di ${FORUM_POST_MAX_CHARS} battute.`
    );
  }
  await apiRequest<{ post: unknown }>("/api/forum/posts", {
    method: "POST",
    body: { category, content: cleaned },
  });
  emitForumSync();
}

export async function deleteForumPost(postId: string): Promise<void> {
  await apiRequest<{ ok: boolean }>(
    `/api/forum/posts/${encodeURIComponent(postId)}`,
    { method: "DELETE" }
  );
  emitForumSync();
}

export function subscribeToComments(
  postId: string,
  onData: (comments: ForumComment[]) => void,
  onError: (err: Error) => void
): () => void {
  return createPollingSubscription(async () => {
    const res = await apiRequest<{ comments?: unknown[] }>(
      `/api/forum/posts/${encodeURIComponent(postId)}/comments`
    );
    const list = Array.isArray(res.comments)
      ? res.comments
          .map(normalizeComment)
          .filter((c): c is ForumComment => c !== null)
      : [];
    list.sort((a, b) => a.createdAt - b.createdAt);
    onData(list);
  }, onError);
}

export async function createForumComment(
  postId: string,
  rawContent: string
): Promise<void> {
  const cleaned = stripUnsafeChars(rawContent).trim();
  if (!cleaned) {
    throw new Error("Scrivi un commento prima di inviare.");
  }
  if (cleaned.length > FORUM_POST_MAX_CHARS) {
    throw new Error(
      `Il commento supera il limite massimo di ${FORUM_POST_MAX_CHARS} battute.`
    );
  }
  await apiRequest<{ comment: unknown }>(
    `/api/forum/posts/${encodeURIComponent(postId)}/comments`,
    {
      method: "POST",
      body: { content: cleaned },
    }
  );
  emitForumSync();
}

// ============================================================================
// ADMIN SUPREMO (VERIFICA, ELIMINAZIONE, FISSAGGIO E BAN FIRESTORE)
// ============================================================================

export async function verifyAdminCode(code: string): Promise<boolean> {
  const cleaned = code.trim();
  if (!cleaned) {
    throw new Error("Inserisci il Codice Admin.");
  }
  const res = await apiRequest<{ valid?: boolean }>("/api/admin/verify", {
    method: "POST",
    body: { code: cleaned },
  });
  if (!res.valid) {
    throw new Error("Codice Admin non valido.");
  }
  setStoredAdminCode(cleaned);
  emitForumSync();
  return true;
}

export async function deleteForumPostAsAdmin(postId: string): Promise<void> {
  await apiRequest<{ ok: boolean }>(
    `/api/admin/posts/${encodeURIComponent(postId)}`,
    { method: "DELETE" }
  );
  emitForumSync();
}

export async function deleteForumCommentAsAdmin(
  postId: string,
  commentId: string
): Promise<void> {
  await apiRequest<{ ok: boolean }>(
    `/api/admin/posts/${encodeURIComponent(postId)}/comments/${encodeURIComponent(
      commentId
    )}`,
    { method: "DELETE" }
  );
  emitForumSync();
}

export async function togglePinPostAsAdmin(
  postId: string,
  pinned?: boolean
): Promise<void> {
  await apiRequest<{ post: unknown }>(
    `/api/admin/posts/${encodeURIComponent(postId)}/pin`,
    {
      method: "POST",
      body: typeof pinned === "boolean" ? { pinned } : {},
    }
  );
  emitForumSync();
}

export async function banUserAsAdmin(
  userId: string,
  nickname: string
): Promise<{ bannedUserIds: string[]; syncedToFirestore: boolean }> {
  const res = await apiRequest<{ bannedUserIds?: string[] }>("/api/admin/ban", {
    method: "POST",
    body: { userId, nickname },
  });

  let syncedToFirestore = false;
  try {
    if (!auth.currentUser) {
      await signInAdminGooglePopup();
    }
    if (auth.currentUser) {
      await banUserInFirestore(userId, nickname);
      syncedToFirestore = true;
    }
  } catch (err) {
    const code =
      err && typeof err === "object" && "code" in err
        ? String((err as { code?: unknown }).code)
        : "";
    if (
      code !== "auth/popup-closed-by-user" &&
      code !== "auth/cancelled-popup-request" &&
      code !== "auth/popup-blocked"
    ) {
      emitForumSync();
      throw err;
    }
  }

  emitForumSync();
  return {
    bannedUserIds: Array.isArray(res.bannedUserIds) ? res.bannedUserIds : [userId],
    syncedToFirestore,
  };
}

export async function unbanUserAsAdmin(
  userId: string
): Promise<{ bannedUserIds: string[]; syncedToFirestore: boolean }> {
  const res = await apiRequest<{ bannedUserIds?: string[] }>(
    `/api/admin/ban/${encodeURIComponent(userId)}`,
    { method: "DELETE" }
  );

  let syncedToFirestore = false;
  if (auth.currentUser) {
    await unbanUserInFirestore(userId);
    syncedToFirestore = true;
  }

  emitForumSync();
  return {
    bannedUserIds: Array.isArray(res.bannedUserIds) ? res.bannedUserIds : [],
    syncedToFirestore,
  };
}

export async function syncBannedEntriesFromFirestore(
  entries: Array<{ userId: string; nickname?: string }>
): Promise<string[]> {
  if (entries.length === 0) return [];
  const res = await apiRequest<{ bannedUserIds?: string[] }>(
    "/api/admin/banned-sync",
    {
      method: "POST",
      body: { entries },
    }
  );
  emitForumSync();
  return Array.isArray(res.bannedUserIds) ? res.bannedUserIds : [];
}

// ============================================================================
// CHAT PRIVATE 1-A-1
// ============================================================================

export function makePrivateChatId(userIdA: string, userIdB: string): string {
  return [userIdA, userIdB].sort().join("__");
}

export function subscribeToKnownHunters(
  onData: (hunters: KnownHunter[]) => void,
  onError: (err: Error) => void
): () => void {
  return createPollingSubscription(async () => {
    const res = await apiRequest<{ hunters?: unknown[] }>("/api/forum/hunters");
    const list: KnownHunter[] = Array.isArray(res.hunters)
      ? res.hunters
          .filter(
            (h): h is KnownHunter =>
              Boolean(
                h &&
                  typeof h === "object" &&
                  typeof (h as KnownHunter).userId === "string" &&
                  typeof (h as KnownHunter).nickname === "string"
              )
          )
          .map((h) => ({
            userId: h.userId,
            nickname: stripUnsafeChars(h.nickname),
            createdAt: typeof h.createdAt === "number" ? h.createdAt : Date.now(),
            isBanned: Boolean(h.isBanned),
            isPrivate: Boolean(h.isPrivate),
            avatarUrl: sanitizeSafeImageSrc(h.avatarUrl),
          }))
      : [];
    onData(list);
  }, onError);
}

export function subscribeToMyPrivateChats(
  myUserId: string,
  onData: (threads: PrivateChatThread[]) => void,
  onError: (err: Error) => void
): () => void {
  return createPollingSubscription(async () => {
    const res = await apiRequest<{ threads?: unknown[] }>("/api/forum/chats");
    const list: PrivateChatThread[] = Array.isArray(res.threads)
      ? res.threads
          .filter((t): t is PrivateChatThread =>
            Boolean(
              t &&
                typeof t === "object" &&
                typeof (t as PrivateChatThread).chatId === "string" &&
                Array.isArray((t as PrivateChatThread).participants) &&
                (t as PrivateChatThread).participants.includes(myUserId)
            )
          )
          .map((t) => ({
            chatId: t.chatId,
            participants: t.participants,
            participantNames: t.participantNames || {},
            updatedAt: typeof t.updatedAt === "number" ? t.updatedAt : Date.now(),
            lastMessagePreview: stripUnsafeChars(
              String(t.lastMessagePreview || "")
            ),
          }))
      : [];
    list.sort((a, b) => b.updatedAt - a.updatedAt);
    onData(list);
  }, onError);
}

export function subscribeToPrivateMessages(
  peerUserId: string,
  onData: (messages: PrivateChatMessage[]) => void,
  onError: (err: Error) => void
): () => void {
  return createPollingSubscription(async () => {
    const res = await apiRequest<{ messages?: unknown[] }>(
      `/api/forum/chats/${encodeURIComponent(peerUserId)}/messages`
    );
    const list: PrivateChatMessage[] = Array.isArray(res.messages)
      ? res.messages
          .filter(
            (m): m is PrivateChatMessage =>
              Boolean(
                m &&
                  typeof m === "object" &&
                  typeof (m as PrivateChatMessage).id === "string" &&
                  typeof (m as PrivateChatMessage).text === "string"
              )
          )
          .map((m) => ({
            id: m.id,
            chatId: String(m.chatId || ""),
            senderId: String(m.senderId || ""),
            senderNickname: stripUnsafeChars(
              String(m.senderNickname || "Cacciatore")
            ),
            text: stripUnsafeChars(m.text).slice(0, PRIVATE_MSG_MAX_CHARS),
            createdAt: typeof m.createdAt === "number" ? m.createdAt : Date.now(),
          }))
      : [];
    list.sort((a, b) => a.createdAt - b.createdAt);
    onData(list);
  }, onError);
}

export async function sendPrivateMessage(
  peerUserId: string,
  rawText: string
): Promise<void> {
  const cleaned = stripUnsafeChars(rawText).trim();
  if (!cleaned) {
    throw new Error("Scrivi un messaggio da inviare.");
  }
  if (cleaned.length > PRIVATE_MSG_MAX_CHARS) {
    throw new Error(
      `Il messaggio supera il limite di ${PRIVATE_MSG_MAX_CHARS} caratteri.`
    );
  }
  await apiRequest<{ message: unknown }>(
    `/api/forum/chats/${encodeURIComponent(peerUserId)}/messages`,
    {
      method: "POST",
      body: { text: cleaned },
    }
  );
  emitForumSync();
}
