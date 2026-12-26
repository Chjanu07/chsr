"use client";

import Link from "next/link";
import { ArrowRight, Compass, Globe, Landmark, Scale, Search, ShieldCheck } from "lucide-react";
import { useMemo } from "react";
import { useLiveAdvocates } from "@/lib/advocateRegistry";
import { STATE_CONFIGS } from "@/data/states";
import { LANG_LIST } from "@/lib/i18n";
import { SITE } from "@/lib/config";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/components/LanguageProvider";

const STEPS = [
  {
    num: "01",
    icon: Compass,
    title: "Locate or choose your language",
    body: "Allow GPS once to lock the 300 km radar to your town or city, or switch manually between 13 Indian languages with a one-tap English reset in the top corner.",
  },
  {
    num: "02",
    icon: Search,
    title: "Filter by court, experience or roll",
    body: "Open the Courts directory to filter by District Court, High Court, or Supreme Court, narrow by years of practice, or search directly by advocate name and Bar enrolment number.",
  },
  {
    num: "03",
    icon: ShieldCheck,
    title: "Verify public records & connect",
    body: "Every listing cites its official High Court roll or State Bar Council notification, exact distance from your location, and one-tap consultation contact.",
  },
];

export function HomeOverview() {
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
    <>
      <section id="about" className="relative scroll-mt-24 border-t border-hairline">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <ScrollReveal distance={18}>
            <p className="label-mono mb-4">ABOUT {SITE.name} • BUILT FOR CLARITY</p>
          </ScrollReveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <ScrollReveal distance={30}>
                <h2 className="display text-4xl leading-tight sm:text-5xl">
                  Finding the right advocate shouldn&apos;t require legal jargon
                </h2>
              </ScrollReveal>
              <ScrollReveal distance={20}>
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ash sm:text-base">
                  Whether you are searching from a metro city or a district town, {SITE.name}{" "}
                  organizes public High Court rolls and Bar Council records by real distance,
                  court level, and your native language—so you can locate and verify advocates in
                  seconds.
                </p>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5">
              <ScrollReveal variant="panel" distance={22}>
                <div className="glass grid grid-cols-3 gap-4 rounded-2xl p-6 text-center">
                  <div>
                    <p className="display text-3xl sm:text-4xl">{advocates.length}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ash">
                      Advocates
                    </p>
                  </div>
                  <div className="border-x border-hairline">
                    <p className="display text-3xl sm:text-4xl">{STATE_CONFIGS.length}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ash">
                      States
                    </p>
                  </div>
                  <div>
                    <p className="display text-3xl sm:text-4xl">{LANG_LIST.length}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ash">
                      Languages
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <ScrollReveal
                  key={step.num}
                  variant="card"
                  distance={22 + idx * 8}
                  delay={idx * 0.05}
                >
                  <div className="glass-card flex h-full flex-col rounded-2xl p-7">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                        STEP {step.num}
                      </span>
                      <Icon size={16} strokeWidth={1.5} className="text-white/70" />
                    </div>
                    <h3 className="display mt-6 text-2xl leading-snug text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ash">{step.body}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal variant="panel" distance={18} className="mt-10">
            <div className="glass flex flex-wrap items-center justify-between gap-4 rounded-2xl px-6 py-5">
              <div className="flex items-center gap-3">
                <Globe size={16} strokeWidth={1.5} className="text-white/75" />
                <p className="text-sm text-ash">
                  Ready to search all {advocates.length} listed advocates by court, bench, or
                  distance?
                </p>
              </div>
              <Link
                href="/lawyers"
                className="inline-flex items-center gap-2 bg-white px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-85"
              >
                Find Lawyers Nearby
                <ArrowRight size={13} strokeWidth={1.75} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="state-courts" className="relative scroll-mt-24 border-t border-hairline">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <ScrollReveal distance={18}>
            <p className="label-mono mb-4">COURTS BY STATE • {STATE_CONFIGS.length} JURISDICTIONS</p>
          </ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <ScrollReveal distance={30}>
                <h2 className="display text-4xl leading-tight sm:text-5xl">
                  High Courts &amp; District Courts in every state
                </h2>
              </ScrollReveal>
              <ScrollReveal distance={20}>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ash">
                  Select any state below to open its full advocate directory, benches, and court
                  filters on the Courts page.
                </p>
              </ScrollReveal>
            </div>
            <ScrollReveal distance={18}>
              <Link
                href="/courts"
                className="inline-flex items-center gap-2 border border-white/50 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-black"
              >
                View all courts &amp; advocates
                <ArrowRight size={13} strokeWidth={1.5} />
              </Link>
            </ScrollReveal>
          </div>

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
                      {stateCounts[cfg.name] ?? 0}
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

                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 transition-colors group-hover:text-white">
                    Explore {cfg.name} courts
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
    </>
  );
}
