"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Compass,
  Landmark,
  MapPin,
  Navigation,
  RefreshCw,
  Scale,
  Search,
} from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  formatDistanceKm,
  haversineKm,
  INDIAN_COURTS,
  PRACTICE_TIERS,
  REFERENCE_ORIGINS,
  type IndianCourt,
  type PracticeTierId,
} from "@/data/indianCourts";

type Origin = { lat: number; lng: number; label: string; mode: "gps" | "manual" };

const FALLBACK_ORIGIN: Origin = {
  lat: 28.6139,
  lng: 77.209,
  label: "New Delhi (Default)",
  mode: "manual",
};

const TIER_RANK: Record<IndianCourt["tier"], number> = { supreme: 0, high: 1, district: 2 };

export default function PracticeTiersPage() {
  const [tier, setTier] = useState<PracticeTierId>("all");
  const [stateFilter, setStateFilter] = useState("ALL");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"distance" | "hierarchy">("distance");
  const [origin, setOrigin] = useState<Origin>(FALLBACK_ORIGIN);
  const [gpsState, setGpsState] = useState<"locating" | "locked" | "fallback">("locating");
  const [gpsNote, setGpsNote] = useState("");

  const locateUser = useCallback(() => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setGpsState("fallback");
      setGpsNote("GPS unavailable — choose a city below.");
      return;
    }
    setGpsState("locating");
    setGpsNote("");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const lat = Number(coords.latitude.toFixed(4));
        const lng = Number(coords.longitude.toFixed(4));
        setOrigin({
          lat,
          lng,
          label: `Live GPS (${lat.toFixed(2)}°N, ${lng.toFixed(2)}°E)`,
          mode: "gps",
        });
        setGpsState("locked");
      },
      () => {
        setGpsState("fallback");
        setGpsNote("Location permission denied — pick a reference city below.");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const t = new URLSearchParams(window.location.search).get("tier");
      if (t === "supreme" || t === "high" || t === "district") setTier(t);
    }, 0);

    if (typeof window !== "undefined" && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          const lat = Number(coords.latitude.toFixed(4));
          const lng = Number(coords.longitude.toFixed(4));
          setOrigin({
            lat,
            lng,
            label: `Live GPS (${lat.toFixed(2)}°N, ${lng.toFixed(2)}°E)`,
            mode: "gps",
          });
          setGpsState("locked");
        },
        () => {
          setGpsState("fallback");
          setGpsNote("Location permission denied — pick a reference city below.");
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
      );
    } else {
      window.setTimeout(() => {
        setGpsState("fallback");
        setGpsNote("GPS unavailable — choose a city below.");
      }, 0);
    }

    return () => window.clearTimeout(timer);
  }, []);

  const states = useMemo(
    () => ["ALL", ...Array.from(new Set(INDIAN_COURTS.map((c) => c.state))).sort()],
    [],
  );

  const courts = useMemo(
    () =>
      INDIAN_COURTS.map((c) => ({
        ...c,
        distanceKm: haversineKm(origin.lat, origin.lng, c.lat, c.lng),
      })),
    [origin],
  );

  const nearestCourt = useMemo(
    () => [...courts].sort((a, b) => a.distanceKm - b.distanceKm)[0],
    [courts],
  );
  const nearestHighCourt = useMemo(
    () => courts.filter((c) => c.tier === "high").sort((a, b) => a.distanceKm - b.distanceKm)[0],
    [courts],
  );
  const supremeCourt = useMemo(() => courts.find((c) => c.tier === "supreme"), [courts]);

  const counts = useMemo(
    () => ({
      all: INDIAN_COURTS.length,
      supreme: INDIAN_COURTS.filter((c) => c.tier === "supreme").length,
      high: INDIAN_COURTS.filter((c) => c.tier === "high").length,
      district: INDIAN_COURTS.filter((c) => c.tier === "district").length,
    }),
    [],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courts
      .filter((c) => {
        if (tier !== "all" && c.tier !== tier) return false;
        if (stateFilter !== "ALL" && c.state !== stateFilter) return false;
        if (!q) return true;
        return `${c.name} ${c.city} ${c.state} ${c.jurisdiction} ${c.seatType}`
          .toLowerCase()
          .includes(q);
      })
      .sort((a, b) => {
        if (sortBy === "hierarchy" && TIER_RANK[a.tier] !== TIER_RANK[b.tier]) {
          return TIER_RANK[a.tier] - TIER_RANK[b.tier];
        }
        return a.distanceKm - b.distanceKm;
      });
  }, [courts, tier, stateFilter, query, sortBy]);

  return (
    <div id="top">
      <TopBar />
      <Navbar />

      <main className="relative min-h-screen overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="vignette pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-6 py-12 sm:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/70 hover:text-white"
              >
                <ArrowLeft size={13} strokeWidth={1.6} />
                Back to Radar
              </Link>
              <Link
                href="/lawyers"
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50 hover:text-white"
              >
                Advocate Directory →
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="glass inline-flex items-center gap-2 border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85">
                <span
                  className={`h-2 w-2 rounded-full ${
                    gpsState === "locked" ? "animate-pulse bg-white" : "bg-white/40"
                  }`}
                />
                {gpsState === "locating" ? "LOCKING GPS…" : origin.label}
              </span>
              <button
                type="button"
                onClick={locateUser}
                className="inline-flex items-center gap-1.5 bg-white px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-black hover:opacity-85"
              >
                <RefreshCw
                  size={12}
                  strokeWidth={1.8}
                  className={gpsState === "locating" ? "animate-spin" : ""}
                />
                Refresh GPS
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="label-mono">
                PRACTICE TIERS • ALL-INDIA JUDICIAL ATLAS ({INDIAN_COURTS.length} COURTS)
              </p>
              <h1 className="display mt-2 text-4xl text-white sm:text-5xl">
                Courts of India &amp; Live Distance
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ash">
                Supreme Court, 25 High Courts with permanent &amp; circuit benches, and major
                District &amp; Sessions Courts across India — ranked by straight-line distance from
                you.
              </p>
            </div>

            <div className="w-full max-w-xs">
              <label className="label-mono block">Measure Distance From</label>
              <select
                value={origin.mode === "gps" ? "GPS" : origin.label}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === "GPS") {
                    locateUser();
                    return;
                  }
                  const city = REFERENCE_ORIGINS.find((c) => c.label === val);
                  if (city) {
                    setOrigin({ ...city, mode: "manual" });
                    setGpsState("fallback");
                    setGpsNote("");
                  }
                }}
                className="glass mt-1.5 w-full border border-white/25 bg-black px-3 py-2 font-mono text-xs text-white outline-none focus:border-white"
              >
                {origin.mode === "gps" && <option value="GPS">{origin.label}</option>}
                {REFERENCE_ORIGINS.map((c) => (
                  <option key={c.label} value={c.label}>
                    {c.label}
                  </option>
                ))}
              </select>
              {gpsNote && <p className="mt-1.5 font-mono text-[10px] text-white/55">{gpsNote}</p>}
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {nearestCourt && (
              <div className="glass rounded-2xl border border-white/25 p-5">
                <p className="label-mono flex items-center gap-1.5">
                  <Compass size={12} strokeWidth={1.6} /> NEAREST COURT
                </p>
                <p className="mt-2 font-mono text-2xl text-white">
                  {formatDistanceKm(nearestCourt.distanceKm)}
                </p>
                <p className="mt-1 text-xs text-white/85">{nearestCourt.name}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase text-ash">
                  {nearestCourt.city}, {nearestCourt.state}
                </p>
              </div>
            )}
            {nearestHighCourt && (
              <div className="glass rounded-2xl border border-white/15 p-5">
                <p className="label-mono flex items-center gap-1.5">
                  <Landmark size={12} strokeWidth={1.6} /> NEAREST HIGH COURT
                </p>
                <p className="mt-2 font-mono text-2xl text-white">
                  {formatDistanceKm(nearestHighCourt.distanceKm)}
                </p>
                <p className="mt-1 text-xs text-white/85">{nearestHighCourt.name}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase text-ash">
                  {nearestHighCourt.city} • {nearestHighCourt.seatType}
                </p>
              </div>
            )}
            {supremeCourt && (
              <div className="glass rounded-2xl border border-white/15 p-5">
                <p className="label-mono flex items-center gap-1.5">
                  <Scale size={12} strokeWidth={1.6} /> SUPREME COURT OF INDIA
                </p>
                <p className="mt-2 font-mono text-2xl text-white">
                  {formatDistanceKm(supremeCourt.distanceKm)}
                </p>
                <p className="mt-1 text-xs text-white/85">Tilak Marg, New Delhi</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase text-ash">
                  Apex Constitutional Court
                </p>
              </div>
            )}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {PRACTICE_TIERS.map((item) => {
              const active = tier === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTier(active ? "all" : item.id)}
                  className={`glass rounded-2xl border p-6 text-left transition-all ${
                    active
                      ? "border-white bg-white/[0.08]"
                      : "border-white/15 hover:border-white/45 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/65">
                      {item.code}
                    </span>
                    <span
                      className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase ${
                        active
                          ? "border-white bg-white text-black"
                          : "border-white/20 text-white/75"
                      }`}
                    >
                      {counts[item.id]} {counts[item.id] === 1 ? "COURT" : "COURTS"}
                    </span>
                  </div>
                  <h2 className="display mt-3 text-2xl text-white">{item.title}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-ash">{item.subtitle}</p>
                  <p className="mt-4 border-t border-hairline pt-3 font-mono text-[10px] uppercase text-white/55">
                    {item.scope}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="glass mt-8 flex flex-col gap-3 rounded-2xl border border-white/15 p-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search
                size={14}
                strokeWidth={1.6}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ash"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any court, bench, city, or state…"
                className="w-full border border-white/15 bg-black/70 py-2.5 pl-10 pr-4 font-mono text-xs text-white outline-none focus:border-white/60"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setTier("all")}
                className={`border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] ${
                  tier === "all"
                    ? "border-white bg-white text-black"
                    : "border-white/20 text-white/75 hover:border-white"
                }`}
              >
                All ({counts.all})
              </button>

              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                aria-label="Filter by state"
                className="border border-white/20 bg-black px-3 py-2 font-mono text-[10px] uppercase text-white outline-none focus:border-white"
              >
                {states.map((st) => (
                  <option key={st} value={st}>
                    {st === "ALL" ? "ALL STATES & UTs" : st}
                  </option>
                ))}
              </select>

              <div className="inline-flex border border-white/20">
                <button
                  type="button"
                  onClick={() => setSortBy("distance")}
                  className={`px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] ${
                    sortBy === "distance" ? "bg-white text-black" : "text-white/70 hover:text-white"
                  }`}
                >
                  Nearest
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy("hierarchy")}
                  className={`px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] ${
                    sortBy === "hierarchy"
                      ? "bg-white text-black"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  Hierarchy
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
              SHOWING {visible.length} OF {INDIAN_COURTS.length} COURTS
            </p>
            {(tier !== "all" || stateFilter !== "ALL" || query) && (
              <button
                type="button"
                onClick={() => {
                  setTier("all");
                  setStateFilter("ALL");
                  setQuery("");
                }}
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/65 underline underline-offset-4 hover:text-white"
              >
                Reset Filters
              </button>
            )}
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((c) => (
              <article
                key={c.id}
                className="glass flex flex-col justify-between rounded-2xl border border-white/15 p-5 transition-colors hover:border-white/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 border border-white/20 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/75">
                      {c.tier === "supreme" ? (
                        <Scale size={11} strokeWidth={1.6} />
                      ) : c.tier === "high" ? (
                        <Landmark size={11} strokeWidth={1.6} />
                      ) : (
                        <Building2 size={11} strokeWidth={1.6} />
                      )}
                      {c.seatType}
                    </span>
                    <div className="text-right">
                      <p className="font-mono text-lg font-medium text-white">
                        {formatDistanceKm(c.distanceKm)}
                      </p>
                      <p className="font-mono text-[9px] uppercase text-white/45">FROM YOU</p>
                    </div>
                  </div>

                  <h3 className="mt-4 text-base font-medium leading-snug text-white">{c.name}</h3>
                  <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-white/70">
                    <MapPin size={12} strokeWidth={1.6} className="shrink-0 text-white/50" />
                    {c.city}, {c.state}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ash">
                    <span className="font-mono text-[10px] uppercase text-white/55">
                      Jurisdiction:{" "}
                    </span>
                    {c.jurisdiction}
                    {c.established ? ` • Est. ${c.established}` : ""}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-hairline pt-4">
                  <Link
                    href={`/lawyers?state=${encodeURIComponent(c.state)}`}
                    className="flex-1 bg-white py-2 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-black hover:opacity-85"
                  >
                    Find Advocates →
                  </Link>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${c.lat},${c.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border border-white/25 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.13em] text-white/85 hover:border-white hover:text-white"
                  >
                    <Navigation size={11} strokeWidth={1.6} />
                    Route
                    <ArrowUpRight size={11} strokeWidth={1.6} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {visible.length === 0 && (
            <div className="glass mt-6 rounded-2xl border border-white/15 p-10 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/75">
                NO COURTS MATCH YOUR FILTER
              </p>
              <p className="mt-2 text-xs text-ash">
                Try clearing your search or switching the State/UT dropdown back to All.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
