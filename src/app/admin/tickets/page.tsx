"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { ArrowLeft, CheckCircle2, Clock, Mail, RotateCcw } from "lucide-react";
import { AdminAuthGuard } from "@/components/AdminAuthGuard";
import { getDb } from "@/lib/firebase";

interface SupportTicket {
  id: string;
  ticketCode: string;
  email: string;
  category: string;
  matchedQuestion: string;
  message: string;
  pagePath: string;
  username: string;
  status: "open" | "resolved";
  createdAt: number;
}

function TicketsConsole() {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [filter, setFilter] = useState<"all" | "open" | "resolved">("open");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    const db = getDb();
    if (!db) {
      setLoading(false);
      return;
    }

    const q = query(collection(db, "support_tickets"), orderBy("createdAt", "desc"));
    return onSnapshot(
      q,
      (snap) => {
        const rows: SupportTicket[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            ticketCode: String(data.ticketCode ?? d.id.slice(0, 8)),
            email: String(data.email ?? ""),
            category: String(data.category ?? "General"),
            matchedQuestion: String(data.matchedQuestion ?? "None"),
            message: String(data.message ?? ""),
            pagePath: String(data.pagePath ?? "/"),
            username: String(data.username ?? "guest"),
            status: data.status === "resolved" ? "resolved" : "open",
            createdAt: typeof data.createdAt === "number" ? data.createdAt : Date.now(),
          };
        });
        setTickets(rows);
        setLoading(false);
      },
      () => setLoading(false),
    );
  }, []);

  const toggleStatus = async (ticket: SupportTicket) => {
    const db = getDb();
    if (!db) return;
    setUpdatingId(ticket.id);
    try {
      await updateDoc(doc(db, "support_tickets", ticket.id), {
        status: ticket.status === "open" ? "resolved" : "open",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const visible = tickets.filter((t) => (filter === "all" ? true : t.status === filter));
  const openCount = tickets.filter((t) => t.status === "open").length;

  return (
    <main className="relative min-h-screen bg-black px-6 py-12 text-white">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-6">
          <div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/65 transition-colors hover:text-white"
            >
              <ArrowLeft size={13} strokeWidth={1.6} />
              Back to Command Helix
            </Link>
            <p className="label-mono mt-4">TECHNICAL SUPPORT DESK • LIVE QUEUE</p>
            <h1 className="display mt-1 text-3xl sm:text-4xl">Help Desk Tickets</h1>
          </div>

          <div className="flex items-center gap-2">
            {(["open", "resolved", "all"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  filter === tab
                    ? "border-white bg-white text-black"
                    : "border-white/20 text-white/70 hover:border-white hover:text-white"
                }`}
              >
                {tab === "open" ? `Open (${openCount})` : tab === "all" ? `All (${tickets.length})` : "Resolved"}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {loading ? (
            <p className="py-12 text-center font-mono text-xs uppercase tracking-[0.18em] text-white/50">
              LOADING SUPPORT TICKETS…
            </p>
          ) : visible.length === 0 ? (
            <div className="glass rounded-2xl border border-white/15 p-10 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/70">
                NO {filter === "all" ? "" : filter.toUpperCase()} TICKETS
              </p>
              <p className="mt-2 text-xs text-ash">
                Escalations submitted via the Help Desk widget will appear here automatically.
              </p>
            </div>
          ) : (
            visible.map((t) => (
              <div
                key={t.id}
                className="glass rounded-2xl border border-white/15 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs text-white">{t.ticketCode}</span>
                      <span
                        className={`inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${
                          t.status === "open"
                            ? "border-white/45 text-white"
                            : "border-white/20 text-white/50"
                        }`}
                      >
                        {t.status === "open" ? (
                          <Clock size={10} strokeWidth={1.6} />
                        ) : (
                          <CheckCircle2 size={10} strokeWidth={1.6} />
                        )}
                        {t.status}
                      </span>
                      <span className="font-mono text-[10px] text-white/45">
                        {new Date(t.createdAt).toLocaleString("en-IN")}
                      </span>
                    </div>

                    <p className="mt-2 font-mono text-[11px] text-white/80">
                      {t.email} <span className="text-white/40">• @{t.username} • {t.pagePath}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${t.email}?subject=${encodeURIComponent(
                        `[CH & SR Support • ${t.ticketCode}] Follow-up on your request`,
                      )}`}
                      className="inline-flex items-center gap-1.5 border border-white/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.13em] text-white/85 transition-colors hover:border-white hover:text-white"
                    >
                      <Mail size={12} strokeWidth={1.6} />
                      Reply via Email
                    </a>

                    <button
                      type="button"
                      disabled={updatingId === t.id}
                      onClick={() => void toggleStatus(t)}
                      className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.13em] text-black transition-opacity hover:opacity-85 disabled:opacity-50"
                    >
                      {t.status === "open" ? (
                        <>
                          <CheckCircle2 size={12} strokeWidth={1.6} />
                          Mark Resolved
                        </>
                      ) : (
                        <>
                          <RotateCcw size={12} strokeWidth={1.6} />
                          Reopen
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
                    {t.category} • Prior Automated Q: {t.matchedQuestion}
                  </p>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-white/90">
                    {t.message}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}

export default function AdminTicketsPage() {
  return (
    <AdminAuthGuard>
      <TicketsConsole />
    </AdminAuthGuard>
  );
}
