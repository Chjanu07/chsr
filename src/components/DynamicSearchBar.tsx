"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin, Scale, Search, User, X } from "lucide-react";
import { STATE_CONFIGS } from "@/data/states";
import { useLiveAdvocates } from "@/lib/advocateRegistry";
import { practiceLabel, tiersOf } from "@/lib/geo";

interface SearchResultItem {
  id: string;
  group: "Advocates" | "States & UTs" | "Courts";
  title: string;
  subtitle: string;
  badge: string;
  href: string;
}

const COURT_ITEMS: SearchResultItem[] = [
  {
    id: "court-hc",
    group: "Courts",
    title: "High Court Advocates",
    subtitle: "Filter directory by High Court jurisdiction",
    badge: "TIER",
    href: "/lawyers?court=High%20Court",
  },
  {
    id: "court-dc",
    group: "Courts",
    title: "District Court Advocates",
    subtitle: "Filter directory by District & Sessions Courts",
    badge: "TIER",
    href: "/lawyers?court=District%20Court",
  },
  {
    id: "court-sc",
    group: "Courts",
    title: "Supreme Court Advocates",
    subtitle: "Filter directory by Supreme Court of India",
    badge: "TIER",
    href: "/lawyers?court=Supreme%20Court",
  },
];

export function DynamicSearchBar() {
  const router = useRouter();
  const advocates = useLiveAdvocates();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      setSelectedIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      setQuery("");
    }
  }, [open]);

  const stateCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const l of advocates) {
      map[l.state] = (map[l.state] ?? 0) + 1;
    }
    return map;
  }, [advocates]);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();

    if (!q) {
      const topStates: SearchResultItem[] = STATE_CONFIGS.filter(
        (s) => (stateCounts[s.name] ?? 0) > 0,
      )
        .slice(0, 4)
        .map((s) => ({
          id: `st-${s.code}`,
          group: "States & UTs",
          title: s.name,
          subtitle: s.courtsInfo.highCourtName,
          badge: `${stateCounts[s.name] ?? 0}`,
          href: `/lawyers?state=${encodeURIComponent(s.name)}`,
        }));
      return [...COURT_ITEMS, ...topStates];
    }

    const matchedAdvocates: SearchResultItem[] = advocates
      .filter((l) => {
        const name = l.lawyerName.toLowerCase();
        const enrol = (l.enrolmentNumber ?? "").toLowerCase();
        const dist = l.locationDistrict.toLowerCase();
        const st = l.state.toLowerCase();
        const tiers = tiersOf(l).join(" ").toLowerCase();
        return (
          name.includes(q) ||
          enrol.includes(q) ||
          dist.includes(q) ||
          st.includes(q) ||
          tiers.includes(q)
        );
      })
      .slice(0, 8)
      .map((l) => ({
        id: `adv-${l.id}`,
        group: "Advocates",
        title: l.lawyerName,
        subtitle: `${l.state} • ${l.locationDistrict} • ${tiersOf(l).join(" / ")}${
          l.enrolmentNumber ? ` • ${l.enrolmentNumber}` : ""
        }`,
        badge: practiceLabel(l) ?? "VERIFIED",
        href: `/lawyers?state=${encodeURIComponent(l.state)}&q=${encodeURIComponent(l.lawyerName)}`,
      }));

    const matchedStates: SearchResultItem[] = STATE_CONFIGS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase() === q ||
        s.courtsInfo.highCourtName.toLowerCase().includes(q) ||
        s.cityNames.some((c) => c.toLowerCase().includes(q)),
    )
      .slice(0, 5)
      .map((s) => {
        const count = stateCounts[s.name] ?? 0;
        return {
          id: `st-${s.code}`,
          group: "States & UTs",
          title: s.name,
          subtitle: s.courtsInfo.highCourtName,
          badge: count > 0 ? `${count} LISTED` : "SOON",
          href: `/lawyers?state=${encodeURIComponent(s.name)}`,
        };
      });

    const matchedCourts = COURT_ITEMS.filter(
      (c) => c.title.toLowerCase().includes(q) || c.subtitle.toLowerCase().includes(q),
    );

    return [...matchedAdvocates, ...matchedStates, ...matchedCourts];
  }, [advocates, query, stateCounts]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && results[selectedIdx]) {
      e.preventDefault();
      go(results[selectedIdx].href);
    }
  };

  const iconFor = (group: SearchResultItem["group"]) => {
    if (group === "Advocates") return User;
    if (group === "States & UTs") return MapPin;
    return Scale;
  };

  return (
    <>
      {/* Navbar Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search advocates, states, or courts"
        className="glass inline-flex items-center gap-2.5 border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/75 transition-colors hover:border-white/60 hover:text-white"
      >
        <Search size={12} strokeWidth={1.6} />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden border border-white/20 px-1.5 py-0.5 text-[9px] text-white/50 md:inline">
          ⌘K
        </kbd>
      </button>

      {/* Dynamic Command Palette Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Dynamic Search"
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-[12vh] backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass flex max-h-[72vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/30 bg-black/95 shadow-2xl"
            >
              {/* Search Input Header */}
              <div className="flex items-center gap-3 border-b border-hairline px-5 py-4">
                <Search size={16} strokeWidth={1.6} className="shrink-0 text-white/60" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Search advocate name, Bar Council no., state, city, or court…"
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/40 outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="text-white/50 transition-colors hover:text-white"
                  >
                    <X size={14} strokeWidth={1.6} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="border border-white/20 px-2 py-0.5 font-mono text-[10px] uppercase text-white/55 hover:border-white hover:text-white"
                >
                  ESC
                </button>
              </div>

              {/* Dynamic Results List */}
              <div className="overflow-y-auto p-2">
                {results.length === 0 ? (
                  <div className="px-4 py-10 text-center">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/65">
                      No matches for &ldquo;{query}&rdquo;
                    </p>
                    <p className="mt-1.5 text-xs text-ash">
                      Try an advocate name, Bar Council enrolment number (e.g. GJ/…), state, or court tier.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {results.map((item, idx) => {
                      const Icon = iconFor(item.group);
                      const active = idx === selectedIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIdx(idx)}
                          onClick={() => go(item.href)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-colors ${
                            active
                              ? "bg-white text-black"
                              : "text-white hover:bg-white/[0.06]"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                                active
                                  ? "border-black/20 bg-black/10 text-black"
                                  : "border-white/15 bg-white/[0.04] text-white/70"
                              }`}
                            >
                              <Icon size={14} strokeWidth={1.6} />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">{item.title}</p>
                              <p
                                className={`truncate font-mono text-[10px] uppercase tracking-[0.1em] ${
                                  active ? "text-black/65" : "text-ash"
                                }`}
                              >
                                {item.subtitle}
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <span
                              className={`border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${
                                active
                                  ? "border-black/25 text-black/80"
                                  : "border-white/20 text-white/60"
                              }`}
                            >
                              {item.badge}
                            </span>
                            <ArrowUpRight size={13} strokeWidth={1.6} className="opacity-70" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Footer Hints */}
              <div className="flex items-center justify-between border-t border-hairline px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                <span>{advocates.length} LIVE ADVOCATES • {STATE_CONFIGS.length} STATES</span>
                <span className="hidden sm:inline">↑↓ NAVIGATE • ENTER OPEN</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
