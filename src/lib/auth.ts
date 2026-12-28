"use client";

import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { doc, getDoc, writeBatch } from "firebase/firestore";
import { getDb, getFirebaseAuth } from "@/lib/firebase";

const USERNAME_RE = /^[a-z0-9_]{3,20}$/;

const ADMIN_EMAIL_ALLOWLIST = new Set(
  (process.env.NEXT_PUBLIC_ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean),
);

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase();
}

export function validateUsername(raw: string): string | null {
  const u = normalizeUsername(raw);
  if (!u) return "Username is required.";
  if (!USERNAME_RE.test(u)) {
    return "Username must be 3–20 characters using only lowercase letters, numbers, or underscores.";
  }
  return null;
}

export async function resolveEmailFromIdentifier(identifier: string): Promise<string> {
  const cleaned = identifier.trim().toLowerCase();
  if (!cleaned) throw new Error("Enter your username or email.");
  if (cleaned.includes("@")) return cleaned;

  const db = getDb();
  if (!db) throw new Error("Database is not configured.");

  const snap = await getDoc(doc(db, "usernames", cleaned));
  if (!snap.exists()) {
    throw new Error("No account found with that username.");
  }
  const email = snap.data()?.email;
  if (typeof email !== "string" || !email) {
    throw new Error("Account record is incomplete. Please contact support.");
  }
  return email;
}

export async function signUpWithFixedUsername(params: {
  email: string;
  username: string;
  password: string;
}): Promise<{ user: User; username: string }> {
  const auth = getFirebaseAuth();
  const db = getDb();
  if (!auth || !db) throw new Error("Firebase is not configured.");

  const email = params.email.trim().toLowerCase();
  const username = normalizeUsername(params.username);

  const uErr = validateUsername(username);
  if (uErr) throw new Error(uErr);
  if (!email.includes("@")) throw new Error("Enter a valid email address.");
  if (params.password.length < 8) {
    throw new Error("Password must be at least 8 characters.");
  }

  // Reserve check before creating Auth user
  const existing = await getDoc(doc(db, "usernames", username));
  if (existing.exists()) {
    throw new Error(`Username "${username}" is already taken.`);
  }

  const cred = await createUserWithEmailAndPassword(auth, email, params.password);
  await updateProfile(cred.user, { displayName: username });

  const batch = writeBatch(db);
  batch.set(doc(db, "usernames", username), {
    email,
    uid: cred.user.uid,
    createdAt: Date.now(),
  });
  batch.set(doc(db, "users", cred.user.uid), {
    username,
    email,
    role: "user",
    createdAt: Date.now(),
  });
  await batch.commit();

  await sendEmailVerification(cred.user);
  return { user: cred.user, username };
}

export async function signInWithUsernameOrEmail(identifier: string, password: string): Promise<User> {
  const auth = getFirebaseAuth();
  if (!auth) throw new Error("Firebase Auth is not configured.");
  const email = await resolveEmailFromIdentifier(identifier);
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function resetPasswordKeepingUsername(identifier: string): Promise<string> {
  const auth = getFirebaseAuth();
  if (!auth) throw new Error("Firebase Auth is not configured.");
  const email = await resolveEmailFromIdentifier(identifier);
  await sendPasswordResetEmail(auth, email);
  return email;
}

export async function signOutUser(): Promise<void> {
  const auth = getFirebaseAuth();
  if (auth) await signOut(auth);
}

export function friendlyAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code ?? "";
  if (code === "auth/email-already-in-use") return "An account with this email already exists.";
  if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") {
    return "Invalid username/email or password.";
  }
  if (code === "auth/too-many-requests") return "Too many attempts. Wait a few minutes and try again.";
  if (code === "auth/weak-password") return "Password is too weak. Use at least 8 characters.";
  return err instanceof Error ? err.message : "Authentication failed. Please try again.";
}

export interface AuthState {
  user: User | null;
  username: string | null;
  role: "admin" | "user" | null;
  isAdmin: boolean;
  loading: boolean;
}

export function useAuth(): AuthState {
  const [state, setState] = useState<AuthState>({
    user: null,
    username: null,
    role: null,
    isAdmin: false,
    loading: true,
  });

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) {
      setState({ user: null, username: null, role: null, isAdmin: false, loading: false });
      return;
    }

    return onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setState({ user: null, username: null, role: null, isAdmin: false, loading: false });
        return;
      }

      let username = user.displayName ?? null;
      let role: "admin" | "user" = "user";

      const db = getDb();
      if (db) {
        try {
          const snap = await getDoc(doc(db, "users", user.uid));
          if (snap.exists()) {
            const data = snap.data();
            if (typeof data.username === "string") username = data.username;
            if (data.role === "admin") role = "admin";
          }
        } catch {}
      }

      const emailMatch = Boolean(user.email && ADMIN_EMAIL_ALLOWLIST.has(user.email.toLowerCase()));
      const isAdmin = role === "admin" || emailMatch;

      setState({ user, username, role: isAdmin ? "admin" : role, isAdmin, loading: false });
    });
  }, []);

  return state;
}
