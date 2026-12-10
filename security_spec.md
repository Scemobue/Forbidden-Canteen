# Security Specification — Modalità Admin Supremo & `bannedUsers`

## 1. Data Invariants
1. **Master Catch-All Deny**: Every path not explicitly matched under `/databases/{database}/documents` is denied by default (`allow read, write: if false`).
2. **Verified Admin-Only Ban Registry**: Only verified administrators (`request.auth.token.email_verified == true` AND either in `/admins/{uid}` or matching the bootstrapped runtime admin email) may read, list, create, update, or delete `/bannedUsers/{bannedUserId}` documents.
3. **Document-to-Payload ID Integrity**: A `/bannedUsers/{bannedUserId}` document MUST satisfy `data.userId == bannedUserId` and match `^[a-zA-Z0-9_\-]+$` (max 128 chars).
4. **Identity & Temporal Integrity**: `bannedBy` MUST equal `request.auth.uid`, and `bannedAt` on `create` MUST equal `request.time`. Both fields and `userId` are immutable on `update`.
5. **No Client Self-Escalation**: Clients can never write to `/admins/{adminUid}`.
6. **Backend Admin Authorization**: Server-side forum moderation endpoints (`DELETE` any post/comment, pin posts, ban/unban sync, admin posting badge) verify `X-Admin-Code` using constant-time SHA-256 comparison (`crypto.timingSafeEqual`) plus CSRF headers (`X-Requested-With: XMLHttpRequest`) and never trust raw boolean `isAdmin` flags sent in request bodies.
7. **Ban Enforcement**: Banned `userId`s are blocked (`HTTP 403`) from creating new forum posts or comments.

## 2. The "Dirty Dozen" Attack Payloads
1. **Unauthenticated Ban Creation**: `auth = null` attempting `CREATE /bannedUsers/hunter_123` -> DENIED.
2. **Non-Admin Verified User Ban Creation**: Regular user (`email_verified: true`, non-admin email) attempting `CREATE /bannedUsers/hunter_123` -> DENIED.
3. **Unverified Email Spoof**: User claiming admin email with `email_verified: false` -> DENIED.
4. **Shadow Field Injection**: Admin attempting `CREATE /bannedUsers/hunter_123` with extra field `isSuperUser: true` -> DENIED (`hasOnly` rejection).
5. **Identity Spoofing (`bannedBy`)**: Admin setting `bannedBy: "someone_else"` instead of `request.auth.uid` -> DENIED.
6. **Document ID Mismatch**: Path `/bannedUsers/hunter_123` with payload `{ userId: "hunter_999" }` -> DENIED.
7. **ID Poisoning**: Document ID longer than 128 chars or containing invalid symbols (`../evil`) -> DENIED (`isValidId`).
8. **Timestamp Forgery**: Admin sending backdated `bannedAt` timestamp on create instead of `request.time` -> DENIED.
9. **Oversized String DoS**: Payload with `nickname` > 20 chars or `reason` > 200 chars -> DENIED.
10. **Immutable Field Mutation**: Updating `userId`, `bannedBy`, or `bannedAt` on an existing `/bannedUsers` document -> DENIED.
11. **Unauthorized List Scraping**: Non-admin user querying `LIST /bannedUsers` -> DENIED.
12. **Privilege Escalation (`/admins`)**: User attempting `CREATE /admins/<uid>` with `{ uid, role: "admin" }` -> DENIED.
