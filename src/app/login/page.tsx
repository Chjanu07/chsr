"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, KeyRound, Lock, User } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  friendlyAuthError,
  resetPasswordKeepingUsername,
  signInWithUsernameOrEmail,
} from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "reset">("login");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [resetSentTo, setResetSentTo] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await signInWithUsernameOrEmail(identifier, password);
      const nextParam = new URLSearchParams(window.location.search).get("next");
      router.push(nextParam && nextParam.startsWith("/") ? nextParam : "/account");
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setResetSentTo("");
    setSubmitting(true);
    try {
      const sentEmail = await resetPasswordKeepingUsername(identifier);
      setResetSentTo(sentEmail);
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="top">
      <TopBar />
      <Navbar />

      <main className="relative min-h-[82vh] overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="vignette pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto max-w-lg px-6 py-14 sm:py-20">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft size={13} strokeWidth={1.5} />
            Back to Home
          </Link>

          <div className="glass rounded-2xl border border-white/15 p-7 sm:p-9">
            <p className="label-mono">
              {mode === "login" ? "SECURE ACCESS • USERNAME OR EMAIL" : "PASSWORD RECOVERY"}
            </p>
            <h1 className="display mt-2 text-3xl text-white sm:text-4xl">
              {mode === "login" ? "Sign In" : "Reset Password"}
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-ash">
              {mode === "login"
                ? "Enter your fixed username (or registered email) and password."
                : "Your fixed username stays the same. We will email a secure, single-use reset link to your registered email."}
            </p>

            {error && (
              <p className="mt-5 rounded-xl border border-white/35 bg-white/[0.05] px-4 py-3 font-mono text-xs text-white">
                {error}
              </p>
            )}

            {resetSentTo && (
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-white/40 bg-white/[0.06] px-4 py-3.5 text-xs text-white">
                <CheckCircle2 size={16} strokeWidth={1.6} className="mt-0.5 shrink-0" />
                <span>
                  Password reset link sent to your registered email ({resetSentTo}). Your username
                  remains unchanged.
                </span>
              </div>
            )}

            {mode === "login" ? (
              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label className="label-mono block">Fixed Username or Email *</label>
                  <div className="relative mt-1.5">
                    <User
                      size={14}
                      strokeWidth={1.5}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ash"
                    />
                    <input
                      type="text"
                      required
                      autoComplete="username"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="username or you@example.com"
                      className="glass w-full py-2.5 pl-10 pr-3.5 text-sm text-white outline-none focus:border-white/60"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="label-mono block">Password *</label>
                    <button
                      type="button"
                      onClick={() => {
                        setMode("reset");
                        setError("");
                        setResetSentTo("");
                      }}
                      className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60 transition-colors hover:text-white"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative mt-1.5">
                    <Lock
                      size={14}
                      strokeWidth={1.5}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ash"
                    />
                    <input
                      type="password"
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="glass w-full py-2.5 pl-10 pr-3.5 text-sm text-white outline-none focus:border-white/60"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full bg-white py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-85 disabled:opacity-50"
                >
                  {submitting ? "Signing In…" : "Sign In →"}
                </button>

                <p className="pt-2 text-center font-mono text-[11px] text-ash">
                  New here?{" "}
                  <Link href="/signup" className="text-white underline underline-offset-4">
                    Create Fixed Account
                  </Link>
                </p>
              </form>
            ) : (
              <form onSubmit={handleReset} className="mt-6 space-y-4">
                <div>
                  <label className="label-mono block">Fixed Username or Registered Email *</label>
                  <div className="relative mt-1.5">
                    <KeyRound
                      size={14}
                      strokeWidth={1.5}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ash"
                    />
                    <input
                      type="text"
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="username or you@example.com"
                      className="glass w-full py-2.5 pl-10 pr-3.5 text-sm text-white outline-none focus:border-white/60"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full bg-white py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-85 disabled:opacity-50"
                >
                  {submitting ? "Sending Reset Link…" : "Send Reset Link →"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setError("");
                    setResetSentTo("");
                  }}
                  className="w-full py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/65 transition-colors hover:text-white"
                >
                  ← Back to Sign In
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
