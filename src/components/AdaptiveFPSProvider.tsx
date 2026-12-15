"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  TIER_CONFIG,
  useAdaptiveFPS,
  type FrameCallback,
  type PerfStats,
  type PerfTier,
  type TierConfig,
} from "@/hooks/useAdaptiveFPS";

interface PerfContextValue {
  tier: PerfTier;
  config: TierConfig;
  reducedMotion: boolean;
  lowMemory: boolean;
  subscribe: (cb: FrameCallback) => () => void;
  showHud: boolean;
  toggleHud: () => void;
}

const PerfContext = createContext<PerfContextValue | null>(null);
const StatsContext = createContext<PerfStats>({ fps: 0, refreshHz: 0 });

const HUD_KEY = "chsr:hud2";

export function AdaptiveFPSProvider({ children }: { children: ReactNode }) {
  const { tier, stats, reducedMotion, lowMemory, subscribe } = useAdaptiveFPS();
  const [showHud, setShowHud] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(HUD_KEY);
      if (saved !== null) setShowHud(saved === "1");
    } catch {
      /* storage unavailable */
    }
  }, []);

  const toggleHud = useCallback(() => {
    setShowHud((v) => {
      const next = !v;
      try {
        localStorage.setItem(HUD_KEY, next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--glass-blur", `${TIER_CONFIG[tier].blurPx}px`);
    root.dataset.perfTier = tier;
  }, [tier]);

  const value = useMemo<PerfContextValue>(
    () => ({
      tier,
      config: TIER_CONFIG[tier],
      reducedMotion,
      lowMemory,
      subscribe,
      showHud,
      toggleHud,
    }),
    [tier, reducedMotion, lowMemory, subscribe, showHud, toggleHud],
  );

  return (
    <PerfContext.Provider value={value}>
      <StatsContext.Provider value={stats}>{children}</StatsContext.Provider>
    </PerfContext.Provider>
  );
}

export function usePerf(): PerfContextValue {
  const ctx = useContext(PerfContext);
  if (!ctx) throw new Error("usePerf must be used inside <AdaptiveFPSProvider>");
  return ctx;
}

export function usePerfStats(): PerfStats {
  return useContext(StatsContext);
}

export function useFrame(callback: FrameCallback) {
  const { subscribe } = usePerf();
  const ref = useRef(callback);
  useEffect(() => {
    ref.current = callback;
  });
  useEffect(() => subscribe((f) => ref.current(f)), [subscribe]);
}
