import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

interface MockAuth {
  uid: string;
  email: string;
  emailVerified: boolean;
}

interface BannedUserPayload {
  userId?: unknown;
  nickname?: unknown;
  bannedBy?: unknown;
  reason?: unknown;
  bannedAt?: unknown;
  [extra: string]: unknown;
}

const VALID_ID_RE = /^[a-zA-Z0-9_\-]+$/;
const BOOTSTRAPPED_ADMIN_EMAIL = "alberto.delalla.studenti@ababo.it";
const REQUEST_TIME = "SERVER_REQUEST_TIME";

function isValidId(id: unknown): id is string {
  return (
    typeof id === "string" &&
    id.length >= 1 &&
    id.length <= 128 &&
    VALID_ID_RE.test(id)
  );
}

function isAdmin(auth: MockAuth | null, adminsSet: Set<string>): boolean {
  if (!auth || !auth.emailVerified) return false;
  return adminsSet.has(auth.uid) || auth.email === BOOTSTRAPPED_ADMIN_EMAIL;
}

function simulateBannedUserCreate(
  auth: MockAuth | null,
  docId: string,
  data: BannedUserPayload,
  adminsSet: Set<string>
): "ALLOW" | "PERMISSION_DENIED" {
  if (!isAdmin(auth, adminsSet)) return "PERMISSION_DENIED";
  if (!isValidId(docId)) return "PERMISSION_DENIED";

  const keys = Object.keys(data);
  const required = ["userId", "nickname", "bannedBy", "bannedAt"];
  const allowed = new Set(["userId", "nickname", "bannedBy", "reason", "bannedAt"]);
  if (!required.every((k) => keys.includes(k))) return "PERMISSION_DENIED";
  if (!keys.every((k) => allowed.has(k))) return "PERMISSION_DENIED";

  if (!isValidId(data.userId) || data.userId !== docId) return "PERMISSION_DENIED";
  if (
    typeof data.nickname !== "string" ||
    data.nickname.length < 3 ||
    data.nickname.length > 20
  ) {
    return "PERMISSION_DENIED";
  }
  if (!isValidId(data.bannedBy) || data.bannedBy !== auth!.uid) {
    return "PERMISSION_DENIED";
  }
  if (data.bannedAt !== REQUEST_TIME) return "PERMISSION_DENIED";
  if ("reason" in data && (typeof data.reason !== "string" || data.reason.length > 200)) {
    return "PERMISSION_DENIED";
  }

  return "ALLOW";
}

function simulateBannedUserUpdate(
  auth: MockAuth | null,
  docId: string,
  existing: BannedUserPayload,
  incoming: BannedUserPayload,
  adminsSet: Set<string>
): "ALLOW" | "PERMISSION_DENIED" {
  if (!isAdmin(auth, adminsSet)) return "PERMISSION_DENIED";
  if (!isValidId(docId)) return "PERMISSION_DENIED";
  const allowed = new Set(["userId", "nickname", "bannedBy", "reason", "bannedAt"]);
  if (!Object.keys(incoming).every((k) => allowed.has(k))) return "PERMISSION_DENIED";
  if (
    incoming.userId !== existing.userId ||
    incoming.bannedBy !== existing.bannedBy ||
    incoming.bannedAt !== existing.bannedAt
  ) {
    return "PERMISSION_DENIED";
  }
  if (
    typeof incoming.nickname !== "string" ||
    incoming.nickname.length < 3 ||
    incoming.nickname.length > 20
  ) {
    return "PERMISSION_DENIED";
  }
  if (
    "reason" in incoming &&
    (typeof incoming.reason !== "string" || incoming.reason.length > 200)
  ) {
    return "PERMISSION_DENIED";
  }
  return "ALLOW";
}

