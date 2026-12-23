"use client";

import { useEffect, useRef, useState } from "react";
import { Globe, LocateFixed, RotateCcw } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { LANG_LIST } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { lang, setLang, openLocationPrompt } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const current = LANG_LIST.find((l) => l.code === lang) ?? LANG_LIST[0];

  return (
    <div ref={ref} dir="ltr" className="relative flex items-center gap-2">
      {lang !== "en" && (
        <button
          type="button"
          onClick={() => {
            setLang("en");
            setOpen(false);
          }}
          title="Reset website language back to English"
          aria-label="Reset language to English (Default)"
          className="inline-flex items-center gap-1.5 bg-white px-2.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-black transition-opacity hover:opacity-85"
        >
          <RotateCcw size={12} strokeWidth={1.75} />
          <span>EN</span>
          <span className="hidden md:inline">• Default</span>
        </button>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Switch language"
        className="inline-flex items-center gap-1.5 border border-white/35 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-white/85 transition-colors hover:border-white hover:text-white"
      >
        <Globe size={13} strokeWidth={1.5} />
        <span lang={current.code}>{current.short}</span>
      </button>

      {open && (
        <div className="glass absolute right-0 top-full mt-2 max-h-80 w-56 overflow-y-auto rounded-xl border border-white/25 bg-black/95 p-1.5 shadow-2xl">
          {LANG_LIST.map((item) => {
            const active = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => {
                  setLang(item.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                  active
                    ? "bg-white text-black"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span lang={item.code} dir={item.rtl ? "rtl" : "ltr"} className="font-medium">
                  {item.native}
                </span>
                <span className="font-mono text-[10px] uppercase opacity-70">{item.english}</span>
              </button>
            );
          })}
          <div className="my-1 border-t border-hairline" />
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openLocationPrompt();
            }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LocateFixed size={12} strokeWidth={1.5} />
            Detect via GPS
          </button>
        </div>
      )}
    </div>
  );
}
