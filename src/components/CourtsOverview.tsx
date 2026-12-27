"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Landmark, LocateFixed, Scale } from "lucide-react";
import { useMemo } from "react";
import { useLiveAdvocates } from "@/lib/advocateRegistry";
import { STATE_CONFIGS } from "@/data/states";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/components/LanguageProvider";

export function CourtsOverview() {
  const { t } = useLanguage();
  const advocates = useLiveAdvocates();
  const stateCounts = useMemo(
    () =>
      Object.fromEntries(
        STATE_CONFIGS.map((s) => [s.name, advocates.filter((l) => l.state === s.name).length]),
      ),
    [advocates],
  );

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
          href="/lawyers?nearby=1"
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
          High Courts, Benches &amp; District Courts by State
        </h1>
      </ScrollReveal>
      <ScrollReveal distance={20}>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ash sm:text-base">
          Select any state below to open its advocates on the Lawyers page. Location access will be
          requested there to show verified lawyers near you.
        </p>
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
                  {(stateCounts[cfg.name] ?? 0) > 0 ? stateCounts[cfg.name] : "AVAILABLE SOON"}
                </span>
              </div>

              <div className="mt-5 flex items-start gap-2.5">
                <Landmark
                  size={14}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-white/70"
                />
                <h2 className="display text-lg leading-snug text-white">
                  {cfg.courtsInfo.highCourtName}
                </h2>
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
  );
}
