"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/lib/config";
import { useLanguage } from "@/components/LanguageProvider";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { Lang } from "@/lib/i18n";
import type { StateName } from "@/types/lawyer";

const STATES: StateName[] = [
  "Uttar Pradesh",
  "Maharashtra",
  "West Bengal",
  "Bihar",
  "Rajasthan",
  "Andhra Pradesh",
  "Karnataka",
];

const DEFAULT_TAGLINE = { text: "न्याय ही धर्म है", lang: "hi" };

const TAGLINES: Record<StateName, { text: string; lang: string }> = {
  "Uttar Pradesh": { text: "धर्मो रक्षति रक्षित", lang: "sa" },
  Maharashtra: { text: "न्याय हाच धर्म", lang: "mr" },
  "West Bengal": { text: "ন্যায়ই ধর্ম", lang: "bn" },
  Bihar: { text: "न्याय ही धर्म बा", lang: "bho" },
  Rajasthan: { text: "न्याय ही धरम है", lang: "mwr" },
  "Andhra Pradesh": { text: "న్యాయమే ధర్మం", lang: "te" },
  Karnataka: { text: "ನ್ಯಾಯವೇ ಧರ್ಮ", lang: "kn" },
};

const BIHAR_LANG_TAGLINES: Partial<Record<Lang, { text: string; lang: string }>> = {
  bho: { text: "न्याय ही धर्म बा", lang: "bho" },
  mai: { text: "न्याय टा धर्म अछि", lang: "mai" },
  mag: { text: "न्याय ही धर्म हइ", lang: "mag" },
  ur: { text: "انصاف ہی دھرم ہے", lang: "ur" },
};

const GLOBAL_LANG_TAGLINES: Partial<Record<Lang, { text: string; lang: string }>> = {
  ur: { text: "انصاف ہی دھرم ہے", lang: "ur" },
  pa: { text: "ਨਿਆਂ ਹੀ ਧਰਮ ਹੈ", lang: "pa" },
  mwr: { text: "न्याय ही धरम है", lang: "mwr" },
  te: { text: "న్యాయమే ధర్మం", lang: "te" },
  kn: { text: "ನ್ಯಾಯವೇ ಧರ್ಮ", lang: "kn" },
};

export function HeroTagline() {
  const [selected, setSelected] = useState<StateName | null>(null);
  const { lang, t } = useLanguage();

  useEffect(() => {
    const onState = (e: Event) => {
      const next = (e as CustomEvent<StateName>).detail;
      if (next && STATES.includes(next)) setSelected(next);
    };
    window.addEventListener("chsr:state", onState);
    return () => window.removeEventListener("chsr:state", onState);
  }, []);

  const choose = (s: StateName) => {
    setSelected(s);
    window.dispatchEvent(new CustomEvent<StateName>("chsr:state", { detail: s }));
  };

  const current =
    selected === "Bihar" && BIHAR_LANG_TAGLINES[lang]
      ? BIHAR_LANG_TAGLINES[lang]!
      : selected === "Rajasthan" && lang === "pa"
        ? GLOBAL_LANG_TAGLINES.pa!
        : (selected === "Andhra Pradesh" || selected === "Karnataka") && lang === "ur"
          ? GLOBAL_LANG_TAGLINES.ur!
          : selected
            ? TAGLINES[selected]
            : GLOBAL_LANG_TAGLINES[lang] ?? DEFAULT_TAGLINE;

  return (
    <>
      <ScrollReveal variant="hero" distance={16} delay={0}>
        <div
          role="group"
          aria-label="Select state"
          className="label-mono mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-2"
        >
          {STATES.map((s) => {
            const active = selected === s;
            return (
              <span key={s} className="inline-flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => choose(s)}
                  aria-pressed={active}
                  className={`cursor-pointer uppercase transition-colors ${
                    active
                      ? "text-white underline underline-offset-4"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {t.states[s]}
                </button>
                <span aria-hidden="true" className="text-white/35">
                  •
                </span>
              </span>
            );
          })}
          <span className="text-white/60">
            {SITE.maxRadiusKm} {t.hero.kmRadar}
          </span>
        </div>
      </ScrollReveal>

      <ScrollReveal variant="hero" distance={26} delay={0.08}>
        <div className="-my-3 overflow-clip py-3">
          <AnimatePresence mode="wait" initial={false}>
            <motion.h1
              key={current.text}
              lang={current.lang}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="display text-6xl leading-[1.3] sm:text-7xl xl:text-8xl"
            >
              {current.text}
            </motion.h1>
          </AnimatePresence>
        </div>
      </ScrollReveal>
    </>
  );
}
