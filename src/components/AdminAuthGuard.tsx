"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { sendEmailVerification } from "firebase/auth";
import { LogOut, MailCheck, RefreshCw, ShieldAlert, ShieldCheck } from "lucide-react";
import { signOutUser, useAuth } from "@/lib/auth";
import { AdminCommandSearch } from "@/components/AdminCommandSearch";

export function AdminAuthGuard({ children }: { children: ReactNode }) {
  const { user, username, isAdmin, loading } = useAuth();
  const [resent, setResent] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">
          VERIFYING ADMIN SESSION…
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="relative flex min-h-screen items-center justify-center bg-black px-6 text-white">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="glass relative w-full max-w-md rounded-2xl border border-white/20 p-8 text-center">
          <ShieldAlert size={28} strokeWidth={1.5} className="mx-auto text-white/80" />
          <p className="label-mono mt-4">RESTRICTED ROUTE • /ADMIN</p>
          <h1 className="display mt-2 text-3xl">Admin Sign In Required</h1>
          <p className="mt-3 text-xs leading-relaxed text-ash">
            Sign in with your verified administrator username and password to access the CH &amp; SR
            Command Helix.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Link
              href="/login?next=/admin"
              className="w-full bg-white py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-85"
            >
              Sign In to Admin →
            </Link>
            <Link
              href="/"
              className="w-full border border-white/20 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70 transition-colors hover:border-white hover:text-white"
            >
              Return to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!user.emailVerified) {
    return (
      <div className="relative flex min-h-screen items-center justify-center bg-black px-6 text-white">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="glass relative w-full max-w-md rounded-2xl border border-white/20 p-8 text-center">
          <MailCheck size={28} strokeWidth={1.5} className="mx-auto text-white/80" />
          <p className="label-mono mt-4">EMAIL VERIFICATION REQUIRED</p>
          <h1 className="display mt-2 text-3xl">Verify Your Inbox</h1>
          <p className="mt-3 text-xs leading-relaxed text-ash">
            Signed in as <span className="font-mono text-white">{username ?? user.email}</span>.
            Click the verification link sent to <span className="text-white">{user.email}</span>,
            then refresh below.
          </p>
          {resent && (
            <p className="mt-4 font-mono text-[11px] text-white/80">
              Verification email re-sent. Check your inbox or spam folder.
            </p>
          )}
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex w-full items-center justify-center gap-2 bg-white py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-black"
            >
              <RefreshCw size={13} strokeWidth={1.6} />
              I&apos;ve Verified — Refresh
            </button>
            <button
              type="button"
              onClick={async () => {
                await sendEmailVerification(user);
                setResent(true);
              }}
              className="w-full border border-white/25 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/80 hover:border-white hover:text-white"
            >
              Resend Verification Email
            </button>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 hover:text-white"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="relative flex min-h-screen items-center justify-center bg-black px-6 text-white">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="glass relative w-full max-w-md rounded-2xl border border-white/20 p-8 text-center">
          <ShieldAlert size={28} strokeWidth={1.5} className="mx-auto text-white/80" />
          <p className="label-mono mt-4">ACCESS DENIED • STANDARD ACCOUNT</p>
          <h1 className="display mt-2 text-3xl">Admin Privileges Required</h1>
          <p className="mt-3 text-xs leading-relaxed text-ash">
            Account <span className="font-mono text-white">{username ?? user.email}</span> does not
            have admin clearance. To grant access, set{" "}
            <span className="font-mono text-white">role: &quot;admin&quot;</span> on{" "}
            <span className="font-mono text-white">users/{user.uid}</span> in Firestore.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Link
              href="/lawyers"
              className="w-full bg-white py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-black"
            >
              Go to Advocate Directory →
            </Link>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="w-full border border-white/25 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/75 hover:border-white hover:text-white"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full border border-white/25 bg-black/90 px-3.5 py-1.5 backdrop-blur-md">
        <ShieldCheck size={12} strokeWidth={1.6} className="text-white/80" />
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/80">
          {username ?? user.email}
        </span>
        <button
          type="button"
          onClick={() => void signOutUser()}
          aria-label="Sign out of admin"
          className="ml-1 inline-flex items-center gap-1 border-l border-white/20 pl-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/60 transition-colors hover:text-white"
        >
          <LogOut size={11} strokeWidth={1.6} />
          Logout
        </button>
      </div>
      <AdminCommandSearch />
      {children}
    </>
  );
}
