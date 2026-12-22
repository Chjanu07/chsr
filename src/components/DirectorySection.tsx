"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { LocateFixed, Search, X } from "lucide-react";
import { ADVOCATES } from "@/data/advocates";
import { DISTRICT_LABEL, UP_DISTRICTS } from "@/data/up-districts";
import { MH_CITIES } from "@/data/mh-cities";
import { WB_CITIES } from "@/data/wb-cities";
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

const STATES: StateName[] = ["Uttar Pradesh", "Maharashtra", "West Bengal"];
const COUNTS: Record<StateName, number> = {
  "Uttar Pradesh": ADVOCATES.filter((l) => l.state === "Uttar Pradesh").length,
  Maharashtra: ADVOCATES.filter((l) => l.state === "Maharashtra").length,
  "West Bengal": ADVOCATES.filter((l) => l.state === "West Bengal").length,
};
const COURT_FILTERS: CourtFilter[] = ["All", "District Court", "High Court", "Supreme Court"];
const EXPERIENCE = [
  { label: "All", value: 0 },
  { label: "5+ Yrs", value: 5 },
  { label: "15+ Yrs", value: 15 },
  { label: "30+ Yrs", value: 30 },
];
const PAGE_SIZE = 12;

interface Origin {
  key: string; // place name or "live"
  label: string;
  coords: Coordinates;
}

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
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
          : "border-white/25 text-white/70 hover:border-white hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

