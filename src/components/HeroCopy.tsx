"use client";

import Link from "next/link";
import { LocateButton } from "@/components/LocateButton";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/components/LanguageProvider";

export function HeroCopy() {
  const { t } = useLanguage();

  return (
    <>
      <ScrollReveal variant="hero" distance={20} delay={0.14}>
        <p className="display mt-6 text-2xl leading-snug text-ash sm:text-3xl">
          {t.hero.tagline}
        </p>
      </ScrollReveal>
      <ScrollReveal variant="hero" distance={16} delay={0.2}>
        <p className="mt-8 max-w-md text-base leading-relaxed text-ash">{t.hero.body}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <LocateButton className="bg-white px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-black transition-opacity hover:opacity-85">
            {t.hero.enableRadar}
          </LocateButton>
          <Link
            href="/lawyers"
            className="border border-white/40 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            {t.hero.browseDirectory}
          </Link>
        </div>
      </ScrollReveal>
    </>
  );
}
