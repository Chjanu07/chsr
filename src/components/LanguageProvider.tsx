"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Globe, LocateFixed, X } from "lucide-react";
import {
  DICTIONARY,
  LANG_LIST,
  REGIONAL_PROMPTS,
  type Dict,
  type Lang,
} from "@/lib/i18n";
import { stateOf } from "@/lib/geo";
import type { StateName } from "@/types/lawyer";

const STORAGE_KEY = "chsr_lang";

interface LanguageContextValue {
  lang: Lang;
  t: Dict;
  setLang: (next: Lang) => void;
  openLocationPrompt: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: "en",
      t: DICTIONARY.en,
      setLang: () => {},
      openLocationPrompt: () => {},
    };
  }
  return ctx;
}

type PromptStep = "closed" | "ask-gps" | "confirm-regional" | "fallback";

const LANG_TO_STATE: Partial<Record<Lang, StateName>> = {
  hi: "Uttar Pradesh",
  mr: "Maharashtra",
  bn: "West Bengal",
  te: "Andhra Pradesh",
  kn: "Karnataka",
  bho: "Bihar",
  mai: "Bihar",
  mag: "Bihar",
  mwr: "Rajasthan",
  bns: "Madhya Pradesh",
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [step, setStep] = useState<PromptStep>("closed");
  const [detecting, setDetecting] = useState(false);
  const [detectedState, setDetectedState] = useState<StateName | null>(null);
  const [fallbackNote, setFallbackNote] = useState("");

  const applyLang = useCallback((next: Lang, persist = true) => {
    setLangState(next);
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
      document.documentElement.dir = next === "ur" ? "rtl" : "ltr";
    }
    if (persist && typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {}
    }
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved && saved in DICTIONARY) {
        applyLang(saved, false);
        return;
      }
    } catch {}
    const timer = window.setTimeout(() => setStep("ask-gps"), 900);
    return () => window.clearTimeout(timer);
  }, [applyLang]);

  useEffect(() => {
    const onLocate = () => {
      if (!navigator.geolocation) {
        window.dispatchEvent(
          new CustomEvent("chsr:locate-error", { detail: "Location not supported in browser" }),
        );
        return;
      }
      window.dispatchEvent(new Event("chsr:locating"));
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          const st = stateOf(coords);
          const originPayload = { coords, label: "Your live location", source: "gps", state: st };
          try {
            window.sessionStorage.setItem("chsr_origin", JSON.stringify(originPayload));
          } catch {}
          window.dispatchEvent(new CustomEvent("chsr:origin", { detail: originPayload }));
          if (st) {
            window.dispatchEvent(new CustomEvent<StateName>("chsr:state", { detail: st }));
          }
        },
        (err) => {
          window.dispatchEvent(
            new CustomEvent("chsr:locate-error", {
              detail: err.code === 1 ? "GPS permission denied" : "Could not read GPS",
            }),
          );
        },
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
      );
    };
    window.addEventListener("chsr:locate", onLocate);
    return () => window.removeEventListener("chsr:locate", onLocate);
  }, []);

  const openLocationPrompt = useCallback(() => {
    setDetectedState(null);
    setFallbackNote("");
    setDetecting(false);
    setStep("ask-gps");
  }, []);

  const dismissToEnglish = useCallback(() => {
    applyLang("en", true);
    setStep("closed");
  }, [applyLang]);

  const pickDirectLang = useCallback(
    (next: Lang) => {
      applyLang(next, true);
      const targetState = LANG_TO_STATE[next];
      if (targetState) {
        window.dispatchEvent(new CustomEvent<StateName>("chsr:state", { detail: targetState }));
      }
      setStep("closed");
    },
    [applyLang],
  );

  const requestGPS = useCallback(() => {
    if (!navigator.geolocation) {
      setFallbackNote("Location is not supported in this browser. Choose your language below.");
      setStep("fallback");
      return;
    }
    setDetecting(true);
    window.dispatchEvent(new Event("chsr:locating"));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setDetecting(false);
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        const st = stateOf(coords);
        const originPayload = { coords, label: "Your live location", source: "gps", state: st };
        try {
          window.sessionStorage.setItem("chsr_origin", JSON.stringify(originPayload));
        } catch {}
        window.dispatchEvent(new CustomEvent("chsr:origin", { detail: originPayload }));
        if (st && REGIONAL_PROMPTS[st]) {
          setDetectedState(st);
          window.dispatchEvent(new CustomEvent<StateName>("chsr:state", { detail: st }));
          setStep("confirm-regional");
        } else {
          setFallbackNote(
            "You appear to be outside our currently covered regional language zones. Keep English or pick a language below.",
          );
          setStep("fallback");
        }
      },
      (err) => {
        setDetecting(false);
        setFallbackNote(
          err.code === 1
            ? "Location permission was denied. You can pick your language manually below."
            : "Could not read your GPS location. Pick your language manually below.",
        );
        window.dispatchEvent(
          new CustomEvent("chsr:locate-error", {
            detail: err.code === 1 ? "GPS permission denied" : "Could not read GPS",
          }),
        );
        setStep("fallback");
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    );
  }, []);

  const regional = detectedState ? REGIONAL_PROMPTS[detectedState] : null;

  return (
    <LanguageContext.Provider
      value={{ lang, t: DICTIONARY[lang], setLang: (n) => applyLang(n, true), openLocationPrompt }}
    >
      {children}

      {step !== "closed" && (
        <div
          dir="ltr"
          role="dialog"
          aria-modal="true"
          aria-label="Language selection"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
        >
          <div className="glass relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/25 bg-black/95 p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={dismissToEnglish}
              aria-label="Close and keep English"
              className="absolute right-4 top-4 p-1.5 text-white/50 transition-colors hover:text-white"
            >
              <X size={16} strokeWidth={1.5} />
            </button>

            {step === "ask-gps" && (
              <div>
                <p className="label-mono flex items-center gap-2 text-white/70">
                  <Globe size={13} strokeWidth={1.5} />
                  LANGUAGE • भाषा • ভাষা • తెలుగు • ಕನ್ನಡ • ਭਾਸ਼ਾ • زبان
                </p>
                <h2 className="display mt-4 text-2xl leading-snug text-white sm:text-3xl">
                  Share your location to set your language
                </h2>
                <div className="mt-3 space-y-1 text-sm text-ash">
                  <p lang="hi">अपनी क्षेत्रीय भाषा के लिए लोकेशन की अनुमति दें</p>
                  <p lang="te">మీ ప్రాంతీయ భాష కోసం లొకేషన్ అనుమతి ఇవ్వండి</p>
                  <p lang="kn">ನಿಮ್ಮ ಪ್ರಾದೇಶಿಕ ಭಾಷೆಗಾಗಿ ಲೊಕೇಶನ್ ಅನುಮತಿ ನೀಡಿ</p>
                  <p lang="mr">तुमच्या प्रादेशिक भाषेसाठी लोकेशनची परवानगी द्या</p>
                  <p lang="bn">আপনার আঞ্চলিক ভাষার জন্য লোকেশনের অনুমতি দিন</p>
                  <p lang="pa">ਆਪਣੀ ਖੇਤਰੀ ਭਾਸ਼ਾ ਲਈ ਲੋਕੇਸ਼ਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ</p>
                  <p lang="ur" dir="rtl" className="text-right">
                    اپنی علاقائی زبان کے لیے لوکیشن کی اجازت دیں
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    disabled={detecting}
                    onClick={requestGPS}
                    className="inline-flex flex-1 items-center justify-center gap-2 bg-white px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-black transition-opacity hover:opacity-85 disabled:opacity-60"
                  >
                    <LocateFixed size={14} strokeWidth={1.5} />
                    {detecting ? "Detecting GPS…" : "Allow GPS location"}
                  </button>
                  <button
                    type="button"
                    onClick={dismissToEnglish}
                    className="border border-white/35 px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:border-white"
                  >
                    Keep English
                  </button>
                </div>

                <div className="mt-6 border-t border-hairline pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                    Or choose directly / सीधे भाषा चुनें / నేరుగా భాషను ఎంచుకోండి
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {LANG_LIST.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        lang={item.code}
                        dir={item.rtl ? "rtl" : "ltr"}
                        onClick={() => pickDirectLang(item.code)}
                        className="border border-white/25 px-3 py-1.5 text-xs text-white/80 transition-colors hover:border-white hover:bg-white hover:text-black"
                      >
                        {item.native}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === "confirm-regional" && regional && detectedState && (
              <div>
                <p className="label-mono text-white/70">
                  LOCATION DETECTED • {regional.stateLabel}
                </p>
                <h2
                  lang={regional.primaryLang}
                  className="display mt-4 text-2xl leading-snug text-white sm:text-3xl"
                >
                  {regional.question}
                </h2>
                <p className="mt-3 text-sm text-ash">{regional.subEn}</p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {regional.options.map((opt, idx) => (
                    <button
                      key={opt.lang}
                      type="button"
                      lang={opt.lang}
                      dir={opt.lang === "ur" ? "rtl" : "ltr"}
                      onClick={() => {
                        applyLang(opt.lang, true);
                        setStep("closed");
                      }}
                      className={`border px-4 py-3 text-left transition-opacity hover:opacity-85 ${
                        idx === 0
                          ? "border-white bg-white text-black"
                          : "border-white/35 bg-white/10 text-white hover:bg-white hover:text-black"
                      } ${regional.options.length === 1 ? "col-span-2" : ""}`}
                    >
                      <span className="block text-sm font-medium">{opt.label}</span>
                      <span
                        dir="ltr"
                        className="block font-mono text-[10px] uppercase opacity-70"
                      >
                        {opt.sub}
                      </span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={dismissToEnglish}
                    className="col-span-2 border border-white/40 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:border-white"
                  >
                    {regional.keepEnBtn}
                  </button>
                </div>

                <p lang={regional.primaryLang} className="mt-5 text-xs text-white/55">
                  {regional.escapeHint}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/40">
                  You can always reset back to English from the top-right corner (EN).
                </p>
              </div>
            )}

            {step === "fallback" && (
              <div>
                <p className="label-mono text-white/70">
                  LANGUAGE • भाषा • ভাষা • తెలుగు • ಕನ್ನಡ • ਭਾਸ਼ਾ • زبان
                </p>
                <h2 className="display mt-4 text-2xl text-white">Choose your language</h2>
                <p className="mt-2 text-sm text-ash">{fallbackNote}</p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {LANG_LIST.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      lang={item.code}
                      dir={item.rtl ? "rtl" : "ltr"}
                      onClick={() => pickDirectLang(item.code)}
                      className={`border px-4 py-3 text-left transition-colors ${
                        item.code === "en"
                          ? "border-white bg-white text-black"
                          : "border-white/30 text-white hover:border-white hover:bg-white hover:text-black"
                      }`}
                    >
                      <span className="block text-sm font-medium">{item.native}</span>
                      <span
                        dir="ltr"
                        className="block font-mono text-[10px] uppercase opacity-70"
                      >
                        {item.english}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </LanguageContext.Provider>
  );
}
