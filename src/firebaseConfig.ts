import { initializeApp } from "firebase/app";
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import firebaseAppletConfig from "../firebase-applet-config.json";

export const firebaseConfig = firebaseAppletConfig;

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, "test", "connection"));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("the client is offline")
    ) {
      console.error("Please check your Firebase configuration.");
    }
  }
}

void testConnection();

export function isFirebaseConfigured(): boolean {
  return Boolean(
    firebaseConfig.apiKey.trim().length > 0 &&
      firebaseConfig.projectId.trim().length > 0
  );
}

export interface FirestoreBannedUser {
  userId: string;
  nickname: string;
  reason?: string;
}

const VALID_ID_RE = /^[a-zA-Z0-9_\-]+$/;

function sanitizeFirestoreId(raw: string): string {
  const cleaned = raw.trim().slice(0, 128);
  if (!cleaned || !VALID_ID_RE.test(cleaned)) {
    throw new Error("ID utente non valido per Firestore.");
  }
  return cleaned;
}

function sanitizeNickname(raw: string): string {
  const cleaned = raw.trim().slice(0, 20);
  if (cleaned.length < 3) {
    return `${cleaned}___`.slice(0, 3);
  }
  return cleaned;
}

export function subscribeToFirebaseAuth(
  onChange: (state: { authReady: boolean; user: User | null }) => void
): () => void {
  return onAuthStateChanged(auth, (user) => {
    onChange({ authReady: true, user });
  });
}

export async function signInAdminGooglePopup(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const cred = await signInWithPopup(auth, provider);
  return cred.user;
}

export async function signOutFirebaseAdmin(): Promise<void> {
  await signOut(auth);
}

export function subscribeToBannedUsersInFirestore(
  authReady: boolean,
  firebaseUser: User | null,
  onData: (users: FirestoreBannedUser[]) => void
): () => void {
  if (!authReady || !firebaseUser) {
    return () => {};
  }
  const path = "bannedUsers";
  const q = query(collection(db, path), limit(200));
  return onSnapshot(
    q,
    (snapshot) => {
      const list: FirestoreBannedUser[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        if (data && typeof data.userId === "string") {
          list.push({
            userId: data.userId,
            nickname:
              typeof data.nickname === "string" ? data.nickname : "Cacciatore",
            reason: typeof data.reason === "string" ? data.reason : undefined,
          });
        }
      });
      onData(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function banUserInFirestore(
  targetUserId: string,
  nickname: string,
  reason = "Bannato dall'Admin Supremo"
): Promise<void> {
  const current = auth.currentUser;
  if (!current) {
    throw new Error("AUTH_REQUIRED");
  }
  const safeUserId = sanitizeFirestoreId(targetUserId);
  const safeNickname = sanitizeNickname(nickname);
  const safeReason = reason.trim().slice(0, 200);
  const docPath = `bannedUsers/${safeUserId}`;
  const ref = doc(db, "bannedUsers", safeUserId);

  try {
    const existingSnap = await getDoc(ref);
    if (!existingSnap.exists()) {
      await setDoc(ref, {
        userId: safeUserId,
        nickname: safeNickname,
        bannedBy: current.uid,
        reason: safeReason,
        bannedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        nickname: safeNickname,
        reason: safeReason,
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export async function unbanUserInFirestore(
  targetUserId: string
): Promise<void> {
  const current = auth.currentUser;
  if (!current) {
    throw new Error("AUTH_REQUIRED");
  }
  const safeUserId = sanitizeFirestoreId(targetUserId);
  const docPath = `bannedUsers/${safeUserId}`;
  const ref = doc(db, "bannedUsers", safeUserId);
  try {
    await deleteDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