export function DirectorySection() {
  const [state, setState] = useState<StateName>("Uttar Pradesh");
  const [origin, setOrigin] = useState<Origin | null>(null);
  const [geoMsg, setGeoMsg] = useState("");
  const [radius, setRadius] = useState<number>(SITE.defaultRadiusKm);
  const [court, setCourt] = useState<CourtFilter>("All");
  const [minYears, setMinYears] = useState(0);
  const [district, setDistrict] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"distance" | "experience">("experience");
  const [shown, setShown] = useState(PAGE_SIZE);

  const switchState = useCallback(
    (s: StateName, broadcast = true) => {
      if (s === state) return;
      setState(s);
      setOrigin(null);
      setDistrict("All");
      setGeoMsg("");
      setSort("experience");
      if (broadcast) {
        window.dispatchEvent(new CustomEvent<StateName>("chsr:state", { detail: s }));
      }
    },
    [state],
  );

  const locate = useCallback(() => {
    if (!navigator.geolocation) {
      setGeoMsg("Location is not supported in this browser. Choose a place below.");
      return;
    }
    setGeoMsg("Locating…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        const st = stateOf(coords);
        if (!st) {
          setGeoMsg(
            "You appear to be outside Uttar Pradesh, Maharashtra, and West Bengal. Search covers these three states for now. Choose a place below.",
          );
          return;
        }
        setState(st);
        setDistrict("All");
        setOrigin({ key: "live", label: "Your live location", coords });
        setSort("distance");
        setGeoMsg(`Live location active • ${st}`);
      },
      (err) =>
        setGeoMsg(
          err.code === 1
            ? "Location permission was denied. Choose a place below."
            : "Could not read your location. Choose a place below.",
        ),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    );
  }, []);

  // The hero button fires this event
  useEffect(() => {
    window.addEventListener("chsr:locate", locate);
    return () => window.removeEventListener("chsr:locate", locate);
  }, [locate]);

  useEffect(() => {
    const onState = (e: Event) => {
      const next = (e as CustomEvent<StateName>).detail;
      if (next && STATES.includes(next)) switchState(next, false);
    };
    window.addEventListener("chsr:state", onState);
    return () => window.removeEventListener("chsr:state", onState);
  }, [switchState]);

  const pickPlace = (name: string) => {
    const coords =
      state === "Uttar Pradesh"
        ? UP_DISTRICTS[name]
        : state === "Maharashtra"
          ? MH_CITIES[name]
          : WB_CITIES[name];
    if (!coords) return;
    setOrigin({
      key: name,
      label: state === "Uttar Pradesh" ? (DISTRICT_LABEL[name] ?? name) : name,
      coords,
    });
    setSort("distance");
    setGeoMsg("");
  };

  const districts = useMemo(() => {
    const set = Array.from(
      new Set(ADVOCATES.filter((l) => l.state === state).map((l) => l.locationDistrict)),
    );
    const named = set.filter((d) => d !== state).sort();
    return set.includes(state) ? [...named, state] : named;
  }, [state]);

  const { results, unplaced } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const qCompact = q.replace(/\s/g, "");
    let skipped = 0;

    const base = ADVOCATES.filter((l) => l.state === state);
    let list: LawyerWithDistance[] = origin
      ? withDistance(base, origin.coords)
      : base.map((l) => ({ ...l, distanceKm: null }));

    list = list.filter((l) => {
      if (court !== "All" && !tiersOf(l).includes(court)) return false;
      if (minYears > 0 && practiceYears(l) < minYears) return false;
      if (district !== "All" && l.locationDistrict !== district) return false;
      if (q) {
        const nameHit = l.lawyerName.toLowerCase().includes(q);
        const enrolHit =
          qCompact.length > 0 &&
          (l.enrolmentNumber ?? "").toLowerCase().replace(/\s/g, "").includes(qCompact);
        if (!nameHit && !enrolHit) return false;
      }
      if (origin) {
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
  }, [state, origin, radius, court, minYears, district, query, sort]);

  useEffect(() => {
    setShown(PAGE_SIZE);
  }, [state, origin, radius, court, minYears, district, query, sort]);

  const clearAll = () => {
    setCourt("All");
    setMinYears(0);
    setDistrict("All");
    setQuery("");
  };

  return (
    <section id="directory" className="relative scroll-mt-24 border-t border-hairline">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <p className="label-mono mb-4">ADVOCATE DIRECTORY • UP, MAHARASHTRA &amp; WEST BENGAL</p>
        <h2 className="display text-4xl leading-tight sm:text-5xl">Find advocates near you</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ash">
          Listings are compiled from public High Court rolls and bar council lists. Inclusion is
          not an endorsement, and listed advocates are not affiliated with {SITE.name}. Verify an
          advocate&apos;s current status before engaging.
        </p>

        {/* Controls */}
        <div className="glass mt-10 grid gap-8 rounded-2xl p-6 lg:grid-cols-2">
          <div className="flex flex-wrap items-center gap-2 lg:col-span-2">
            <span className="label-mono mr-2">State</span>
            {STATES.map((s) => (
              <Pill key={s} active={state === s} onClick={() => switchState(s)}>
                {s} ({COUNTS[s]})
              </Pill>
            ))}
          </div>

          <div className="space-y-6">
            <div>
              <button
                type="button"
                onClick={locate}
                className="inline-flex items-center gap-2 bg-white px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-85"
              >
                <LocateFixed size={14} strokeWidth={1.5} />
                Enable live location radar
              </button>
              {geoMsg && (
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ash" role="status">
                  {geoMsg}
                </p>
              )}
            </div>
            <RegionSelector state={state} selected={origin?.key ?? null} onSelect={pickPlace} />
          </div>

          <div className="space-y-6">
            <div>
              <div className="mb-3 flex items-baseline justify-between">
                <label htmlFor="radius" className="label-mono">
                  Search radius
                </label>
                <span className="font-mono text-sm text-white">{radius} km</span>
              </div>
              <input
                id="radius"
                type="range"
                min={SITE.minRadiusKm}
                max={SITE.maxRadiusKm}
                step={5}
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-full accent-white"
              />
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
                {origin ? `From: ${origin.label}` : "Choose a location to apply the radius filter"}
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
                placeholder="Search by name or enrolment number"
                aria-label="Search advocates by name or enrolment number"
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

          {/* Filter pills */}
          <div className="grid gap-6 border-t border-hairline pt-6 lg:col-span-2 lg:grid-cols-3">
            <div>
              <p className="label-mono mb-3">Court level</p>
              <div className="flex flex-wrap gap-2">
                {COURT_FILTERS.map((c) => (
                  <Pill key={c} active={court === c} onClick={() => setCourt(c)}>
                    {c}
                  </Pill>
                ))}
              </div>
            </div>
            <div>
              <p className="label-mono mb-3">Minimum practice</p>
              <div className="flex flex-wrap gap-2">
                {EXPERIENCE.map((x) => (
                  <Pill key={x.label} active={minYears === x.value} onClick={() => setMinYears(x.value)}>
                    {x.label}
                  </Pill>
                ))}
              </div>
            </div>
            <div>
              <p className="label-mono mb-3">District / bench</p>
              <div className="flex flex-wrap gap-2">
                {["All", ...districts].map((d) => (
                  <Pill key={d} active={district === d} onClick={() => setDistrict(d)}>
                    {d === state ? "District soon" : d}
                  </Pill>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Result bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ash">
            {results.length} advocate{results.length === 1 ? "" : "s"} found
            {origin ? ` within ${radius} km` : ""}
          </p>
          <div className="flex items-center gap-2">
            <span className="label-mono">Sort</span>
            <Pill active={sort === "experience"} onClick={() => setSort("experience")}>
              Experience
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
              Distance
            </button>
          </div>
        </div>

        {state === "Maharashtra" && (
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
            Bombay High Court public rolls redact enrolment years (MAH/XXXX/XXXX), and Senior
            Advocate / Bar Council notifications do not publish enrolment numbers.
          </p>
        )}

        {state === "West Bengal" && (
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
            Includes Calcutta High Court Senior Advocates (Nov 2024), CHC panel members, and
            Supreme Court practitioners. Enrolment numbers are shown where publicly listed.
          </p>
        )}

        {origin && unplaced > 0 && (
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
            {unplaced} advocate{unplaced === 1 ? "" : "s"} not shown: exact location available soon.
          </p>
        )}

        {/* Results */}
        {results.length > 0 ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {results.slice(0, shown).map((l) => (
              <AdvocateCard key={l.id} lawyer={l} />
            ))}
          </div>
        ) : (
          <div className="glass mt-6 rounded-2xl p-10 text-center">
            <p className="display text-2xl">No advocates match these filters yet</p>
            <p className="mt-3 text-sm text-ash">
              More advocates are available soon. Try a wider radius or clear the filters.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-6 border border-white/60 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black"
            >
              Clear filters
            </button>
          </div>
        )}

        {results.length > shown && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShown((s) => s + PAGE_SIZE)}
              className="border border-white/60 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-black"
            >
              Show more ({results.length - shown} remaining)
            </button>
          </div>
        )}

        {(court === "District Court" || court === "Supreme Court") && (
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
            More {court} advocates: available soon.
          </p>
        )}
      </div>
    </section>
  );
}
