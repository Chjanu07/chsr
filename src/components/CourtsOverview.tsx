"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Building2, Landmark, LocateFixed, Scale } from "lucide-react";
import { ADVOCATES } from "@/data/advocates";
import { STATE_CONFIGS } from "@/data/states";
import { tiersOf } from "@/lib/geo";
import type { CourtTier } from "@/types/lawyer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/components/LanguageProvider";

const STATE_COUNTS: Record<string, number> = Object.fromEntries(
  STATE_CONFIGS.map((s) => [s.name, ADVOCATES.filter((l) => l.state === s.name).length]),
);

const TIER_ITEMS: {
  tier: CourtTier;
  icon: typeof Building2;
  bodyKey: "districtBody" | "highBody" | "supremeBody";
}[] = [
  { tier: "District Court", icon: Building2, bodyKey: "districtBody" },
  { tier: "High Court", icon: Landmark, bodyKey: "highBody" },
  { tier: "Supreme Court", icon: Scale, bodyKey: "supremeBody" },
];

export function CourtsOverview() {
  const { t } = useLanguage();

  const tierCounts: Record<CourtTier, number> = {
    "District Court": ADVOCATES.filter((l) => tiersOf(l).includes("District Court")).length,
    "High Court": ADVOCATES.filter((l) => tiersOf(l).includes("High Court")).length,
    "Supreme Court": ADVOCATES.filter((l) => tiersOf(l).includes("Supreme Court")).length,
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white"
        >
          <ArrowLeft size={13} strokeWidth={1.5} />
          Back to Home
        </Link>
        <Link
          href="/lawyers"
          className="inline-flex items-center gap-2 bg-white px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-85"
        >
          <LocateFixed size={12} strokeWidth={1.5} />
          Find Lawyers Near You →
        </Link>
      </div>

      <ScrollReveal distance={18}>
        <p className="label-mono mb-3">{t.nav.courts} • {STATE_CONFIGS.length} STATES COVERED</p>
      </ScrollReveal>
      <ScrollReveal distance={28}>
        <h1 className="display text-4xl leading-tight sm:text-6xl">
          Courts across India
        </h1>
      </ScrollReveal>
      <ScrollReveal distance={20}>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ash sm:text-base">
          Select a court level or state below to open the dedicated Lawyers page. Location access
          will be requested there to show advocates nearest to you.
        </p>
      </ScrollReveal>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {TIER_ITEMS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <ScrollReveal
              key={item.tier}
              variant="card"
              distance={22 + idx * 8}
              delay={idx * 0.05}
            >
              <Link
                href={`/lawyers?court=${encodeURIComponent(item.tier)}`}
                className="glass-card group flex h-full flex-col rounded-2xl p-8 transition-colors hover:border-white/50"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/75">
                  <Icon size={15} strokeWidth={1.5} />
                  {t.courts[item.tier]}
                </span>
                <p className="display mt-6 text-6xl">{tierCounts[item.tier]}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
                  {t.tiers.listed}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-ash">{t.tiers[item.bodyKey]}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-white/75 transition-colors group-hover:text-white">
                  View {t.courts[item.tier]} lawyers
                  <ArrowRight
                    size={12}
                    strokeWidth={1.5}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </ScrollReveal>
          );
        })}
      </div>

      <div className="mt-16 border-t border-hairline pt-14">
        <ScrollReveal distance={18}>
          <p className="label-mono mb-3">STATE JURISDICTIONS</p>
        </ScrollReveal>
        <ScrollReveal distance={26}>
          <h2 className="display text-3xl leading-tight sm:text-4xl">
            High Courts, Benches &amp; District Courts by State
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {STATE_CONFIGS.map((cfg, idx) => (
            <ScrollReveal
              key={cfg.name}
              variant="card"
              distance={22 + (idx % 4) * 6}
              delay={(idx % 4) * 0.04}
            >
              <Link
                href={`/lawyers?state=${encodeURIComponent(cfg.name)}`}
                className="glass-card group flex h-full flex-col rounded-2xl p-6 transition-colors hover:border-white/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white">
                    {t.states[cfg.name] ?? cfg.name}
                  </span>
                  <span className="border border-white/25 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/75">
                    {STATE_COUNTS[cfg.name] ?? 0}
                  </span>
                </div>

                <div className="mt-5 flex items-start gap-2.5">
                  <Landmark
                    size={14}
                    strokeWidth={1.5}
                    className="mt-0.5 shrink-0 text-white/70"
                  />
                  <h3 className="display text-lg leading-snug text-white">
                    {cfg.courtsInfo.highCourtName}
                  </h3>
                </div>

                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.13em] text-white/60">
                  Seat: {cfg.courtsInfo.principalSeat}
                  {cfg.courtsInfo.benches.length > 0
                    ? ` • ${cfg.courtsInfo.benches.join(" • ")}`
                    : ""}
                </p>

                <div className="mt-4 flex items-start gap-2 border-t border-hairline pt-4 text-xs leading-relaxed text-ash">
                  <Scale size={13} strokeWidth={1.5} className="mt-0.5 shrink-0 text-white/45" />
                  <span>{cfg.courtsInfo.districtCourts}</span>
                </div>

                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/75 transition-colors group-hover:text-white">
                  View {cfg.name} lawyers
                  <ArrowRight
                    size={12}
                    strokeWidth={1.5}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
