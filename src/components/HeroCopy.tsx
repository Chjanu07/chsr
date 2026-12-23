"use client";

import { LocateButton } from "@/components/LocateButton";
import { useLanguage } from "@/components/LanguageProvider";

export function HeroCopy() {
  const { t } = useLanguage();

  return (
    <>
      <p className="display mt-6 text-2xl leading-snug text-ash sm:text-3xl">
        {t.hero.tagline}
      </p>
      <p className="mt-8 max-w-md text-base leading-relaxed text-ash">{t.hero.body}</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <LocateButton className="bg-white px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-black transition-opacity hover:opacity-85">
          {t.hero.enableRadar}
        </LocateButton>
        <a
          href="#directory"
          className="border border-white/40 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
        >
          {t.hero.browseDirectory}
        </a>
      </div>
    </>
  );
}
