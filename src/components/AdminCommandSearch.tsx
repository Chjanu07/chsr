"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import {
  CheckCircle2,
  Clock,
  Command,
  CornerDownLeft,
  ExternalLink,
  LifeBuoy,
  Mail,
  RotateCcw,
  Scale,
  Search,
  Shield,
  Users,
  X,
} from "lucide-react";
import { getDb } from "@/lib/firebase";

interface TicketRecord {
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

interface AdvocateRecord {
  id: string;
  name: string;
  city: string;
  state: string;
  court: string;
  barId: string;
  specialization: string;
  email: string;
}

type SearchItem =
  | {
      kind: "route";
      id: string;
      title: string;
      subtitle: string;
      badge: string;
      href: string;
      keywords: string;
    }
  | {
      kind: "ticket";
      id: string;
      title: string;
      subtitle: string;
      badge: string;
      ticket: TicketRecord;
    }
  | {
      kind: "advocate";
      id: string;
      title: string;
      subtitle: string;
      badge: string;
      advocate: AdvocateRecord;
    };

const ADMIN_ROUTES: Extract<SearchItem, { kind: "route" }>[] = [
  {
    kind: "route",
    id: "route-admin",
    title: "Command Helix Console",
    subtitle: "Main admin dashboard & directory controls",
    badge: "ADMIN",
    href: "/admin",
    keywords: "home dashboard helix console admin",
  },
  {
    kind: "route",
    id: "route-tickets",
    title: "Help Desk Tickets Queue",
    subtitle: "Review, reply & resolve technical escalations",
    badge: "SUPPORT",
    href: "/admin/tickets",
    keywords: "help desk support tickets queue bugs escalations",
  },
  {
    kind: "route",
    id: "route-lawyers",
    title: "Public Advocate Directory",
    subtitle: "View live advocate listings on /lawyers",
    badge: "PUBLIC",
    href: "/lawyers",
    keywords: "lawyers advocates directory profiles",
  },
  {
    kind: "route",
    id: "route-tiers",
    title: "Practice Tiers & Courts of India",
    subtitle: "All-India judicial atlas & live distance view",
    badge: "COURTS",
    href: "/practice-tiers",
    keywords: "courts supreme high district practice tiers",
  },
  {
    kind: "route",
    id: "route-account",
    title: "My Admin Account",
    subtitle: "Fixed username, email status & password reset",
    badge: "ACCOUNT",
    href: "/account",
    keywords: "profile account password username",
  },
];

export function AdminCommandSearch() {
  const router = useRouter();
  const pathname = usePathname();

  const [searchQuery, setSearchQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const [tickets, setTickets] = useState<TicketRecord[]>([]);
  const [advocates, setAdvocates] = useState<AdvocateRecord[]>([]);

  const [inspectedTicketId, setInspectedTicketId] = useState<string | null>(null);
  const [inspectedAdvocate, setInspectedAdvocate] = useState<AdvocateRecord | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const db = getDb();
    if (!db) return;

    const unsubTickets = onSnapshot(
      query(collection(db, "support_tickets"), orderBy("createdAt", "desc"), limit(120)),
      (snap) => {
        setTickets(
          snap.docs.map((d) => {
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
          }),
        );
      },
      () => {},
    );

    const unsubAdvocates = onSnapshot(
      query(collection(db, "advocates_live"), limit(200)),
      (snap) => {
        setAdvocates(
          snap.docs.map((d) => {
            const data = d.data();
            const rawSpecs = Array.isArray(data.specializations)
              ? data.specializations.join(", ")
              : String(data.specialization ?? data.practiceArea ?? "");
            return {
              id: d.id,
              name: String(data.name ?? data.fullName ?? data.advocateName ?? d.id),
              city: String(data.city ?? data.district ?? ""),
              state: String(data.state ?? ""),
              court: String(data.court ?? data.primaryCourt ?? data.tier ?? ""),
              barId: String(data.barId ?? data.enrolmentNumber ?? data.rollNumber ?? ""),
              specialization: rawSpecs,
              email: String(data.email ?? ""),
            };
          }),
        );
      },
      () => {},
    );

    return () => {
      unsubTickets();
      unsubAdvocates();
    };
  }, []);

