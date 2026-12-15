"use client";

import { Activity } from "lucide-react";
import { usePerf, usePerfStats } from "@/components/AdaptiveFPSProvider";

export function FPSIndicator() {
  const { config, showHud, toggleHud, reducedMotion } = usePerf();
  const { fps, refreshHz } = usePerfStats();

  return (
    <button
      type="button"
      onClick={toggleHud}
      aria-pressed={showHud}
      aria-label="Toggle performance telemetry"
      className="glass label-mono inline-flex items-center gap-2 rounded-full px-3 py-1.5 transition-colors hover:text-white"
    >
      <Activity size={12} strokeWidth={1.5} />
      {showHud ? (
        <span className="whitespace-nowrap">
          {fps || "--"} FPS • ADAPTIVE
          {refreshHz ? ` • ${refreshHz}HZ` : ""} • {config.label}
          {reducedMotion ? " • REDUCED" : ""}
        </span>
      ) : (
        <span>FPS</span>
      )}
    </button>
  );
}
