"use client";

import { Soon } from "@/components/Soon";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/components/LanguageProvider";

interface Counts {
  district: number;
  high: number;
  supreme: number;
}

export function TiersSection({ counts }: { counts: Counts }) {
  const { t } = useLanguage();

  const tiers = [
    {
      name: t.courts["District Court"],
      count: counts.district,
      body: t.tiers.districtBody,
      soon: true,
    },
    {
      name: t.courts["High Court"],
      count: counts.high,
      body: t.tiers.highBody,
      soon: false,
    },
    {
      name: t.courts["Supreme Court"],
      count: counts.supreme,
      body: t.tiers.supremeBody,
      soon: true,
    },
  ];

  return (
    <section id="tiers" className="relative scroll-mt-24 border-t border-hairline">
      <div id="courts" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20">
        <ScrollReveal distance={18}>
          <p className="label-mono mb-4">{t.tiers.kicker}</p>
        </ScrollReveal>
        <ScrollReveal distance={30}>
          <h2 className="display text-4xl leading-tight sm:text-5xl">{t.tiers.heading}</h2>
        </ScrollReveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tiers.map((tier, idx) => (
            <ScrollReveal
              key={tier.name}
              variant="card"
              distance={24 + idx * 8}
              delay={idx * 0.05}
            >
              <div className="glass-card flex h-full flex-col rounded-2xl p-8">
                <p className="label-mono">{tier.name}</p>
                <p className="display mt-6 text-6xl">{tier.count}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
                  {t.tiers.listed}
                </p>
                <p className="mt-6 text-sm leading-relaxed text-ash">{tier.body}</p>
                {tier.soon && (
                  <p className="mt-auto pt-4 text-sm">
                    {t.tiers.moreAdvocates} <Soon />
                  </p>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
