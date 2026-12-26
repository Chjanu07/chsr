"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Soon } from "@/components/Soon";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useMemo } from "react";
import { tiersOf } from "@/lib/geo";
import { useLiveAdvocates } from "@/lib/advocateRegistry";
import { useLanguage } from "@/components/LanguageProvider";
import type { CourtTier } from "@/types/lawyer";

interface Counts {
  district: number;
  high: number;
  supreme: number;
}

export function TiersSection({ counts }: { counts: Counts }) {
  const { t } = useLanguage();
  const advocates = useLiveAdvocates();
  const liveCounts = useMemo(
    () => ({
      district: advocates.filter((l) => tiersOf(l).includes("District Court")).length,
      high: advocates.filter((l) => tiersOf(l).includes("High Court")).length,
      supreme: advocates.filter((l) => tiersOf(l).includes("Supreme Court")).length,
    }),
    [advocates],
  );

  const tiers: {
    tier: CourtTier;
    name: string;
    count: number;
    body: string;
    soon: boolean;
  }[] = [
    {
      tier: "District Court",
      name: t.courts["District Court"],
      count: liveCounts.district,
      body: t.tiers.districtBody,
      soon: true,
    },
    {
      tier: "High Court",
      name: t.courts["High Court"],
      count: liveCounts.high,
      body: t.tiers.highBody,
      soon: false,
    },
    {
      tier: "Supreme Court",
      name: t.courts["Supreme Court"],
      count: liveCounts.supreme,
      body: t.tiers.supremeBody,
      soon: true,
    },
  ];

  return (
    <section id="tiers" className="relative scroll-mt-24 border-t border-hairline">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <ScrollReveal distance={18}>
          <p className="label-mono mb-4">{t.tiers.kicker}</p>
        </ScrollReveal>
        <ScrollReveal distance={30}>
          <h2 className="display text-4xl leading-tight sm:text-5xl">{t.tiers.heading}</h2>
        </ScrollReveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tiers.map((tier, idx) => (
            <ScrollReveal
              key={tier.tier}
              variant="card"
              distance={24 + idx * 8}
              delay={idx * 0.05}
            >
              <Link
                href={`/lawyers?court=${encodeURIComponent(tier.tier)}`}
                className="glass-card group flex h-full flex-col rounded-2xl p-8 transition-colors hover:border-white/50"
              >
                <p className="label-mono">{tier.name}</p>
                <p className="display mt-6 text-6xl">{tier.count}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
                  {t.tiers.listed}
                </p>
                <p className="mt-6 text-sm leading-relaxed text-ash">{tier.body}</p>
                {tier.soon && (
                  <p className="mt-4 text-sm">
                    {t.tiers.moreAdvocates} <Soon />
                  </p>
                )}
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-white/75 transition-colors group-hover:text-white">
                  Browse {tier.name}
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
    </section>
  );
}
