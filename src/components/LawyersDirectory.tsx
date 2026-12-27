"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  LocateFixed,
  Lock,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useLiveAdvocates } from "@/lib/advocateRegistry";
import { STATE_CONFIGS, STATE_MAP, STATE_NAMES } from "@/data/states";
import { SITE } from "@/lib/config";
import { practiceYears, stateOf, tiersOf, withDistance } from "@/lib/geo";
import type {
  Coordinates,
  CourtFilter,
  LawyerWithDistance,
  StateName,
} from "@/types/lawyer";
import { AdvocateCard } from "@/components/AdvocateCard";
import { RegionSelector } from "@/components/RegionSelector";
import { StateScroller } from "@/components/StateScroller";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/components/LanguageProvider";

const COURT_FILTERS: CourtFilter[] = ["All", "District Court", "High Court", "Supreme Court"];
const EXPERIENCE_VALUES = [0, 5, 15, 30];
const PAGE_SIZE = 12;

interface Origin {
  key: string;
  label: string;
  coords: Coordinates;
}

function Pill({
  active,
  onClick,
  muted = false,
  children,
}: {
  active: boolean;
  onClick: () => void;
  muted?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
        active
          ? "border-white bg-white text-black"
          : muted
            ? "border-white/15 text-white/35 hover:border-white/40 hover:text-white/65"
            : "border-white/25 text-white/75 hover:border-white hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

export function LawyersDirectory() {
  const { t } = useLanguage();
  const advocates = useLiveAdvocates();
  const [unlocked, setUnlocked] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [permissionFailed, setPermissionFailed] = useState(false);
  const [gateError, setGateError] = useState("");
  const [locating, setLocating] = useState(false);
  const [manualState, setManualState] = useState<StateName>(STATE_NAMES[0]);

  const [nearbyMode, setNearbyMode] = useState(false);
  const [showFilters, setShowFilters] = useState(true);

  const [court, setCourt] = useState<CourtFilter>("All");
  const [state, setState] = useState<StateName | "All">("All");
  const [urlPinnedState, setUrlPinnedState] = useState(false);
  const [origin, setOrigin] = useState<Origin | null>(null);
  const [gpsState, setGpsState] = useState<StateName | null>(null);
  const [geoMsg, setGeoMsg] = useState("");
  const [radius, setRadius] = useState<number>(SITE.defaultRadiusKm);
  const [minYears, setMinYears] = useState(0);
  const [district, setDistrict] = useState("All");
  const [query, setQuery] = useState("");
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get("q");
    const distParam = params.get("district");
    if (qParam) setQuery(qParam);
    if (distParam) {
      setNearbyMode(false);
      setDistrict(distParam);
    }
  }, []);
  const [sort, setSort] = useState<"distance" | "experience">("distance");
  const [shown, setShown] = useState(PAGE_SIZE);

  const applyGpsCoords = useCallback(
    (coords: Coordinates, preserveStateSelection: boolean, keepNearbyAllStates = false) => {
      const st = stateOf(coords);
      const payload = { coords, label: "Your live location", source: "gps" as const, state: st };
      try {
        window.sessionStorage.setItem("chsr_origin", JSON.stringify(payload));
      } catch {}
      window.dispatchEvent(new CustomEvent("chsr:origin", { detail: payload }));
      if (st) {
        window.dispatchEvent(new CustomEvent<StateName>("chsr:state", { detail: st }));
      }

      setOrigin({ key: "live", label: t.dir.geoActive, coords });
      setSort("distance");
      setGpsState(st);
      setUnlocked(true);
      setLocating(false);
      setPermissionFailed(false);
      setGateError("");

      if (keepNearbyAllStates) {
        setState("All");
        setGeoMsg(st ? `${t.dir.geoActive} • ${t.states[st] ?? st}` : t.dir.geoActive);
        return;
      }

      if (st && STATE_MAP[st]) {
        if (!preserveStateSelection) setState(st);
        setGeoMsg(`${t.dir.geoActive} • ${t.states[st] ?? st}`);
      } else {
        if (!preserveStateSelection) setState("All");
        setGeoMsg(t.dir.geoOutside);
      }
    },
    [t],
  );

  const requestLocationAccess = useCallback(
    (preserveStateSelection = urlPinnedState, keepNearbyAllStates = nearbyMode) => {
      if (typeof navigator === "undefined" || !navigator.geolocation) {
        setGateError(t.dir.geoUnsupported);
        setPermissionFailed(true);
        setLocating(false);
        return;
      }

      setLocating(true);
      setGateError("");
      setGeoMsg(t.dir.geoLocating);
      window.dispatchEvent(new Event("chsr:locating"));

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          applyGpsCoords(
            { lat: pos.coords.latitude, lng: pos.coords.longitude },
            preserveStateSelection,
            keepNearbyAllStates,
          );
        },
        (err) => {
          const msg = err.code === 1 ? t.dir.geoDenied : t.dir.geoFailed;
          setLocating(false);
          setPermissionFailed(true);
          setGateError(msg);
          setGeoMsg(msg);
          window.dispatchEvent(new CustomEvent("chsr:locate-error", { detail: msg }));
        },
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
      );
    },
    [applyGpsCoords, nearbyMode, t, urlPinnedState],
  );

  // Read URL params (?nearby=1&radius=300&state=...&court=...) and restore GPS session
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qNearby = params.get("nearby") === "1";
    const qRadius = Number(params.get("radius"));
    const qState = params.get("state");
    const qCourt = params.get("court");
    let hasUrlState = false;

    if (Number.isFinite(qRadius) && qRadius >= SITE.minRadiusKm && qRadius <= SITE.maxRadiusKm) {
      setRadius(qRadius);
    }

    if (qNearby) {
      setNearbyMode(true);
      setShowFilters(false);
      setState("All");
      setSort("distance");
    }

    if (qState && STATE_MAP[qState]) {
      setState(qState);
      setManualState(qState);
      setUrlPinnedState(true);
      setNearbyMode(false);
      setShowFilters(true);
      hasUrlState = true;
    }

    if (
      qCourt === "All" ||
      qCourt === "District Court" ||
      qCourt === "High Court" ||
      qCourt === "Supreme Court"
    ) {
      setCourt(qCourt);
    }

    let restored = false;
    try {
      const saved = window.sessionStorage.getItem("chsr_origin");
      if (saved) {
        const parsed = JSON.parse(saved) as {
          coords?: Coordinates;
          label?: string;
          source?: string;
          state?: StateName | null;
        };
        if (parsed?.source === "gps" && parsed.coords) {
          restored = true;
          setOrigin({
            key: "live",
            label: parsed.label || "Your live location",
            coords: parsed.coords,
          });
          setSort("distance");
          if (parsed.state && STATE_MAP[parsed.state]) {
            setGpsState(parsed.state);
            if (!hasUrlState && !qNearby) setState(parsed.state);
          }
          setUnlocked(true);
        }
      }
    } catch {}

    setCheckingSession(false);

    if (!restored && typeof navigator !== "undefined" && navigator.permissions?.query) {
      navigator.permissions
        .query({ name: "geolocation" as PermissionName })
        .then((status) => {
          if (status.state === "granted") {
            requestLocationAccess(hasUrlState, qNearby);
          }
        })
        .catch(() => {});
    }
  }, [requestLocationAccess]);

  // Listen to GPS grants triggered via LanguageProvider modal
  useEffect(() => {
    const onOrigin = (e: Event) => {
      const detail = (
        e as CustomEvent<{
          coords: Coordinates;
          label: string;
          source: "gps" | "place";
          state: StateName | null;
        } | null>
      ).detail;
      if (!detail || detail.source !== "gps") return;
      setOrigin({ key: "live", label: detail.label, coords: detail.coords });
      setSort("distance");
      setUnlocked(true);
      setLocating(false);
      setPermissionFailed(false);
      setGateError("");
      if (detail.state && STATE_MAP[detail.state]) {
        setGpsState(detail.state);
        if (!urlPinnedState && !nearbyMode) setState(detail.state);
        setGeoMsg(`${t.dir.geoActive} • ${t.states[detail.state] ?? detail.state}`);
      }
    };
    window.addEventListener("chsr:origin", onOrigin);
    return () => window.removeEventListener("chsr:origin", onOrigin);
  }, [nearbyMode, t, urlPinnedState]);

  const switchState = (next: StateName | "All") => {
    if (next === state && !nearbyMode) return;
    setNearbyMode(false);
    setState(next);
    setDistrict("All");
    if (origin && origin.key !== "live") {
      setOrigin(null);
      setSort("experience");
    }
    setGeoMsg("");
  };

  const pickPlace = (name: string) => {
    if (state === "All") return;
    const cfg = STATE_MAP[state];
    const coords = cfg?.cities[name];
    if (!coords) return;
    const label = cfg.cityLabels?.[name] ?? name;
    setNearbyMode(false);
    setOrigin({ key: name, label, coords });
    setSort("distance");
    setGeoMsg("");
  };

  const unlockWithManualCity = (cityName: string) => {
    const cfg = STATE_MAP[manualState];
    const coords = cfg?.cities[cityName];
    if (!coords) return;
    const label = cfg.cityLabels?.[cityName] ?? cityName;
    setState(manualState);
    setOrigin({ key: cityName, label, coords });
    setSort("distance");
    setUnlocked(true);
    setGeoMsg(`Location set to ${label}`);
  };

  const clearDistanceFilter = () => {
    setNearbyMode(false);
    setOrigin(null);
    setSort("experience");
    setGeoMsg("");
  };

  const stateCountsForCourt = useMemo(() => {
    const map: Record<string, number> = { All: 0 };
    for (const s of STATE_NAMES) map[s] = 0;
    for (const l of advocates) {
      if (court !== "All" && !tiersOf(l).includes(court)) continue;
      map.All += 1;
      map[l.state] = (map[l.state] ?? 0) + 1;
    }
    return map;
  }, [advocates, court]);

  const statesWithMatches = useMemo(
    () => STATE_NAMES.filter((s) => (stateCountsForCourt[s] ?? 0) > 0),
    [stateCountsForCourt],
  );

  const districts = useMemo(() => {
    if (state === "All") return [];
    const set = Array.from(
      new Set(
        advocates.filter(
          (l) => l.state === state && (court === "All" || tiersOf(l).includes(court)),
        ).map((l) => l.locationDistrict),
      ),
    );
    const named = set.filter((d) => d !== state).sort();
    return set.includes(state) ? [...named, state] : named;
  }, [advocates, state, court]);

  const applyRadiusFilter = Boolean(
    origin && (nearbyMode || origin.key !== "live" || (gpsState && state === gpsState)),
  );

  const { results, unplaced } = useMemo(() => {
    if (!unlocked) return { results: [] as LawyerWithDistance[], unplaced: 0 };

    const q = query.trim().toLowerCase();
    const qCompact = q.replace(/\s/g, "");
    let skipped = 0;

    const base =
      nearbyMode || state === "All"
        ? advocates
        : advocates.filter((l) => l.state === state);

    let list: LawyerWithDistance[] = origin
      ? withDistance(base, origin.coords)
      : base.map((l) => ({ ...l, distanceKm: null }));

    list = list.filter((l) => {
      if (court !== "All" && !tiersOf(l).includes(court)) return false;
      if (minYears > 0 && practiceYears(l) < minYears) return false;
      if (!nearbyMode && district !== "All" && l.locationDistrict !== district) return false;
      if (q) {
        const nameHit = l.lawyerName.toLowerCase().includes(q);
        const enrolHit =
          qCompact.length > 0 &&
          (l.enrolmentNumber ?? "").toLowerCase().replace(/\s/g, "").includes(qCompact);
        const stateHit = l.state.toLowerCase().includes(q);
        const distHit = l.locationDistrict.toLowerCase().includes(q);
        if (!nameHit && !enrolHit && !stateHit && !distHit) return false;
      }
      if (applyRadiusFilter) {
        if (l.distanceKm === null) {
          skipped += 1;
          return false;
        }
        if (l.distanceKm > radius) return false;
      }
      return true;
    });

    list.sort((a, b) =>
      sort === "distance" && origin
        ? (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity)
        : practiceYears(b) - practiceYears(a),
    );
    return { results: list, unplaced: skipped };
  }, [advocates, unlocked, nearbyMode, state, origin, applyRadiusFilter, radius, court, minYears, district, query, sort]);

  useEffect(() => {
    setShown(PAGE_SIZE);
  }, [nearbyMode, state, origin, radius, court, minYears, district, query, sort]);

  const clearAll = () => {
    setNearbyMode(false);
    setCourt("All");
    setMinYears(0);
    setDistrict("All");
    setQuery("");
    clearDistanceFilter();
  };

  if (checkingSession) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center px-6 py-20">
        <p className="label-mono text-white/60">CHECKING LOCATION ACCESS…</p>
      </div>
    );
  }

  // Strictly block lawyer listings until location permission is granted
  if (!unlocked) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft size={13} strokeWidth={1.5} />
            Back to Home
          </Link>
          <Link
            href="/courts"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60 transition-colors hover:text-white"
          >
            View Courts →
          </Link>
        </div>

        <div className="glass relative rounded-2xl border border-white/25 p-8 text-center sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-white/[0.04]">
            <LocateFixed
              size={22}
              strokeWidth={1.5}
              className={locating ? "animate-spin text-white" : "text-white"}
            />
          </div>

          <p className="label-mono mt-6 inline-flex items-center gap-2 text-white/70">
            <Lock size={11} strokeWidth={1.5} />
            LOCATION ACCESS REQUIRED
          </p>

          <h1 className="display mt-4 text-3xl leading-tight text-white sm:text-5xl">
            Allow location access to view lawyers near you
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ash sm:text-base">
            To show verified advocates in your jurisdiction and calculate real distances from your
            town or city, please allow GPS location access. Your coordinates stay in your browser
            and are never stored on our servers.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              disabled={locating}
              onClick={() => requestLocationAccess()}
              className="inline-flex items-center justify-center gap-2.5 bg-white px-7 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-85 disabled:opacity-60"
            >
              <LocateFixed size={15} strokeWidth={1.75} />
              {locating ? "Requesting GPS permission…" : "Allow location access"}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={12} strokeWidth={1.5} />
              Private • On-device distance only
            </span>
            <span>
              {advocates.length} advocates across {STATE_CONFIGS.length} states
            </span>
          </div>

          {gateError && (
            <div className="mt-8 border-t border-hairline pt-6 text-left">
              <p
                role="status"
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/80"
              >
                {gateError}
              </p>
              <p className="mt-2 text-xs text-ash">
                Enable location permission in your browser&apos;s address bar and tap &ldquo;Allow
                location access&rdquo; again — or select your state and city below to continue.
              </p>

              {permissionFailed && (
                <div className="mt-5 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {STATE_NAMES.map((s) => (
                      <Pill
                        key={s}
                        active={manualState === s}
                        onClick={() => setManualState(s)}
                      >
                        {t.states[s] ?? s}
                      </Pill>
                    ))}
                  </div>
                  <RegionSelector
                    state={manualState}
                    selected={null}
                    onSelect={unlockWithManualCity}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  const activeStateCfg = nearbyMode || state === "All" ? null : STATE_MAP[state];
  const stateNote =
    nearbyMode || state === "All"
      ? undefined
      : (t.dir.stateNotes[state] ?? STATE_MAP[state]?.note);
  const activeRegionLabel = nearbyMode
    ? "Near You"
    : state === "All"
      ? `${STATE_CONFIGS.length} States`
      : (t.states[state] ?? state);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 sm:py-14">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft size={13} strokeWidth={1.5} />
            Back to Radar
          </Link>
          <Link
            href="/courts"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60 transition-colors hover:text-white"
          >
            Courts
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          className="inline-flex items-center gap-2 border border-white/35 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
        >
          <SlidersHorizontal size={12} strokeWidth={1.5} />
          {showFilters ? "Hide Filters" : "Filters & Other States"}
        </button>
      </div>

      {/* Compact focused header so nearby lawyers appear immediately */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label-mono inline-flex items-center gap-2 text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_#fff]" />
            {nearbyMode
              ? `NEARBY RADAR RESULTS • WITHIN ${radius} KM`
              : `${t.dir.kicker}`}
          </p>
          <h1 className="display mt-2 text-3xl leading-tight sm:text-5xl">
            {nearbyMode
              ? `${results.length} Lawyer${results.length === 1 ? "" : "s"} Near You`
              : t.dir.heading}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="label-mono">{t.dir.sort}</span>
          <Pill active={sort === "experience"} onClick={() => setSort("experience")}>
            {t.dir.experience}
          </Pill>
          <button
            type="button"
            disabled={!origin}
            onClick={() => setSort("distance")}
            aria-pressed={sort === "distance" && !!origin}
            className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
              sort === "distance" && origin
                ? "border-white bg-white text-black"
                : "border-white/25 text-white/70 hover:border-white hover:text-white"
            }`}
          >
            {t.dir.distance}
          </button>
        </div>
      </div>

      {/* Collapsible Filter Console (hidden by default in direct nearby mode) */}
      {showFilters && (
        <section id="directory" className="scroll-mt-24">
          <div className="glass mt-6 grid gap-8 rounded-2xl p-6 lg:grid-cols-2">
            <div className="lg:col-span-2">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <span className="label-mono flex items-center gap-2">
                  <MapPin size={12} strokeWidth={1.5} />
                  {gpsState
                    ? `${t.dir.stateLabel} • GPS: ${t.states[gpsState] ?? gpsState}`
                    : `${t.dir.stateLabel} / Region`}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setNearbyMode(true);
                      requestLocationAccess(false, true);
                    }}
                    disabled={locating}
                    className="inline-flex items-center gap-2 bg-white px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-black transition-opacity hover:opacity-85 disabled:opacity-60"
                  >
                    <LocateFixed size={12} strokeWidth={1.5} />
                    {locating ? t.dir.geoLocating : "Refresh GPS"}
                  </button>
                  {origin && (
                    <button
                      type="button"
                      onClick={clearDistanceFilter}
                      className="border border-white/30 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/75 transition-colors hover:border-white hover:text-white"
                    >
                      Show all distances
                    </button>
                  )}
                </div>
              </div>

              <StateScroller
                items={[
                  ...(origin
                    ? [{ value: "__NEARBY__", label: `Near Me (${radius} km)`, count: results.length, active: nearbyMode }]
                    : []),
                  { value: "All", label: t.dir.all, count: stateCountsForCourt.All ?? 0, active: !nearbyMode && state === "All" },
                  ...STATE_NAMES.map((st) => {
                    const count = stateCountsForCourt[st] ?? 0;
                    return {
                      value: st,
                      label: t.states[st] ?? st,
                      count,
                      active: !nearbyMode && state === st,
                      isGps: gpsState === st,
                      soon: count === 0,
                    };
                  }),
                ]}
                onSelect={(val) => {
                  if (val === "__NEARBY__") {
                    setNearbyMode(true);
                    setState("All");
                    setDistrict("All");
                    setSort("distance");
                  } else {
                    switchState(val as StateName | "All");
                  }
                }}
              />

              {geoMsg && (
                <p
                  className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ash"
                  role="status"
                >
                  {geoMsg}
                </p>
              )}

              {activeStateCfg && (
                <div className="mt-5 grid gap-4 rounded-xl border border-white/15 bg-white/[0.03] p-4 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                      High Court &amp; Benches
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {activeStateCfg.courtsInfo.highCourtName}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ash">
                      Principal Seat: {activeStateCfg.courtsInfo.principalSeat}
                      {activeStateCfg.courtsInfo.benches.length > 0
                        ? ` • ${activeStateCfg.courtsInfo.benches.join(" • ")}`
                        : ""}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                      District Courts
                    </p>
                    <p className="mt-1 text-sm text-ash">
                      {activeStateCfg.courtsInfo.districtCourts}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div>
              {!nearbyMode && state !== "All" ? (
                <RegionSelector
                  state={state}
                  selected={origin?.key ?? null}
                  onSelect={pickPlace}
                />
              ) : (
                <div className="flex h-full flex-col justify-center rounded-xl border border-hairline p-4">
                  <p className="label-mono text-white/70">
                    {nearbyMode ? "LIVE RADAR ACTIVE" : "ALL-INDIA VIEW ACTIVE"}
                  </p>
                  <p className="mt-2 text-sm text-ash">
                    {nearbyMode
                      ? `Showing advocates within ${radius} km of your current GPS location across all covered states.`
                      : `Showing advocates across all ${STATE_CONFIGS.length} states. Pick a state above to choose a district or city hub.`}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <div className="mb-3 flex items-baseline justify-between">
                  <label htmlFor="lawyers-radius" className="label-mono">
                    {t.dir.searchRadius}
                  </label>
                  <span className="font-mono text-sm text-white">{radius} km</span>
                </div>
                <input
                  id="lawyers-radius"
                  type="range"
                  min={SITE.minRadiusKm}
                  max={SITE.maxRadiusKm}
                  step={5}
                  value={radius}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    setRadius(next);
                    window.dispatchEvent(new CustomEvent("chsr:radius", { detail: next }));
                  }}
                  className="w-full accent-white"
                />
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
                  {origin ? `${t.dir.fromPrefix} ${origin.label}` : t.dir.radiusHint}
                </p>
              </div>

              <div className="relative">
                <Search
                  size={14}
                  strokeWidth={1.5}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ash"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.dir.searchPlaceholder}
                  aria-label={t.dir.searchPlaceholder}
                  className="glass w-full py-3 pl-11 pr-10 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/60"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ash hover:text-white"
                  >
                    <X size={14} strokeWidth={1.5} />
                  </button>
                )}
              </div>
            </div>

            <div className="grid gap-6 border-t border-hairline pt-6 lg:col-span-2 lg:grid-cols-3">
              <div>
                <p className="label-mono mb-3">{t.dir.courtLevel}</p>
                <div className="flex flex-wrap gap-2">
                  {COURT_FILTERS.map((c) => (
                    <Pill key={c} active={court === c} onClick={() => setCourt(c)}>
                      {t.courts[c]}
                    </Pill>
                  ))}
                </div>
              </div>

              <div>
                <p className="label-mono mb-3">{t.dir.minPractice}</p>
                <div className="flex flex-wrap gap-2">
                  {EXPERIENCE_VALUES.map((val) => (
                    <Pill key={val} active={minYears === val} onClick={() => setMinYears(val)}>
                      {val === 0 ? t.dir.all : `${val}${t.dir.yrsSuffix}`}
                    </Pill>
                  ))}
                </div>
              </div>

              {districts.length > 0 && !nearbyMode && (
                <div>
                  <p className="label-mono mb-3">{t.dir.districtBench}</p>
                  <div className="flex flex-wrap gap-2">
                    {["All", ...districts].map((d) => (
                      <Pill key={d} active={district === d} onClick={() => setDistrict(d)}>
                        {d === "All" ? t.dir.all : d === state ? t.dir.districtSoon : d}
                      </Pill>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Summary line */}
      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ash">
        {results.length} {results.length === 1 ? t.dir.foundOne : t.dir.foundMany} •{" "}
        {t.courts[court]} • {activeRegionLabel}
        {applyRadiusFilter ? ` • ${radius} km ${t.dir.withinKm}` : ""}
      </p>

      {stateNote && (
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
          {stateNote}
        </p>
      )}

      {applyRadiusFilter && unplaced > 0 && !nearbyMode && (
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
          {unplaced} {unplaced === 1 ? t.dir.unplacedOne : t.dir.unplacedMany}
        </p>
      )}

      {/* Lawyer Cards */}
      {results.length > 0 ? (
        <div id="nearby-lawyers" className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {results.slice(0, shown).map((l, idx) => (
            <ScrollReveal
              key={`${court}-${l.id}`}
              variant="card"
              distance={20 + (idx % 3) * 6}
              delay={(idx % 3) * 0.03}
            >
              <AdvocateCard lawyer={l} />
            </ScrollReveal>
          ))}
        </div>
      ) : (
        <div className="glass mt-6 rounded-2xl p-10 text-center">
          <p className="display text-2xl">
            {!nearbyMode && state !== "All" && (stateCountsForCourt[state] ?? 0) === 0
              ? `${t.states[state] ?? state} — Will be available soon`
              : t.dir.noMatchTitle}
          </p>
          <p className="mt-3 text-sm text-ash">
            {!nearbyMode && state !== "All" && (stateCountsForCourt[state] ?? 0) === 0
              ? `Verified advocates for ${t.states[state] ?? state} are currently being onboarded and will appear here automatically as soon as they are added.`
              : t.dir.noMatchBody}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={clearAll}
              className="bg-white px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-black transition-opacity hover:opacity-85"
            >
              {t.dir.clearFilters}
            </button>
            {(nearbyMode || state !== "All") && (
              <button
                type="button"
                onClick={() => switchState("All")}
                className="border border-white/50 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black"
              >
                Show all states ({stateCountsForCourt.All ?? 0})
              </button>
            )}
            {state !== "All" &&
              statesWithMatches
                .filter((s) => s !== state)
                .map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => switchState(s)}
                    className="border border-white/30 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/80 transition-colors hover:border-white hover:text-white"
                  >
                    {t.states[s] ?? s} ({stateCountsForCourt[s]})
                  </button>
                ))}
          </div>
        </div>
      )}

      {results.length > shown && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShown((s) => s + PAGE_SIZE)}
            className="border border-white/60 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-black"
          >
            {t.dir.showMore} ({results.length - shown} {t.dir.remaining})
          </button>
        </div>
      )}

      <p className="mt-12 max-w-2xl text-xs leading-relaxed text-white/45">
        {t.dir.disclaimerPrefix}
        {SITE.name}
        {t.dir.disclaimerSuffix}
      </p>
    </div>
  );
}