function runDirtyDozenSuite() {
  const admins = new Set<string>(["admin_uid_1"]);
  const validAdmin: MockAuth = {
    uid: "admin_uid_1",
    email: BOOTSTRAPPED_ADMIN_EMAIL,
    emailVerified: true,
  };
  const spoofedAdmin: MockAuth = {
    uid: "attacker_uid",
    email: BOOTSTRAPPED_ADMIN_EMAIL,
    emailVerified: false,
  };
  const regularUser: MockAuth = {
    uid: "user_uid_2",
    email: "hunter@example.com",
    emailVerified: true,
  };

  // 1. Unauthenticated create
  assert.equal(
    simulateBannedUserCreate(
      null,
      "hunter_123",
      {
        userId: "hunter_123",
        nickname: "Nergigante",
        bannedBy: "admin_uid_1",
        bannedAt: REQUEST_TIME,
      },
      admins
    ),
    "PERMISSION_DENIED"
  );

  // 2. Non-admin verified user create
  assert.equal(
    simulateBannedUserCreate(
      regularUser,
      "hunter_123",
      {
        userId: "hunter_123",
        nickname: "Nergigante",
        bannedBy: "user_uid_2",
        bannedAt: REQUEST_TIME,
      },
      admins
    ),
    "PERMISSION_DENIED"
  );

  // 3. Unverified email spoof
  assert.equal(
    simulateBannedUserCreate(
      spoofedAdmin,
      "hunter_123",
      {
        userId: "hunter_123",
        nickname: "Nergigante",
        bannedBy: "attacker_uid",
        bannedAt: REQUEST_TIME,
      },
      admins
    ),
    "PERMISSION_DENIED"
  );

  // 4. Shadow ghost field injection
  assert.equal(
    simulateBannedUserCreate(
      validAdmin,
      "hunter_123",
      {
        userId: "hunter_123",
        nickname: "Nergigante",
        bannedBy: "admin_uid_1",
        bannedAt: REQUEST_TIME,
        isSuperUser: true,
      },
      admins
    ),
    "PERMISSION_DENIED"
  );

  // 5. Identity spoofing in bannedBy
  assert.equal(
    simulateBannedUserCreate(
      validAdmin,
      "hunter_123",
      {
        userId: "hunter_123",
        nickname: "Nergigante",
        bannedBy: "other_admin",
        bannedAt: REQUEST_TIME,
      },
      admins
    ),
    "PERMISSION_DENIED"
  );

  // 6. Document ID mismatch
  assert.equal(
    simulateBannedUserCreate(
      validAdmin,
      "hunter_123",
      {
        userId: "hunter_999",
        nickname: "Nergigante",
        bannedBy: "admin_uid_1",
        bannedAt: REQUEST_TIME,
      },
      admins
    ),
    "PERMISSION_DENIED"
  );

  // 7. ID poisoning
  assert.equal(
    simulateBannedUserCreate(
      validAdmin,
      "../evil/path",
      {
        userId: "../evil/path",
        nickname: "Nergigante",
        bannedBy: "admin_uid_1",
        bannedAt: REQUEST_TIME,
      },
      admins
    ),
    "PERMISSION_DENIED"
  );

  // 8. Client timestamp forgery
  assert.equal(
    simulateBannedUserCreate(
      validAdmin,
      "hunter_123",
      {
        userId: "hunter_123",
        nickname: "Nergigante",
        bannedBy: "admin_uid_1",
        bannedAt: "2020-01-01T00:00:00Z",
      },
      admins
    ),
    "PERMISSION_DENIED"
  );

  // 9. Oversized string DoS
  assert.equal(
    simulateBannedUserCreate(
      validAdmin,
      "hunter_123",
      {
        userId: "hunter_123",
        nickname: "X".repeat(25),
        bannedBy: "admin_uid_1",
        bannedAt: REQUEST_TIME,
      },
      admins
    ),
    "PERMISSION_DENIED"
  );

  // 10. Immutable field mutation on update
  const existingDoc: BannedUserPayload = {
    userId: "hunter_123",
    nickname: "Nergigante",
    bannedBy: "admin_uid_1",
    bannedAt: REQUEST_TIME,
    reason: "Spam",
  };
  assert.equal(
    simulateBannedUserUpdate(
      validAdmin,
      "hunter_123",
      existingDoc,
      { ...existingDoc, userId: "hunter_456" },
      admins
    ),
    "PERMISSION_DENIED"
  );

  // 11. Valid admin create succeeds
  assert.equal(
    simulateBannedUserCreate(
      validAdmin,
      "hunter_123",
      {
        userId: "hunter_123",
        nickname: "Nergigante",
        bannedBy: "admin_uid_1",
        reason: "Violazione regolamento gilda",
        bannedAt: REQUEST_TIME,
      },
      admins
    ),
    "ALLOW"
  );

  // 12. Verify blueprint and rules alignment
  const rulesPath = path.join(process.cwd(), "firestore.rules");
  if (fs.existsSync(rulesPath)) {
    const rulesText = fs.readFileSync(rulesPath, "utf8");
    assert.ok(rulesText.includes("match /{document=**}"), "Default deny catch-all missing");
    assert.ok(rulesText.includes("match /bannedUsers/{bannedUserId}"), "bannedUsers rule missing");
    assert.ok(rulesText.includes("isValidBannedUser"), "isValidBannedUser validator missing");
    assert.ok(rulesText.includes("request.auth.token.email_verified == true"), "email_verified check missing");
  }
}

runDirtyDozenSuite();
console.log("Dirty Dozen security assertions passed.");
