"use client";

import { useEffect, useMemo, useState } from "react";
import { Building2, Landmark, LocateFixed, MapPin, Scale } from "lucide-react";
import { ADVOCATES } from "@/data/advocates";
import { STATE_MAP, STATE_NAMES } from "@/data/states";
import { practiceYears, tiersOf, withDistance } from "@/lib/geo";
import type {
  Coordinates,
  CourtTier,
  LawyerWithDistance,
  StateName,
} from "@/types/lawyer";
import { AdvocateCard } from "@/components/AdvocateCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/components/LanguageProvider";

const COURT_TIERS: {
  tier: CourtTier;
  icon: typeof Building2;
  bodyKey: "districtBody" | "highBody" | "supremeBody";
}[] = [
  { tier: "District Court", icon: Building2, bodyKey: "districtBody" },
  { tier: "High Court", icon: Landmark, bodyKey: "highBody" },
  { tier: "Supreme Court", icon: Scale, bodyKey: "supremeBody" },
];

const PAGE_SIZE = 6;

export function CourtsSection() {
  const { t } = useLanguage();
  const [selectedCourt, setSelectedCourt] = useState<CourtTier>("High Court");
  const [selectedState, setSelectedState] = useState<StateName | "All">(STATE_NAMES[0]);
  const [bench, setBench] = useState("All");
  const [gpsState, setGpsState] = useState<StateName | null>(null);
  const [gpsCoords, setGpsCoords] = useState<Coordinates | null>(null);
  const [locating, setLocating] = useState(false);
  const [shown, setShown] = useState(PAGE_SIZE);

  useEffect(() => {
    const onState = (e: Event) => {
      const next = (e as CustomEvent<StateName>).detail;
      if (next && STATE_MAP[next]) setSelectedState(next);
    };
    const onOrigin = (e: Event) => {
      const detail = (
        e as CustomEvent<{
          coords: Coordinates;
          label: string;
          source: "gps" | "place";
          state: StateName | null;
        } | null>
      ).detail;
      setLocating(false);
      if (!detail) return;
      if (detail.source === "gps") {
        setGpsCoords(detail.coords);
        if (detail.state && STATE_MAP[detail.state]) {
          setGpsState(detail.state);
          setSelectedState(detail.state);
        }
      }
    };
    const onLocating = () => setLocating(true);
    const onError = () => setLocating(false);
    const onCourt = (e: Event) => {
      const next = (e as CustomEvent<CourtTier>).detail;
      if (next === "District Court" || next === "High Court" || next === "Supreme Court") {
        setSelectedCourt(next);
      }
    };

    window.addEventListener("chsr:state", onState);
    window.addEventListener("chsr:origin", onOrigin);
    window.addEventListener("chsr:locating", onLocating);
    window.addEventListener("chsr:locate-error", onError);
    window.addEventListener("chsr:court", onCourt);
    return () => {
      window.removeEventListener("chsr:state", onState);
      window.removeEventListener("chsr:origin", onOrigin);
      window.removeEventListener("chsr:locating", onLocating);
      window.removeEventListener("chsr:locate-error", onError);
      window.removeEventListener("chsr:court", onCourt);
    };
  }, []);

  useEffect(() => {
    setBench("All");
    setShown(PAGE_SIZE);
  }, [selectedCourt, selectedState]);

  useEffect(() => {
    setShown(PAGE_SIZE);
  }, [bench]);

  const globalTierCounts = useMemo(() => {
    const out: Record<CourtTier, number> = {
      "District Court": 0,
      "High Court": 0,
      "Supreme Court": 0,
    };
    for (const l of ADVOCATES) {
      for (const tier of tiersOf(l)) out[tier] += 1;
    }
    return out;
  }, []);

  const regionTierCounts = useMemo(() => {
    const out: Record<CourtTier, number> = {
      "District Court": 0,
      "High Court": 0,
      "Supreme Court": 0,
    };
    for (const l of ADVOCATES) {
      if (selectedState !== "All" && l.state !== selectedState) continue;
      for (const tier of tiersOf(l)) out[tier] += 1;
    }
    return out;
  }, [selectedState]);

  const stateCountsForCourt = useMemo(() => {
    const map: Record<string, number> = {};
    for (const s of STATE_NAMES) map[s] = 0;
    for (const l of ADVOCATES) {
      if (!tiersOf(l).includes(selectedCourt)) continue;
      map[l.state] = (map[l.state] ?? 0) + 1;
    }
    return map;
  }, [selectedCourt]);

  const statesWithMatches = useMemo(
    () => STATE_NAMES.filter((s) => (stateCountsForCourt[s] ?? 0) > 0),
    [stateCountsForCourt],
  );

  const courtMatchesInState = useMemo(
    () =>
      ADVOCATES.filter(
        (l) =>
          tiersOf(l).includes(selectedCourt) &&
          (selectedState === "All" || l.state === selectedState),
      ),
    [selectedCourt, selectedState],
  );

  const benches = useMemo(() => {
    if (selectedState === "All") return [];
    const set = Array.from(new Set(courtMatchesInState.map((l) => l.locationDistrict)));
    const named = set.filter((d) => d !== selectedState).sort();
    return set.includes(selectedState) ? [...named, selectedState] : named;
  }, [courtMatchesInState, selectedState]);

  const results: LawyerWithDistance[] = useMemo(() => {
    const filtered =
      bench === "All"
        ? courtMatchesInState
        : courtMatchesInState.filter((l) => l.locationDistrict === bench);

    const list: LawyerWithDistance[] = gpsCoords
      ? withDistance(filtered, gpsCoords)
      : filtered.map((l) => ({ ...l, distanceKm: null }));

    return [...list].sort((a, b) => {
      if (gpsCoords) {
        const da = a.distanceKm ?? Infinity;
        const db = b.distanceKm ?? Infinity;
        if (da !== db) return da - db;
      }
      return practiceYears(b) - practiceYears(a);
    });
  }, [courtMatchesInState, bench, gpsCoords]);

  const requestRegion = () => {
    window.dispatchEvent(new Event("chsr:locate"));
  };

  const activeRegionLabel =
    selectedState === "All" ? t.dir.all : (t.states[selectedState] ?? selectedState);

  return (
    <section id="courts" className="relative scroll-mt-24 border-t border-hairline">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <ScrollReveal distance={18}>
          <p className="label-mono mb-4">{t.nav.courts} • {t.dir.courtLevel}</p>
        </ScrollReveal>
        <ScrollReveal distance={30}>
          <h2 className="display text-4xl leading-tight sm:text-5xl">
            Browse advocates by court
          </h2>
        </ScrollReveal>
        <ScrollReveal distance={20}>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ash">
            Choose a court level to see advocates practising in your region, or switch to any
            available state on the platform.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {COURT_TIERS.map((item, idx) => {
            const Icon = item.icon;
            const active = selectedCourt === item.tier;
            const regionalCount = regionTierCounts[item.tier];
            const totalCount = globalTierCounts[item.tier];

            return (
              <ScrollReveal
                key={item.tier}
                variant="card"
                distance={20 + idx * 6}
                delay={idx * 0.04}
              >
                <button
                  type="button"
                  onClick={() => setSelectedCourt(item.tier)}
                  aria-pressed={active}
                  className={`flex h-full w-full flex-col rounded-2xl border p-6 text-left transition-all ${
                    active
                      ? "border-white bg-white text-black shadow-2xl"
                      : "glass-card border-white/15 text-white hover:border-white/50"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] ${
                        active ? "text-black/75" : "text-white/70"
                      }`}
                    >
                      <Icon size={15} strokeWidth={1.5} />
                      {t.courts[item.tier]}
                    </span>
                    <span
                      className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                        active
                          ? "border-black/25 text-black"
                          : "border-white/20 text-white/60"
                      }`}
                    >
                      {totalCount} total
                    </span>
                  </div>

                  <p className="display mt-5 text-5xl">{regionalCount}</p>
                  <p
                    className={`mt-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
                      active ? "text-black/65" : "text-ash"
                    }`}
                  >
                    in {activeRegionLabel}
                  </p>
                  <p
                    className={`mt-4 text-xs leading-relaxed ${
                      active ? "text-black/75" : "text-ash"
                    }`}
                  >
                    {t.tiers[item.bodyKey]}
                  </p>
                </button>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal variant="panel" distance={22} className="mt-8">
          <div className="glass rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <MapPin size={13} strokeWidth={1.5} className="text-white/70" />
                <span className="label-mono">
                  {gpsState
                    ? `Your region: ${t.states[gpsState] ?? gpsState}`
                    : `${t.dir.stateLabel} / Region`}
                </span>
              </div>

              <button
                type="button"
                onClick={requestRegion}
                disabled={locating}
                className="inline-flex items-center gap-2 border border-white/35 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white hover:text-black disabled:opacity-50"
              >
                <LocateFixed size={12} strokeWidth={1.5} />
                {locating ? t.dir.geoLocating : gpsState ? "Re-detect my region" : "Use my region (GPS)"}
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedState("All")}
                aria-pressed={selectedState === "All"}
                className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  selectedState === "All"
                    ? "border-white bg-white text-black"
                    : "border-white/25 text-white/75 hover:border-white hover:text-white"
                }`}
              >
                {t.dir.all} ({globalTierCounts[selectedCourt]})
              </button>

              {STATE_NAMES.map((s) => {
                const count = stateCountsForCourt[s] ?? 0;
                const active = selectedState === s;
                const isUserState = gpsState === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedState(s)}
                    aria-pressed={active}
                    className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? "border-white bg-white text-black"
                        : count > 0
                          ? "border-white/25 text-white/75 hover:border-white hover:text-white"
                          : "border-white/15 text-white/35 hover:border-white/40 hover:text-white/65"
                    }`}
                  >
                    {t.states[s] ?? s} ({count})
                    {isUserState ? " •" : ""}
                  </button>
                );
              })}
            </div>

            {benches.length > 1 && (
              <div className="mt-5 border-t border-hairline pt-4">
                <p className="label-mono mb-3">{t.dir.districtBench}</p>
                <div className="flex flex-wrap gap-2">
                  {["All", ...benches].map((b) => {
                    const active = bench === b;
                    return (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBench(b)}
                        aria-pressed={active}
                        className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                          active
                            ? "border-white bg-white text-black"
                            : "border-white/25 text-white/70 hover:border-white hover:text-white"
                        }`}
                      >
                        {b === "All"
                          ? t.dir.all
                          : b === selectedState
                            ? t.dir.districtSoon
                            : b}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal variant="panel" distance={16} className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ash">
              {results.length} {results.length === 1 ? t.dir.foundOne : t.dir.foundMany} •{" "}
              {t.courts[selectedCourt]} • {activeRegionLabel}
            </p>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
              {gpsCoords ? "Sorted by nearest distance" : "Sorted by experience"}
            </span>
          </div>
        </ScrollReveal>

        {results.length > 0 ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {results.slice(0, shown).map((l, idx) => (
              <ScrollReveal
                key={`${selectedCourt}-${l.id}`}
                variant="card"
                distance={24 + (idx % 3) * 8}
                delay={(idx % 3) * 0.04}
              >
                <AdvocateCard lawyer={l} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <ScrollReveal variant="panel" distance={20} className="mt-6">
            <div className="glass rounded-2xl p-10 text-center">
              <p className="display text-2xl">
                No {t.courts[selectedCourt]} advocates listed in {activeRegionLabel} yet
              </p>
              <p className="mt-3 text-sm text-ash">
                Switch to another available state below or browse all states for{" "}
                {t.courts[selectedCourt]}.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedState("All")}
                  className="bg-white px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-black transition-opacity hover:opacity-85"
                >
                  Show all states ({globalTierCounts[selectedCourt]})
                </button>
                {statesWithMatches.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedState(s)}
                    className="border border-white/45 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black"
                  >
                    {t.states[s] ?? s} ({stateCountsForCourt[s]})
                  </button>
                ))}
              </div>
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
      </div>
    </section>
  );
}
