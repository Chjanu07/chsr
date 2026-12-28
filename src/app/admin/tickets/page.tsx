"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  CornerDownLeft,
  Mail,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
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
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [openedTicketId, setOpenedTicketId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const db = getDb();
    if (!db) {
      const timer = window.setTimeout(() => setLoading(false), 0);
      return () => window.clearTimeout(timer);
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

        const targetCode = new URLSearchParams(window.location.search).get("ticket");
        if (targetCode) {
          const hit = rows.find((r) => r.ticketCode.toLowerCase() === targetCode.toLowerCase());
          if (hit) {
            setFilter("all");
            setOpenedTicketId(hit.id);
          }
        }
      },
      () => setLoading(false),
    );
  }, []);

  const toggleStatus = useCallback(async (ticket: SupportTicket) => {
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
  }, []);

  const visible = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tickets.filter((t) => {
      if (filter !== "all" && t.status !== filter) return false;
      if (!q) return true;
      return `${t.ticketCode} ${t.email} ${t.username} ${t.category} ${t.matchedQuestion} ${t.message} ${t.pagePath} ${t.status}`
        .toLowerCase()
        .includes(q);
    });
  }, [tickets, filter, searchQuery]);

  const safeIndex = visible.length > 0 ? Math.min(selectedIndex, visible.length - 1) : 0;
  const openCount = useMemo(() => tickets.filter((t) => t.status === "open").length, [tickets]);

  useEffect(() => {
    cardRefs.current[safeIndex]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [safeIndex]);

  // Keyboard navigation directly on the Tickets Queue (ArrowUp / ArrowDown / Enter / R / M / Esc)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inQueueSearch = target === searchInputRef.current;
      const inOtherInput = Boolean(
        target &&
          !inQueueSearch &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable),
      );
      if (inOtherInput || visible.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % visible.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + visible.length) % visible.length);
      } else if (e.key === "Enter") {
        const active = visible[safeIndex];
        if (!active) return;
        e.preventDefault();
        setOpenedTicketId((prev) => (prev === active.id ? null : active.id));
      } else if (e.key === "Escape") {
        if (openedTicketId) {
          setOpenedTicketId(null);
        } else if (inQueueSearch) {
          searchInputRef.current?.blur();
        }
      } else if (!inQueueSearch) {
        const active = visible[safeIndex];
        if (!active) return;
        if (e.key.toLowerCase() === "r") {
          e.preventDefault();
          void toggleStatus(active);
        } else if (e.key.toLowerCase() === "m") {
          e.preventDefault();
          window.location.href = `mailto:${active.email}?subject=${encodeURIComponent(
            `[CH & SR Support • ${active.ticketCode}] Follow-up on your request`,
          )}`;
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, safeIndex, openedTicketId, toggleStatus]);

  return (
    <main className="relative min-h-screen bg-black px-6 py-10 text-white">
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
            <p className="label-mono mt-4">TECHNICAL SUPPORT DESK • KEYBOARD-FIRST QUEUE</p>
            <h1 className="display mt-1 text-3xl sm:text-4xl">Help Desk Tickets</h1>
          </div>

          <div className="flex items-center gap-2">
            {(["open", "resolved", "all"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setFilter(tab);
                  setSelectedIndex(0);
                }}
                className={`border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  filter === tab
                    ? "border-white bg-white text-black"
                    : "border-white/20 text-white/70 hover:border-white hover:text-white"
                }`}
              >
                {tab === "open"
                  ? `Open (${openCount})`
                  : tab === "all"
                    ? `All (${tickets.length})`
                    : "Resolved"}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Queue Search Bar */}
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search
              size={14}
              strokeWidth={1.6}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ash"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSelectedIndex(0);
              }}
              placeholder="Filter queue by ticket code, email, @username, category, or issue…"
              className="glass w-full border border-white/20 bg-black/80 py-2.5 pl-10 pr-9 font-mono text-xs text-white outline-none focus:border-white"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear ticket search"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedIndex(0);
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-white/50 hover:text-white"
              >
                <X size={13} strokeWidth={1.7} />
              </button>
            )}
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
            ↑↓ SELECT • ↵ OPEN/CLOSE • R RESOLVE • M EMAIL
          </p>
        </div>

        <div className="mt-6 space-y-3">
          {loading ? (
            <p className="py-12 text-center font-mono text-xs uppercase tracking-[0.18em] text-white/50">
              LOADING SUPPORT TICKETS…
            </p>
          ) : visible.length === 0 ? (
            <div className="glass rounded-2xl border border-white/15 p-10 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/70">
                NO MATCHING {filter === "all" ? "" : filter.toUpperCase()} TICKETS
              </p>
              <p className="mt-2 text-xs text-ash">
                Try clearing your search filter or switching tabs above.
              </p>
            </div>
          ) : (
            visible.map((t, idx) => {
              const isSelected = idx === safeIndex;
              const isOpen = openedTicketId === t.id;

              return (
                <div
                  key={t.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onClick={() => {
                    setSelectedIndex(idx);
                    setOpenedTicketId((prev) => (prev === t.id ? null : t.id));
                  }}
                  className={`glass cursor-pointer rounded-2xl border p-5 transition-all ${
                    isSelected
                      ? "border-white bg-white/[0.07] shadow-[0_0_0_1px_rgba(255,255,255,0.35)]"
                      : "border-white/15 hover:border-white/40"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold text-white">
                          {t.ticketCode}
                        </span>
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

                      <p className="mt-2 font-mono text-[11px] text-white/85">
                        {t.email}{" "}
                        <span className="text-white/45">
                          • @{t.username} • {t.pagePath}
                        </span>
                      </p>
                      {!isOpen && (
                        <p className="mt-1.5 line-clamp-1 text-xs text-ash">{t.message}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 border border-white/40 bg-white px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-black">
                          <CornerDownLeft size={10} strokeWidth={2} />
                          {isOpen ? "OPENED" : "ENTER TO OPEN"}
                        </span>
                      )}
                    </div>
                  </div>

                  {isOpen && (
                    <div
                      className="mt-4 border-t border-white/15 pt-4"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="rounded-xl border border-white/15 bg-black/70 p-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
                          {t.category} • Prior Automated Q: {t.matchedQuestion}
                        </p>
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-white/95">
                          {t.message}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <a
                          href={`mailto:${t.email}?subject=${encodeURIComponent(
                            `[CH & SR Support • ${t.ticketCode}] Follow-up on your request`,
                          )}`}
                          className="inline-flex items-center gap-1.5 border border-white/25 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.13em] text-white/90 transition-colors hover:border-white hover:text-white"
                        >
                          <Mail size={12} strokeWidth={1.6} />
                          Reply via Email (M)
                        </a>

                        <button
                          type="button"
                          disabled={updatingId === t.id}
                          onClick={() => void toggleStatus(t)}
                          className="inline-flex items-center gap-1.5 bg-white px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.13em] text-black transition-opacity hover:opacity-85 disabled:opacity-50"
                        >
                          {t.status === "open" ? (
                            <>
                              <CheckCircle2 size={12} strokeWidth={1.6} />
                              Mark Resolved (R)
                            </>
                          ) : (
                            <>
                              <RotateCcw size={12} strokeWidth={1.6} />
                              Reopen (R)
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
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
