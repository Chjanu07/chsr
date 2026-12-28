"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { addDoc, collection } from "firebase/firestore";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  LifeBuoy,
  Mail,
  Send,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import { getDb } from "@/lib/firebase";
import { useAuth } from "@/lib/auth";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface FaqCategory {
  id: string;
  title: string;
  subtitle: string;
  items: FaqItem[];
}

const HELP_CATEGORIES: FaqCategory[] = [
  {
    id: "account",
    title: "Account & Login",
    subtitle: "Fixed username, verification email & password reset",
    items: [
      {
        id: "forgot-password",
        question: "I forgot my password — will my username change?",
        answer:
          "No. Your fixed username is permanent and never changes. Go to Sign In → click 'Forgot Password?', enter your username or registered email, and we will send a single-use reset link to your inbox.",
      },
      {
        id: "no-verification-email",
        question: "I didn't receive my verification or reset email",
        answer:
          "Check your Spam, Junk, and Promotions folders for emails from firebaseapp.com. Wait 1–2 minutes before clicking resend, as repeated clicks trigger temporary rate limits.",
      },
      {
        id: "change-username",
        question: "Can I change my fixed username?",
        answer:
          "Fixed usernames are permanently bound to your account ID for security and cannot be changed once registered.",
      },
    ],
  },
  {
    id: "directory",
    title: "Finding Advocates & Search",
    subtitle: "⌘K search, GPS radius & state/district filters",
    items: [
      {
        id: "search-tips",
        question: "How do I search by city, court, or roll number?",
        answer:
          "On the Lawyers page, use the unified search bar next to Sort (or press ⌘K / Ctrl+K). You can type an advocate's name, Bar enrolment/roll number, city, district, state, or court tier.",
      },
      {
        id: "gps-mismatch",
        question: "My GPS location or distance radius looks inaccurate",
        answer:
          "Click 'Refresh GPS' inside the filter bar and allow browser location access, or switch to 'Show All Distances' and pick your state and district manually.",
      },
      {
        id: "missing-district",
        question: "My city or district has no listed advocates yet",
        answer:
          "We are actively expanding coverage across Indian states and union territories. Select your state to view High Court and nearby district advocates, or escalate below to request coverage for your city.",
      },
    ],
  },
  {
    id: "consultations",
    title: "Consultations & Advocate Listings",
    subtitle: "Booking process, advocate onboarding & BCI compliance",
    items: [
      {
        id: "book-consultation",
        question: "How do consultations work on CH & SR?",
        answer:
          "Browse verified profiles on /lawyers, review practice tier and court jurisdiction, and use 'Book Consultation' to share your matter summary. Listings strictly follow BCI Rule 36 informational guidelines.",
      },
      {
        id: "list-as-advocate",
        question: "I am an advocate — how do I get listed or update my profile?",
        answer:
          "Send us your Bar Council enrolment number, primary court/district, and registered email through the Technical Team escalation below and our verification desk will update your profile.",
      },
    ],
  },
  {
    id: "technical",
    title: "Technical & Website Issues",
    subtitle: "Page errors, slow loading & display bugs",
    items: [
      {
        id: "stale-page",
        question: "A page looks outdated or buttons aren't responding",
        answer:
          "Perform a hard refresh (Option + Cmd + R on Mac Safari, or Ctrl + Shift + R on Chrome/Edge) to clear cached assets. If the issue persists, send the page URL to our technical team below.",
      },
      {
        id: "other-bug",
        question: "I found a bug or error not listed here",
        answer:
          "Use the button below to submit your email ID and a short description of what happened. Our technical team logs the exact page you're on and follows up directly by email.",
      },
    ],
  },
];

type Step = "categories" | "questions" | "answer" | "resolved" | "escalate" | "submitted";

