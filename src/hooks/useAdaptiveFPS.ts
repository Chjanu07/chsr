"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type PerfTier = "high" | "standard" | "eco";

export interface TierConfig {
  label: string;
  blurPx: number;
  particleScale: number;
  canvasFps: number;
}

export const TIER_CONFIG: Record<PerfTier, TierConfig> = {
  high: { label: "HIGH", blurPx: 24, particleScale: 1.5, canvasFps: Infinity },
  standard: { label: "STANDARD", blurPx: 16, particleScale: 1, canvasFps: 60 },
  eco: { label: "ECO", blurPx: 8, particleScale: 0.4, canvasFps: 30 },
};

export interface FrameInfo {
  dt: number;
  time: number;
  reduced: boolean;
}
export type FrameCallback = (frame: FrameInfo) => void;

export interface PerfStats {
  fps: number;
  refreshHz: number;
}

interface Subscriber {
  cb: FrameCallback;
  last: number;
}

const WINDOW = 60;
const WARM_UP_WINDOWS = 1;
const CONFIRM_WINDOWS = 2;
const COMMON_HZ = [30, 48, 50, 60, 72, 75, 90, 100, 120, 144, 165, 240];

const snapHz = (hz: number) =>
  COMMON_HZ.reduce((best, c) => (Math.abs(c - hz) < Math.abs(best - hz) ? c : best), COMMON_HZ[0]);

function decide(fps: number, current: PerfTier, forceEco: boolean): PerfTier {
  if (forceEco) return "eco";
  if (fps >= 100) return "high";
  if (fps >= 50) return "standard";
  if (fps < 45) return "eco";
  return current;
}

export function useAdaptiveFPS() {
  const [tier, setTier] = useState<PerfTier>("standard");
  const [stats, setStats] = useState<PerfStats>({ fps: 0, refreshHz: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [lowMemory, setLowMemory] = useState(false);

  const tierRef = useRef<PerfTier>("standard");
  const reducedRef = useRef(false);
  const lowMemRef = useRef(false);
  const subs = useRef(new Set<Subscriber>());

  const applyTier = useCallback((t: PerfTier) => {
    tierRef.current = t;
    setTier(t);
  }, []);

  const subscribe = useCallback((cb: FrameCallback) => {
    const sub: Subscriber = { cb, last: performance.now() - 10_000 };
    subs.current.add(sub);
    return () => {
      subs.current.delete(sub);
    };
  }, []);

  useEffect(() => {
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    const low = typeof mem === "number" && mem <= 4;
    lowMemRef.current = low;
    setLowMemory(low);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      reducedRef.current = mq.matches;
      setReducedMotion(mq.matches);
      if (mq.matches || lowMemRef.current) applyTier("eco");
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [applyTier]);

  useEffect(() => {
    let raf = 0;
    let prev = performance.now();
    let n = 0;
    let windows = 0;
    let pending: PerfTier | null = null;
    let pendingCount = 0;
    let frameMs = 16.7;
    const samples = new Array<number>(WINDOW).fill(16.7);

    const evaluate = () => {
      let sum = 0;
      for (let i = 0; i < WINDOW; i++) sum += samples[i];
      const avg = sum / WINDOW;
      const fps = 1000 / avg;

      const sorted = [...samples].sort((a, b) => a - b);
      const fastest = sorted[Math.floor(WINDOW * 0.15)] || avg;
      setStats({ fps: Math.round(fps), refreshHz: snapHz(1000 / fastest) });

      windows += 1;
      if (windows <= WARM_UP_WINDOWS) return;

      const current = tierRef.current;
      const desired = decide(fps, current, lowMemRef.current || reducedRef.current);
      if (desired === current) {
        pending = null;
        pendingCount = 0;
        return;
      }
      if (pending === desired) pendingCount += 1;
      else {
        pending = desired;
        pendingCount = 1;
      }
      if (pendingCount >= CONFIRM_WINDOWS) {
        applyTier(desired);
        pending = null;
        pendingCount = 0;
      }
    };

    const loop = (now: number) => {
      const delta = now - prev;
      prev = now;

      if (!document.hidden && delta > 0 && delta < 500) {
        samples[n++] = delta;
        frameMs = frameMs * 0.9 + delta * 0.1;
        if (n === WINDOW) {
          n = 0;
          evaluate();
        }
      } else {
        n = 0;
      }

      const reduced = reducedRef.current;
      const target = reduced ? 1 : TIER_CONFIG[tierRef.current].canvasFps;
      const interval = 1000 / target;
      const threshold = interval - frameMs * 0.5;

      subs.current.forEach((s) => {
        const elapsed = now - s.last;
        if (elapsed >= threshold) {
          s.last = now;
          s.cb({
            dt: reduced ? 0 : Math.min(elapsed / 1000, 0.1),
            time: now,
            reduced,
          });
        }
      });

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [applyTier]);

  return { tier, stats, reducedMotion, lowMemory, subscribe };
}