  const inspectedTicket = useMemo(
    () => (inspectedTicketId ? tickets.find((t) => t.id === inspectedTicketId) ?? null : null),
    [inspectedTicketId, tickets],
  );

  const openTicketsCount = useMemo(
    () => tickets.filter((t) => t.status === "open").length,
    [tickets],
  );

  const results = useMemo<SearchItem[]>(() => {
    const q = searchQuery.trim().toLowerCase();

    const matchedRoutes = ADMIN_ROUTES.filter((r) => {
      if (!q) return true;
      return `${r.title} ${r.subtitle} ${r.badge} ${r.keywords}`.toLowerCase().includes(q);
    });

    const matchedTickets: SearchItem[] = tickets
      .filter((t) => {
        if (!q) return t.status === "open";
        return `${t.ticketCode} ${t.email} ${t.username} ${t.category} ${t.message} ${t.pagePath} ${t.status}`
          .toLowerCase()
          .includes(q);
      })
      .slice(0, q ? 12 : 5)
      .map((t) => ({
        kind: "ticket",
        id: `ticket-${t.id}`,
        title: `${t.ticketCode} • ${t.email}`,
        subtitle: `${t.category} — ${t.message}`,
        badge: t.status.toUpperCase(),
        ticket: t,
      }));

    const matchedAdvocates: SearchItem[] = advocates
      .filter((a) => {
        if (!q) return false;
        return `${a.name} ${a.city} ${a.state} ${a.court} ${a.barId} ${a.specialization}`
          .toLowerCase()
          .includes(q);
      })
      .slice(0, 8)
      .map((a) => ({
        kind: "advocate",
        id: `advocate-${a.id}`,
        title: a.name,
        subtitle: [a.city, a.state, a.court, a.barId].filter(Boolean).join(" • ") || "Live Advocate",
        badge: "ADVOCATE",
        advocate: a,
      }));

    return [...matchedTickets, ...matchedAdvocates, ...matchedRoutes];
  }, [searchQuery, tickets, advocates]);

  const safeIndex = results.length > 0 ? Math.min(activeIndex, results.length - 1) : 0;

  useEffect(() => {
    if (!dropdownOpen) return;
    itemRefs.current[safeIndex]?.scrollIntoView({ block: "nearest" });
  }, [safeIndex, dropdownOpen]);

  const executeItem = useCallback(
    (item: SearchItem) => {
      setDropdownOpen(false);
      inputRef.current?.blur();

      if (item.kind === "route") {
        router.push(item.href);
        return;
      }
      if (item.kind === "ticket") {
        setInspectedAdvocate(null);
        setInspectedTicketId(item.ticket.id);
        return;
      }
      setInspectedTicketId(null);
      setInspectedAdvocate(item.advocate);
    },
    [router],
  );

  const toggleInspectedTicketStatus = useCallback(async () => {
    if (!inspectedTicket || updatingStatus) return;
    const db = getDb();
    if (!db) return;
    setUpdatingStatus(true);
    try {
      await updateDoc(doc(db, "support_tickets", inspectedTicket.id), {
        status: inspectedTicket.status === "open" ? "resolved" : "open",
      });
    } finally {
      setUpdatingStatus(false);
    }
  }, [inspectedTicket, updatingStatus]);