export function HelpDeskWidget() {
  const pathname = usePathname();
  const { user, username } = useAuth();

  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("categories");
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory | null>(null);
  const [selectedFaq, setSelectedFaq] = useState<FaqItem | null>(null);

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [ticketCode, setTicketCode] = useState("");

  useEffect(() => {
    if (user?.email && !email) {
      setEmail(user.email);
    }
  }, [user, email]);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("chsr:open-helpdesk", onOpen);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("chsr:open-helpdesk", onOpen);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isAdminRoute = Boolean(pathname?.startsWith("/admin"));

  const resetFlow = () => {
    setStep("categories");
    setSelectedCategory(null);
    setSelectedFaq(null);
    setMessage("");
    setError("");
    setTicketCode("");
  };

  const openEscalate = () => {
    setError("");
    setStep("escalate");
  };

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const cleanedEmail = email.trim().toLowerCase();
    const cleanedMessage = message.trim();

    if (!cleanedEmail || !cleanedEmail.includes("@") || !cleanedEmail.includes(".")) {
      setError("Please enter a valid email address so our technical team can reach you.");
      return;
    }
    if (cleanedMessage.length < 5) {
      setError("Please describe your issue briefly (at least 5 characters).");
      return;
    }

    const db = getDb();
    if (!db) {
      setError("Help desk database is unavailable right now. Please try again shortly.");
      return;
    }

    setSubmitting(true);
    try {
      const code = `TKT-${Math.floor(100000 + Math.random() * 900000)}`;
      await addDoc(collection(db, "support_tickets"), {
        ticketCode: code,
        email: cleanedEmail,
        category: selectedCategory?.title ?? "Direct Escalation",
        matchedQuestion: selectedFaq?.question ?? "None selected",
        message: cleanedMessage,
        pagePath: pathname || "/",
        username: username ?? "guest",
        uid: user?.uid ?? "guest",
        status: "open",
        createdAt: Date.now(),
      });
      setTicketCode(code);
      setMessage("");
      setStep("submitted");
    } catch {
      setError(
        "Could not submit ticket. Ensure Firestore rules allow support_tickets creation, then try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={`fixed bottom-5 z-[9999] flex flex-col ${
        isAdminRoute ? "left-5 items-start" : "right-5 items-end"
      }`}
    >
      {open && (
        <div
          role="dialog"
          aria-label="CH & SR Help Desk"
          className="glass mb-3 flex w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-white/30 bg-black/95 shadow-[0_20px_60px_rgba(0,0,0,0.9)] backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-hairline px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              {step !== "categories" && step !== "submitted" && step !== "resolved" && (
                <button
                  type="button"
                  aria-label="Go back"
                  onClick={() => {
                    setError("");
                    if (step === "escalate" && selectedFaq) setStep("answer");
                    else if (step === "escalate" && selectedCategory) setStep("questions");
                    else if (step === "answer") setStep("questions");
                    else setStep("categories");
                  }}
                  className="text-white/65 transition-colors hover:text-white"
                >
                  <ArrowLeft size={14} strokeWidth={1.6} />
                </button>
              )}
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white">
                  CH &amp; SR HELP DESK
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/45">
                  AUTOMATED ASSISTANT • TECH ESCALATION
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close help desk"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={15} strokeWidth={1.6} />
            </button>
          </div>

          <div className="max-h-[68vh] overflow-y-auto p-4">
            {step === "categories" && (
              <div className="space-y-3">
                <p className="text-xs leading-relaxed text-ash">
                  Pick a topic for instant answers. If you still need help, we&apos;ll collect your
                  email and route it straight to our technical team.
                </p>

                <div className="space-y-2">
                  {HELP_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat);
                        setSelectedFaq(null);
                        setStep("questions");
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-3 text-left transition-colors hover:border-white/45 hover:bg-white/[0.06]"
                    >
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white">
                          {cat.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-ash">{cat.subtitle}</p>
                      </div>
                      <ChevronRight size={14} strokeWidth={1.6} className="shrink-0 text-white/50" />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={openEscalate}
                  className="mt-2 w-full border border-white/25 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 transition-colors hover:border-white hover:text-white"
                >
                  Didn&apos;t see your topic? Contact Tech Team →
                </button>
              </div>
            )}

            {step === "questions" && selectedCategory && (
              <div className="space-y-3">
                <p className="label-mono">{selectedCategory.title}</p>
                <div className="space-y-2">
                  {selectedCategory.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedFaq(item);
                        setStep("answer");
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-3 text-left text-xs text-white/90 transition-colors hover:border-white/45 hover:bg-white/[0.06]"
                    >
                      <span>{item.question}</span>
                      <ChevronRight size={14} strokeWidth={1.6} className="shrink-0 text-white/50" />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={openEscalate}
                  className="w-full border border-white/25 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 transition-colors hover:border-white hover:text-white"
                >
                  None of these match — Contact Tech Team →
                </button>
              </div>
            )}

            {step === "answer" && selectedFaq && (
              <div className="space-y-4">
                <div className="rounded-xl border border-white/20 bg-white/[0.04] p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
                    AUTOMATED ANSWER
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-white">{selectedFaq.question}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-ash">{selectedFaq.answer}</p>
                </div>

                <div className="border-t border-hairline pt-3">
                  <p className="text-center font-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
                    Did this solve your issue?
                  </p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setStep("resolved")}
                      className="inline-flex items-center justify-center gap-1.5 border border-white/25 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/85 transition-colors hover:border-white hover:text-white"
                    >
                      <ThumbsUp size={12} strokeWidth={1.6} />
                      Yes, Solved
                    </button>
                    <button
                      type="button"
                      onClick={openEscalate}
                      className="inline-flex items-center justify-center gap-1.5 bg-white py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-black transition-opacity hover:opacity-85"
                    >
                      <ThumbsDown size={12} strokeWidth={1.6} />
                      No, Tech Team
                    </button>
                  </div>
                </div>
              </div>
            )}

            {step === "resolved" && (
              <div className="space-y-4 py-3 text-center">
                <CheckCircle2 size={26} strokeWidth={1.5} className="mx-auto text-white" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white">
                    GLAD THAT HELPED
                  </p>
                  <p className="mt-1.5 text-xs text-ash">
                    Need anything else? You can browse another topic anytime.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={resetFlow}
                    className="flex-1 border border-white/25 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 hover:border-white"
                  >
                    Ask Another
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetFlow();
                      setOpen(false);
                    }}
                    className="flex-1 bg-white py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-black hover:opacity-85"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}

            {step === "escalate" && (
              <form onSubmit={handleSubmitTicket} className="space-y-3.5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                    ESCALATE TO TECHNICAL TEAM
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ash">
                    Leave your email ID and tell us what went wrong. Our technical team will review
                    your issue and follow up directly.
                  </p>
                </div>

                {error && (
                  <p className="rounded-lg border border-white/35 bg-white/[0.06] px-3 py-2 font-mono text-[11px] text-white">
                    {error}
                  </p>
                )}

                <div>
                  <label className="label-mono block">Your Email ID *</label>
                  <div className="relative mt-1.5">
                    <Mail
                      size={13}
                      strokeWidth={1.6}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ash"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="glass w-full py-2 pl-9 pr-3 text-xs text-white outline-none focus:border-white/60"
                    />
                  </div>
                </div>

                <div>
                  <label className="label-mono block">Describe Your Issue *</label>
                  <textarea
                    required
                    rows={3}
                    maxLength={1800}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What were you trying to do, and what happened instead?"
                    className="glass mt-1.5 w-full resize-none px-3 py-2 text-xs text-white outline-none focus:border-white/60"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 bg-white py-2.5 font-mono text-[10px] uppercase tracking-[0.15em] text-black transition-opacity hover:opacity-85 disabled:opacity-50"
                >
                  <Send size={12} strokeWidth={1.6} />
                  {submitting ? "Sending to Tech Team…" : "Send to Technical Team"}
                </button>
              </form>
            )}

            {step === "submitted" && (
              <div className="space-y-4 py-3 text-center">
                <CheckCircle2 size={26} strokeWidth={1.5} className="mx-auto text-white" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white">
                    TICKET LOGGED • {ticketCode}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ash">
                    Our technical team has received your issue and will follow up at{" "}
                    <span className="text-white">{email}</span>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    resetFlow();
                    setOpen(false);
                  }}
                  className="w-full bg-white py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-black hover:opacity-85"
                >
                  Close Help Desk
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-center gap-2.5 rounded-full border border-white bg-white px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-black shadow-[0_0_28px_rgba(255,255,255,0.28)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
      >
        {open ? (
          <X size={14} strokeWidth={2} />
        ) : (
          <>
            <span className="h-2 w-2 animate-pulse rounded-full bg-black" />
            <LifeBuoy size={14} strokeWidth={2} />
          </>
        )}
        <span>{open ? "Close Desk" : "Help Desk"}</span>
      </button>
    </div>
  );
}
