"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { LocateFixed, Search, X } from "lucide-react";
import { ADVOCATES } from "@/data/advocates";
import { DISTRICT_LABEL, UP_DISTRICTS } from "@/data/up-districts";
import { MH_CITIES } from "@/data/mh-cities";
import { WB_CITIES } from "@/data/wb-cities";
import { BR_CITIES } from "@/data/br-cities";
import { RJ_CITIES } from "@/data/rj-cities";
import { AP_CITIES } from "@/data/ap-cities";
import { KA_CITIES } from "@/data/ka-cities";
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
import { useLanguage } from "@/components/LanguageProvider";
import { ScrollReveal } from "@/components/ScrollReveal";

const STATES: StateName[] = [
  "Uttar Pradesh",
  "Maharashtra",
  "West Bengal",
  "Bihar",
  "Rajasthan",
  "Andhra Pradesh",
  "Karnataka",
];
const COUNTS: Record<StateName, number> = {
  "Uttar Pradesh": ADVOCATES.filter((l) => l.state === "Uttar Pradesh").length,
  Maharashtra: ADVOCATES.filter((l) => l.state === "Maharashtra").length,
  "West Bengal": ADVOCATES.filter((l) => l.state === "West Bengal").length,
  Bihar: ADVOCATES.filter((l) => l.state === "Bihar").length,
  Rajasthan: ADVOCATES.filter((l) => l.state === "Rajasthan").length,
  "Andhra Pradesh": ADVOCATES.filter((l) => l.state === "Andhra Pradesh").length,
  Karnataka: ADVOCATES.filter((l) => l.state === "Karnataka").length,
};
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
  const { t } = useLanguage();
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
      setGeoMsg(t.dir.geoUnsupported);
      return;
    }
    setGeoMsg(t.dir.geoLocating);
    window.dispatchEvent(new Event("chsr:locating"));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        const st = stateOf(coords);
        window.dispatchEvent(
          new CustomEvent("chsr:origin", {
            detail: { coords, label: "Your live location", source: "gps", state: st },
          }),
        );
        if (!st) {
          setGeoMsg(t.dir.geoOutside);
          return;
        }
        setState(st);
        window.dispatchEvent(new CustomEvent<StateName>("chsr:state", { detail: st }));
        setDistrict("All");
        setOrigin({ key: "live", label: t.dir.geoActive, coords });
        setSort("distance");
        setGeoMsg(`${t.dir.geoActive} • ${t.states[st]}`);
      },
      (err) => {
        const msg = err.code === 1 ? t.dir.geoDenied : t.dir.geoFailed;
        setGeoMsg(msg);
        window.dispatchEvent(new CustomEvent("chsr:locate-error", { detail: msg }));
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    );
  }, [t]);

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

  useEffect(() => {
    const onOrigin = (e: Event) => {
      const detail = (e as CustomEvent<{ coords: Coordinates; label: string; source: "gps" | "place"; state: StateName | null } | null>).detail;
      if (!detail || detail.source !== "gps") return;
      if (detail.state && STATES.includes(detail.state)) {
        setState(detail.state);
        setDistrict("All");
        setOrigin({ key: "live", label: t.dir.geoActive, coords: detail.coords });
        setSort("distance");
        setGeoMsg(`${t.dir.geoActive} • ${t.states[detail.state]}`);
      }
    };
    window.addEventListener("chsr:origin", onOrigin);
    return () => window.removeEventListener("chsr:origin", onOrigin);
  }, [t]);

  const pickPlace = (name: string) => {
    const coords =
      state === "Uttar Pradesh"
        ? UP_DISTRICTS[name]
        : state === "Maharashtra"
          ? MH_CITIES[name]
          : state === "West Bengal"
            ? WB_CITIES[name]
            : state === "Bihar"
              ? BR_CITIES[name]
              : state === "Rajasthan"
                ? RJ_CITIES[name]
                : state === "Andhra Pradesh"
                  ? AP_CITIES[name]
                  : KA_CITIES[name];
    if (!coords) return;
    const label = state === "Uttar Pradesh" ? (DISTRICT_LABEL[name] ?? name) : name;
    setOrigin({ key: name, label, coords });
    setSort("distance");
    setGeoMsg("");
    window.dispatchEvent(
      new CustomEvent("chsr:origin", {
        detail: { coords, label, source: "place", state },
      }),
    );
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
        <ScrollReveal distance={18}>
          <p className="label-mono mb-4">{t.dir.kicker}</p>
        </ScrollReveal>
        <ScrollReveal distance={30}>
          <h2 className="display text-4xl leading-tight sm:text-5xl">{t.dir.heading}</h2>
        </ScrollReveal>
        <ScrollReveal distance={20}>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ash">
            {t.dir.disclaimerPrefix}
            {SITE.name}
            {t.dir.disclaimerSuffix}
          </p>
        </ScrollReveal>

        <ScrollReveal variant="panel" distance={26} className="mt-10">
          <div className="glass grid gap-8 rounded-2xl p-6 lg:grid-cols-2">
            <div className="flex flex-wrap items-center gap-2 lg:col-span-2">
              <span className="label-mono mr-2">{t.dir.stateLabel}</span>
              {STATES.map((s) => (
                <Pill key={s} active={state === s} onClick={() => switchState(s)}>
                  {t.states[s]} ({COUNTS[s]})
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
                  {t.dir.enableRadar}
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
                    {t.dir.searchRadius}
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
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="panel" distance={18} className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ash">
              {results.length} {results.length === 1 ? t.dir.foundOne : t.dir.foundMany}
              {origin ? ` • ${radius} km ${t.dir.withinKm}` : ""}
            </p>
            <div className="flex items-center gap-2">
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
        </ScrollReveal>

        {state === "Maharashtra" && (
          <ScrollReveal distance={14}>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
              {t.dir.mhNote}
            </p>
          </ScrollReveal>
        )}

        {state === "West Bengal" && (
          <ScrollReveal distance={14}>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
              {t.dir.wbNote}
            </p>
          </ScrollReveal>
        )}

        {state === "Bihar" && (
          <ScrollReveal distance={14}>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
              {t.dir.brNote}
            </p>
          </ScrollReveal>
        )}

        {state === "Rajasthan" && (
          <ScrollReveal distance={14}>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
              {t.dir.rjNote}
            </p>
          </ScrollReveal>
        )}

        {state === "Andhra Pradesh" && (
          <ScrollReveal distance={14}>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
              {t.dir.apNote}
            </p>
          </ScrollReveal>
        )}

        {state === "Karnataka" && (
          <ScrollReveal distance={14}>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
              {t.dir.kaNote}
            </p>
          </ScrollReveal>
        )}

        {origin && unplaced > 0 && (
          <ScrollReveal distance={14}>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
              {unplaced} {unplaced === 1 ? t.dir.unplacedOne : t.dir.unplacedMany}
            </p>
          </ScrollReveal>
        )}

        {results.length > 0 ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {results.slice(0, shown).map((l, idx) => (
              <ScrollReveal
                key={l.id}
                variant="card"
                distance={24 + (idx % 3) * 8}
                delay={(idx % 3) * 0.04}
              >
                <AdvocateCard lawyer={l} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <ScrollReveal variant="panel" distance={22} className="mt-6">
            <div className="glass rounded-2xl p-10 text-center">
              <p className="display text-2xl">{t.dir.noMatchTitle}</p>
              <p className="mt-3 text-sm text-ash">{t.dir.noMatchBody}</p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-6 border border-white/60 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black"
              >
                {t.dir.clearFilters}
              </button>
            </div>
          </ScrollReveal>
        )}

        {results.length > shown && (
          <ScrollReveal variant="panel" distance={18} className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShown((s) => s + PAGE_SIZE)}
              className="border border-white/60 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-black"
            >
              {t.dir.showMore} ({results.length - shown} {t.dir.remaining})
            </button>
          </ScrollReveal>
        )}

        {(court === "District Court" || court === "Supreme Court") && (
          <ScrollReveal distance={14}>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.12em] text-white/50">
              {t.dir.moreCourtSoonPrefix}
              {t.courts[court]}
              {t.dir.moreCourtSoonSuffix}
            </p>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