  // Global keyboard shortcuts (Cmd/Ctrl+K, /, Esc, and modal shortcuts)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTypingField = Boolean(
        target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable),
      );

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setInspectedTicketId(null);
        setInspectedAdvocate(null);
        setDropdownOpen(true);
        inputRef.current?.focus();
        inputRef.current?.select();
        return;
      }

      if (e.key === "/" && !isTypingField && !inspectedTicket && !inspectedAdvocate) {
        e.preventDefault();
        setDropdownOpen(true);
        inputRef.current?.focus();
        return;
      }

      if (e.key === "Escape") {
        if (inspectedTicket || inspectedAdvocate) {
          setInspectedTicketId(null);
          setInspectedAdvocate(null);
          return;
        }
        if (dropdownOpen) {
          setDropdownOpen(false);
          inputRef.current?.blur();
        }
        return;
      }

      if (inspectedTicket && !isTypingField) {
        const key = e.key.toLowerCase();
        if (key === "r") {
          e.preventDefault();
          void toggleInspectedTicketStatus();
        } else if (key === "m") {
          e.preventDefault();
          window.location.href = `mailto:${inspectedTicket.email}?subject=${encodeURIComponent(
            `[CH & SR Support • ${inspectedTicket.ticketCode}] Follow-up on your request`,
          )}`;
        } else if (key === "o") {
          e.preventDefault();
          const code = inspectedTicket.ticketCode;
          setInspectedTicketId(null);
          router.push(`/admin/tickets?ticket=${encodeURIComponent(code)}`);
        }
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [dropdownOpen, inspectedTicket, inspectedAdvocate, router, toggleInspectedTicketStatus]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!dropdownOpen) {
        setDropdownOpen(true);
        setActiveIndex(0);
        return;
      }
      if (results.length > 0) {
        setActiveIndex((prev) => (prev + 1) % results.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!dropdownOpen) {
        setDropdownOpen(true);
        setActiveIndex(Math.max(0, results.length - 1));
        return;
      }
      if (results.length > 0) {
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      }
    } else if (e.key === "Enter") {
      if (dropdownOpen && results[safeIndex]) {
        e.preventDefault();
        executeItem(results[safeIndex]);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      setDropdownOpen(false);
      inputRef.current?.blur();
    }
  };

  return (
    <>
      <div className="sticky top-0 z-40 border-b border-white/15 bg-black/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* Quick Nav Pills */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => router.push("/admin")}
              className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                pathname === "/admin"
                  ? "border-white bg-white text-black"
                  : "border-white/20 text-white/75 hover:border-white hover:text-white"
              }`}
            >
              <Shield size={11} strokeWidth={1.7} />
              Helix
            </button>
            <button
              type="button"
              onClick={() => router.push("/admin/tickets")}
              className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                pathname === "/admin/tickets"
                  ? "border-white bg-white text-black"
                  : "border-white/20 text-white/75 hover:border-white hover:text-white"
              }`}
            >
              <LifeBuoy size={11} strokeWidth={1.7} />
              Tickets ({openTicketsCount})
            </button>
          </div>

          {/* Dynamic Keyboard Search Bar */}
          <div ref={containerRef} className="relative flex-1 min-w-[240px] max-w-2xl">
            <div className="relative flex items-center">
              <Search
                size={14}
                strokeWidth={1.7}
                className="pointer-events-none absolute left-3.5 text-white/50"
              />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded={dropdownOpen}
                aria-controls="admin-command-results"
                aria-activedescendant={
                  dropdownOpen && results[safeIndex] ? results[safeIndex].id : undefined
                }
                value={searchQuery}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveIndex(0);
                  setDropdownOpen(true);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search tickets, emails, advocates, or admin pages… (↑↓ + Enter)"
                className="w-full border border-white/25 bg-white/[0.04] py-2 pl-10 pr-24 font-mono text-xs text-white placeholder:text-white/40 outline-none transition-colors focus:border-white focus:bg-black"
              />

              <div className="absolute right-2.5 flex items-center gap-1.5">
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear admin search"
                    onClick={() => {
                      setSearchQuery("");
                      setActiveIndex(0);
                      inputRef.current?.focus();
                    }}
                    className="rounded p-1 text-white/50 hover:bg-white/10 hover:text-white"
                  >
                    <X size={12} strokeWidth={1.7} />
                  </button>
                )}
                <kbd className="hidden items-center gap-0.5 border border-white/20 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[9px] uppercase text-white/60 sm:inline-flex">
                  <Command size={9} strokeWidth={1.8} />K
                </kbd>
              </div>
            </div>

            {dropdownOpen && (
              <div
                id="admin-command-results"
                role="listbox"
                className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-xl border border-white/30 bg-black/95 shadow-[0_24px_70px_rgba(0,0,0,0.95)] backdrop-blur-md"
              >
                <div className="flex items-center justify-between border-b border-white/15 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/50">
                  <span>
                    {results.length} {results.length === 1 ? "MATCH" : "MATCHES"}
                  </span>
                  <span className="hidden sm:inline">↑↓ NAVIGATE • ↵ OPEN • ESC CLOSE</span>
                </div>

                {results.length === 0 ? (
                  <div className="px-4 py-8 text-center">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/70">
                      NO MATCHING TICKETS, ADVOCATES, OR PAGES
                    </p>
                    <p className="mt-1 text-[11px] text-ash">
                      Try a ticket code (TKT-…), email address, advocate name, or &quot;tickets&quot;.
                    </p>
                  </div>
                ) : (
                  <div className="max-h-[60vh] overflow-y-auto p-1.5">
                    {results.map((item, idx) => {
                      const active = idx === safeIndex;
                      return (
                        <button
                          key={item.id}
                          id={item.id}
                          ref={(el) => {
                            itemRefs.current[idx] = el;
                          }}
                          role="option"
                          aria-selected={active}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => executeItem(item)}
                          className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                            active
                              ? "bg-white text-black"
                              : "text-white/85 hover:bg-white/[0.06]"
                          }`}
                        >
                          <div className="flex min-w-0 items-start gap-2.5">
                            <span
                              className={`mt-0.5 shrink-0 ${
                                active ? "text-black" : "text-white/55"
                              }`}
                            >
                              {item.kind === "ticket" ? (
                                <LifeBuoy size={14} strokeWidth={1.7} />
                              ) : item.kind === "advocate" ? (
                                <Users size={14} strokeWidth={1.7} />
                              ) : (
                                <Scale size={14} strokeWidth={1.7} />
                              )}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-mono text-xs font-medium">{item.title}</p>
                              <p
                                className={`mt-0.5 truncate text-[11px] ${
                                  active ? "text-black/75" : "text-ash"
                                }`}
                              >
                                {item.subtitle}
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <span
                              className={`border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] ${
                                active
                                  ? "border-black/30 text-black"
                                  : "border-white/20 text-white/60"
                              }`}
                            >
                              {item.badge}
                            </span>
                            {active && (
                              <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.1em] text-black">
                                <CornerDownLeft size={11} strokeWidth={2} />
                                OPEN
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Live Support Ticket Inspector Modal */}
      {inspectedTicket && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Ticket ${inspectedTicket.ticketCode}`}
          className="fixed inset-0 z-[9995] flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          onClick={() => setInspectedTicketId(null)}
        >
          <div
            className="glass w-full max-w-xl rounded-2xl border border-white/30 bg-black p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm font-semibold text-white">
                    {inspectedTicket.ticketCode}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${
                      inspectedTicket.status === "open"
                        ? "border-white/50 text-white"
                        : "border-white/20 text-white/55"
                    }`}
                  >
                    {inspectedTicket.status === "open" ? (
                      <Clock size={10} strokeWidth={1.7} />
                    ) : (
                      <CheckCircle2 size={10} strokeWidth={1.7} />
                    )}
                    {inspectedTicket.status}
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-xs text-white/80">
                  {inspectedTicket.email}{" "}
                  <span className="text-white/45">
                    • @{inspectedTicket.username} • {inspectedTicket.pagePath}
                  </span>
                </p>
              </div>
              <button
                type="button"
                aria-label="Close ticket inspector"
                onClick={() => setInspectedTicketId(null)}
                className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
              >
                <X size={16} strokeWidth={1.7} />
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-white/15 bg-white/[0.03] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
                {inspectedTicket.category} • Prior Q: {inspectedTicket.matchedQuestion}
              </p>
              <p className="mt-2.5 whitespace-pre-wrap text-sm leading-relaxed text-white/95">
                {inspectedTicket.message}
              </p>
              <p className="mt-3 font-mono text-[10px] text-white/45">
                Logged: {new Date(inspectedTicket.createdAt).toLocaleString("en-IN")}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${inspectedTicket.email}?subject=${encodeURIComponent(
                    `[CH & SR Support • ${inspectedTicket.ticketCode}] Follow-up on your request`,
                  )}`}
                  className="inline-flex items-center gap-1.5 border border-white/30 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.13em] text-white hover:border-white"
                >
                  <Mail size={12} strokeWidth={1.7} />
                  Reply (M)
                </a>

                <button
                  type="button"
                  disabled={updatingStatus}
                  onClick={() => void toggleInspectedTicketStatus()}
                  className="inline-flex items-center gap-1.5 bg-white px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.13em] text-black hover:opacity-85 disabled:opacity-50"
                >
                  {inspectedTicket.status === "open" ? (
                    <>
                      <CheckCircle2 size={12} strokeWidth={1.7} />
                      Mark Resolved (R)
                    </>
                  ) : (
                    <>
                      <RotateCcw size={12} strokeWidth={1.7} />
                      Reopen (R)
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  const code = inspectedTicket.ticketCode;
                  setInspectedTicketId(null);
                  router.push(`/admin/tickets?ticket=${encodeURIComponent(code)}`);
                }}
                className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.13em] text-white/75 hover:border-white hover:text-white"
              >
                <ExternalLink size={12} strokeWidth={1.7} />
                Open in Queue (O)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live Advocate Quick-View Modal */}
      {inspectedAdvocate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={inspectedAdvocate.name}
          className="fixed inset-0 z-[9995] flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          onClick={() => setInspectedAdvocate(null)}
        >
          <div
            className="glass w-full max-w-lg rounded-2xl border border-white/30 bg-black p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
              <div>
                <p className="label-mono">LIVE ADVOCATE RECORD</p>
                <h2 className="display mt-1 text-2xl text-white">{inspectedAdvocate.name}</h2>
              </div>
              <button
                type="button"
                aria-label="Close advocate inspector"
                onClick={() => setInspectedAdvocate(null)}
                className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
              >
                <X size={16} strokeWidth={1.7} />
              </button>
            </div>

            <dl className="mt-4 space-y-2.5 font-mono text-xs">
              {inspectedAdvocate.barId && (
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                  <dt className="text-white/50">BAR / ROLL ID</dt>
                  <dd className="text-white">{inspectedAdvocate.barId}</dd>
                </div>
              )}
              {(inspectedAdvocate.city || inspectedAdvocate.state) && (
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                  <dt className="text-white/50">LOCATION</dt>
                  <dd className="text-white">
                    {[inspectedAdvocate.city, inspectedAdvocate.state].filter(Boolean).join(", ")}
                  </dd>
                </div>
              )}
              {inspectedAdvocate.court && (
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                  <dt className="text-white/50">COURT</dt>
                  <dd className="text-white">{inspectedAdvocate.court}</dd>
                </div>
              )}
              {inspectedAdvocate.specialization && (
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                  <dt className="text-white/50">PRACTICE</dt>
                  <dd className="text-right text-white">{inspectedAdvocate.specialization}</dd>
                </div>
              )}
            </dl>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  const name = inspectedAdvocate.name;
                  setInspectedAdvocate(null);
                  router.push(`/lawyers?q=${encodeURIComponent(name)}`);
                }}
                className="inline-flex items-center gap-1.5 bg-white px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-black hover:opacity-85"
              >
                Open in Directory →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
