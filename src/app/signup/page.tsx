"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Lock, Mail, User } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { friendlyAuthError, signUpWithFixedUsername } from "@/lib/auth";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [createdUsername, setCreatedUsername] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await signUpWithFixedUsername({ email, username, password });
      setCreatedUsername(res.username);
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
            <p className="label-mono">ACCOUNT REGISTRATION • FIXED ID</p>
            <h1 className="display mt-2 text-3xl text-white sm:text-4xl">Create Account</h1>
            <p className="mt-2 text-xs leading-relaxed text-ash">
              Register with your email and claim a permanent username. Your username never changes,
              even if you reset your password later.
            </p>

            {createdUsername ? (
              <div className="mt-6 space-y-5 rounded-xl border border-white/35 bg-white/[0.05] p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={18} strokeWidth={1.6} className="mt-0.5 shrink-0 text-white" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white">
                      ACCOUNT CREATED • VERIFY YOUR EMAIL
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-ash">
                      Your permanent username is{" "}
                      <span className="font-mono text-white">{createdUsername}</span>. We sent a
                      verification link to <span className="text-white">{email}</span>. Verify your
                      inbox, then sign in below.
                    </p>
                  </div>
                </div>
                <Link
                  href="/login"
                  className="inline-block w-full bg-white py-3 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-85"
                >
                  Proceed to Login →
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {error && (
                  <p className="rounded-xl border border-white/35 bg-white/[0.05] px-4 py-3 font-mono text-xs text-white">
                    {error}
                  </p>
                )}

                <div>
                  <label className="label-mono block">Email Address *</label>
                  <div className="relative mt-1.5">
                    <Mail
                      size={14}
                      strokeWidth={1.5}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ash"
                    />
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="glass w-full py-2.5 pl-10 pr-3.5 text-sm text-white outline-none focus:border-white/60"
                    />
                  </div>
                </div>

                <div>
                  <label className="label-mono block">Fixed Username (Permanent) *</label>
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
                      value={username}
                      onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
                      placeholder="e.g. aditya_rao"
                      className="glass w-full py-2.5 pl-10 pr-3.5 font-mono text-sm text-white outline-none focus:border-white/60"
                    />
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-white/45">
                    3–20 chars • lowercase letters, numbers, underscores • cannot be changed later
                  </p>
                </div>

                <div>
                  <label className="label-mono block">Password *</label>
                  <div className="relative mt-1.5">
                    <Lock
                      size={14}
                      strokeWidth={1.5}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ash"
                    />
                    <input
                      type="password"
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 8 characters"
                      className="glass w-full py-2.5 pl-10 pr-3.5 text-sm text-white outline-none focus:border-white/60"
                    />
                  </div>
                </div>

                <div>
                  <label className="label-mono block">Confirm Password *</label>
                  <div className="relative mt-1.5">
                    <Lock
                      size={14}
                      strokeWidth={1.5}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ash"
                    />
                    <input
                      type="password"
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="glass w-full py-2.5 pl-10 pr-3.5 text-sm text-white outline-none focus:border-white/60"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full bg-white py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-85 disabled:opacity-50"
                >
                  {submitting ? "Creating Account…" : "Create Fixed Account →"}
                </button>

                <p className="pt-2 text-center font-mono text-[11px] text-ash">
                  Already have an account?{" "}
                  <Link href="/login" className="text-white underline underline-offset-4">
                    Sign In
                  </Link>
                </p>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
