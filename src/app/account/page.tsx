"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { sendEmailVerification } from "firebase/auth";
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  LogOut,
  MailCheck,
  RefreshCw,
  Shield,
  User,
} from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  friendlyAuthError,
  resetPasswordKeepingUsername,
  signOutUser,
  useAuth,
} from "@/lib/auth";

export default function AccountPage() {
  const router = useRouter();
  const { user, username, isAdmin, loading } = useAuth();
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleResendVerification = async () => {
    if (!user) return;
    setError("");
    setNotice("");
    setBusy(true);
    try {
      await sendEmailVerification(user);
      setNotice(`Verification link sent to ${user.email}. Check Inbox and Spam.`);
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleRefreshStatus = async () => {
    if (!user) return;
    setError("");
    setBusy(true);
    try {
      await user.reload();
      window.location.reload();
    } catch (err) {
      setError(friendlyAuthError(err));
      setBusy(false);
    }
  };

  const handleResetPassword = async () => {
    if (!user?.email) return;
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const sentEmail = await resetPasswordKeepingUsername(user.email);
      setNotice(
        `Password reset link sent to ${sentEmail}. Your fixed username (@${username ?? "account"}) stays unchanged.`,
      );
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    await signOutUser();
    router.push("/");
  };

  return (
    <div id="top">
      <TopBar />
      <Navbar />

      <main className="relative min-h-[82vh] overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="vignette pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto max-w-2xl px-6 py-14 sm:py-20">
          <Link
            href="/lawyers"
            className="mb-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft size={13} strokeWidth={1.5} />
            Back to Directory
          </Link>

          <div className="glass rounded-2xl border border-white/15 p-7 sm:p-9">
            {loading ? (
              <p className="py-10 text-center font-mono text-xs uppercase tracking-[0.18em] text-white/60">
                LOADING ACCOUNT…
              </p>
            ) : !user ? (
              <div className="py-4 text-center">
                <User size={28} strokeWidth={1.5} className="mx-auto text-white/80" />
                <p className="label-mono mt-4">MEMBER ACCESS</p>
                <h1 className="display mt-2 text-3xl text-white">Sign In to Your Account</h1>
                <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-ash">
                  Use your fixed username and password to manage your profile and access CH &amp; SR
                  services.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Link
                    href="/login?next=/account"
                    className="bg-white px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-85"
                  >
                    Sign In →
                  </Link>
                  <Link
                    href="/signup"
                    className="border border-white/25 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-white/85 transition-colors hover:border-white hover:text-white"
                  >
                    Create Fixed Account
                  </Link>
                </div>
              </div>
            ) : (
              <div>
                <p className="label-mono">CH &amp; SR MEMBER PROFILE • FIXED ID</p>
                <h1 className="display mt-2 text-3xl text-white sm:text-4xl">
                  @{username ?? user.email?.split("@")[0]}
                </h1>

                {error && (
                  <p className="mt-5 rounded-xl border border-white/35 bg-white/[0.05] px-4 py-3 font-mono text-xs text-white">
                    {error}
                  </p>
                )}

                {notice && (
                  <div className="mt-5 flex items-start gap-3 rounded-xl border border-white/40 bg-white/[0.06] px-4 py-3.5 text-xs text-white">
                    <CheckCircle2 size={16} strokeWidth={1.6} className="mt-0.5 shrink-0" />
                    <span>{notice}</span>
                  </div>
                )}

                <div className="mt-6 divide-y divide-hairline rounded-xl border border-white/15 bg-white/[0.02]">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4">
                    <div>
                      <p className="label-mono">FIXED USERNAME</p>
                      <p className="mt-1 font-mono text-sm text-white">
                        {username ?? "Not assigned"}
                      </p>
                    </div>
                    <span className="border border-white/20 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/65">
                      PERMANENT
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4">
                    <div>
                      <p className="label-mono">REGISTERED EMAIL</p>
                      <p className="mt-1 text-sm text-white">{user.email}</p>
                    </div>
                    <span
                      className={`border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] ${
                        user.emailVerified
                          ? "border-white/40 text-white"
                          : "border-white/20 text-white/60"
                      }`}
                    >
                      {user.emailVerified ? "VERIFIED" : "UNVERIFIED"}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4">
                    <div>
                      <p className="label-mono">ACCESS LEVEL</p>
                      <p className="mt-1 text-sm text-white">
                        {isAdmin ? "Verified Administrator" : "Standard Member"}
                      </p>
                    </div>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-black transition-opacity hover:opacity-85"
                      >
                        <Shield size={12} strokeWidth={1.6} />
                        Open Admin
                      </Link>
                    )}
                  </div>
                </div>

                {!user.emailVerified && (
                  <div className="mt-5 rounded-xl border border-white/25 bg-white/[0.04] p-4">
                    <div className="flex items-start gap-3">
                      <MailCheck size={16} strokeWidth={1.6} className="mt-0.5 shrink-0 text-white" />
                      <div className="flex-1">
                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white">
                          Email verification pending
                        </p>
                        <p className="mt-1 text-xs text-ash">
                          Verify your inbox to secure your account and enable password recovery.
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          <button
                            type="button"
                            disabled={busy}
                            onClick={handleResendVerification}
                            className="border border-white/30 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-colors hover:border-white disabled:opacity-50"
                          >
                            Resend Verification Email
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={handleRefreshStatus}
                            className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/75 transition-colors hover:border-white hover:text-white disabled:opacity-50"
                          >
                            <RefreshCw size={11} strokeWidth={1.6} />
                            Refresh Status
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-6">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleResetPassword}
                    className="inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 transition-colors hover:border-white hover:text-white disabled:opacity-50"
                  >
                    <KeyRound size={13} strokeWidth={1.6} />
                    Reset Password
                  </button>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/65 transition-colors hover:border-white hover:text-white"
                  >
                    <LogOut size={13} strokeWidth={1.6} />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
