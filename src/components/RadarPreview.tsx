"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, LocateFixed } from "lucide-react";
import { useLiveAdvocates } from "@/lib/advocateRegistry";
import { SITE } from "@/lib/config";
import { bearingDeg, haversineKm } from "@/lib/geo";
import type { Coordinates, StateName } from "@/types/lawyer";

export interface RadarOriginDetail {
  coords: Coordinates;
  label: string;
  source: "gps" | "place";
  state: StateName | null;
}

interface Blip {
  id: string;
  name: string;
  district: string;
  distanceKm: number;
  angleRad: number; // canvas angle: 0 = East, -PI/2 = North
  normR: number; // 0..1 inside the 4 distance rings
  band: 0 | 1 | 2 | 3;
}

const RINGS: { norm: number; label: string }[] = [
  { norm: 0.25, label: "20 KM" },
  { norm: 0.5, label: "100 KM" },
  { norm: 0.75, label: "200 KM" },
  { norm: 1.0, label: "300 KM+" },
];

const BAND_CLAMPS: readonly [number, number][] = [
  [0.06, 0.23],
  [0.27, 0.48],
  [0.52, 0.73],
  [0.77, 0.96],
];

function hashUnit(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10000) / 10000;
}

function distanceToNorm(km: number): number {
  if (km <= 20) return 0.05 + (km / 20) * 0.2;
  if (km <= 100) return 0.25 + ((km - 20) / 80) * 0.25;
  if (km <= 200) return 0.5 + ((km - 100) / 100) * 0.25;
  return Math.min(0.97, 0.75 + ((km - 200) / 100) * 0.22);
}

function bandOf(km: number): 0 | 1 | 2 | 3 {
  if (km <= 20) return 0;
  if (km <= 100) return 1;
  if (km <= 200) return 2;
  return 3;
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export function RadarPreview() {
  const advocates = useLiveAdvocates();
  const [origin, setOrigin] = useState<RadarOriginDetail | null>(null);
  const [radiusKm, setRadiusKm] = useState<number>(SITE.defaultRadiusKm);
  const [locating, setLocating] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [hovered, setHovered] = useState<Blip | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem("chsr_origin");
      if (saved) {
        const parsed = JSON.parse(saved) as RadarOriginDetail;
        if (parsed?.coords) setOrigin(parsed);
      }
    } catch {}
    const onOrigin = (e: Event) => {
      const detail = (e as CustomEvent<RadarOriginDetail | null>).detail;
      setLocating(false);
      setErrorMsg("");
      setOrigin(detail ?? null);
    };
    const onRadius = (e: Event) => {
      const next = (e as CustomEvent<number>).detail;
      if (typeof next === "number" && Number.isFinite(next)) setRadiusKm(next);
    };
    const onLocating = () => {
      setLocating(true);
      setErrorMsg("");
    };
    const onError = (e: Event) => {
      const msg = (e as CustomEvent<string>).detail;
      setLocating(false);
      if (msg) setErrorMsg(msg);
    };

    window.addEventListener("chsr:origin", onOrigin);
    window.addEventListener("chsr:radius", onRadius);
    window.addEventListener("chsr:locating", onLocating);
    window.addEventListener("chsr:locate-error", onError);
    return () => {
      window.removeEventListener("chsr:origin", onOrigin);
      window.removeEventListener("chsr:radius", onRadius);
      window.removeEventListener("chsr:locating", onLocating);
      window.removeEventListener("chsr:locate-error", onError);
    };
  }, []);

  const { blips, bands, beyondCount } = useMemo(() => {
    if (!origin) {
      return { blips: [] as Blip[], bands: [0, 0, 0, 0] as [number, number, number, number], beyondCount: 0 };
    }

    const found: Blip[] = [];
    const counts: [number, number, number, number] = [0, 0, 0, 0];
    let beyond = 0;

    for (const lawyer of advocates) {
      if (!lawyer.coordinates) continue;
      const dist =
        Math.round(
          haversineKm(
            origin.coords.lat,
            origin.coords.lng,
            lawyer.coordinates.lat,
            lawyer.coordinates.lng,
          ) * 10,
        ) / 10;

      if (dist > radiusKm) {
        if (origin.state && lawyer.state === origin.state) beyond += 1;
        continue;
      }

      const b = bandOf(dist);
      counts[b] += 1;

      const u1 = hashUnit(lawyer.id + ":r");
      const u2 = hashUnit(lawyer.id + ":a");
      const [lo, hi] = BAND_CLAMPS[b];

      let normR: number;
      let deg: number;

      if (dist <= 5) {
        normR = lo + u1 * (hi - lo);
        deg = u2 * 360;
      } else {
        const baseR = distanceToNorm(dist);
        normR = clamp(baseR + (u1 - 0.5) * 0.055, lo, hi);
        const trueBearing = bearingDeg(
          origin.coords.lat,
          origin.coords.lng,
          lawyer.coordinates.lat,
          lawyer.coordinates.lng,
        );
        deg = (trueBearing + (u2 - 0.5) * 14 + 360) % 360;
      }

      found.push({
        id: lawyer.id,
        name: lawyer.lawyerName,
        district: lawyer.locationDistrict,
        distanceKm: dist,
        angleRad: ((deg - 90) * Math.PI) / 180,
        normR,
        band: b,
      });
    }

    return { blips: found, bands: counts, beyondCount: beyond };
  }, [origin, radiusKm]);

  const blipsRef = useRef<Blip[]>([]);
  blipsRef.current = blips;
  const radiusRef = useRef(radiusKm);
  radiusRef.current = radiusKm;
  const originRef = useRef(origin);
  originRef.current = origin;
  const hoveredIdRef = useRef<string | null>(null);
  hoveredIdRef.current = hovered?.id ?? null;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 360;
    let height = 360;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const size = Math.max(220, Math.floor(Math.min(rect.width, rect.height)));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = size;
      height = size;
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let rafId = 0;
    let startTime = performance.now();
    const SWEEP_PERIOD_MS = 4600;
    const TRAIL_RAD = Math.PI * 0.42;

    const draw = (now: number) => {
      const cx = width / 2;
      const cy = height / 2;
      const maxR = Math.min(cx, cy) - 18;
      const activeOrigin = originRef.current;
      const activeBlips = blipsRef.current;
      const activeRadKm = radiusRef.current;

      ctx.clearRect(0, 0, width, height);

      const sweepAngle = reducedMotion
        ? -Math.PI / 4
        : (((now - startTime) % SWEEP_PERIOD_MS) / SWEEP_PERIOD_MS) * Math.PI * 2 - Math.PI / 2;

      // Crosshairs (N-S, E-W)
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - maxR, cy);
      ctx.lineTo(cx + maxR, cy);
      ctx.moveTo(cx, cy - maxR);
      ctx.lineTo(cx, cy + maxR);
      ctx.stroke();

      // Diagonal faint axes
      const diag = maxR * Math.SQRT1_2;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
      ctx.beginPath();
      ctx.moveTo(cx - diag, cy - diag);
      ctx.lineTo(cx + diag, cy + diag);
      ctx.moveTo(cx + diag, cy - diag);
      ctx.lineTo(cx - diag, cy + diag);
      ctx.stroke();

      // Concentric distance rings: 20, 100, 200, 300+ km
      for (const ring of RINGS) {
        const r = ring.norm * maxR;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle =
          ring.norm === 1 ? "rgba(255, 255, 255, 0.22)" : "rgba(255, 255, 255, 0.13)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Highlighted active radius ring when slider < 300 km
      if (activeOrigin && activeRadKm < SITE.maxRadiusKm) {
        const activeR = distanceToNorm(activeRadKm) * maxR;
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(cx, cy, activeR, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.restore();
      }

      // Rotating radar sweep sector
      const steps = 28;
      const hasTargets = activeOrigin !== null && activeBlips.length > 0;
      const baseAlpha = hasTargets ? 0.2 : activeOrigin ? 0.1 : 0.12;
      for (let i = 0; i < steps; i++) {
        const t0 = i / steps;
        const t1 = (i + 1) / steps;
        const a0 = sweepAngle - TRAIL_RAD * (1 - t0);
        const a1 = sweepAngle - TRAIL_RAD * (1 - t1);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, maxR, a0, a1);
        ctx.closePath();
        ctx.fillStyle = `rgba(255, 255, 255, ${(t1 * t1 * baseAlpha).toFixed(4)})`;
        ctx.fill();
      }

      // Leading sweep beam line
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(sweepAngle) * maxR, cy + Math.sin(sweepAngle) * maxR);
      ctx.strokeStyle = hasTargets ? "rgba(255, 255, 255, 0.72)" : "rgba(255, 255, 255, 0.35)";
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Ring distance labels along top vertical axis
      ctx.font = '500 9px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      for (const ring of RINGS) {
        const y = cy - ring.norm * maxR + 9;
        ctx.fillStyle = "rgba(255, 255, 255, 0.48)";
        ctx.fillText(ring.label, cx + 5, y);
      }

      // Compass ticks (N, E, S, W)
      ctx.font = '500 9px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("N", cx, cy - maxR - 10);
      ctx.fillText("S", cx, cy + maxR + 10);
      ctx.fillText("E", cx + maxR + 10, cy);
      ctx.fillText("W", cx - maxR - 10, cy);

      // Center origin marker
      ctx.beginPath();
      ctx.arc(cx, cy, activeOrigin ? 3 : 2, 0, Math.PI * 2);
      ctx.fillStyle = activeOrigin ? "rgba(255, 255, 255, 0.95)" : "rgba(255, 255, 255, 0.45)";
      ctx.fill();

      // Real advocate blips (strictly empty when no origin or 0 advocates in radius)
      for (const blip of activeBlips) {
        const bx = cx + Math.cos(blip.angleRad) * blip.normR * maxR;
        const by = cy + Math.sin(blip.angleRad) * blip.normR * maxR;

        const diff = ((sweepAngle - blip.angleRad) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        const flare = reducedMotion ? 0.5 : Math.max(0, 1 - diff / (Math.PI * 1.15));
        const isHovered = hoveredIdRef.current === blip.id;

        const alpha = isHovered ? 1 : 0.28 + flare * 0.72;
        const dotR = isHovered ? 3.8 : 1.7 + flare * 1.4;

        if (flare > 0.35 || isHovered) {
          ctx.beginPath();
          ctx.arc(bx, by, dotR * 2.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${((isHovered ? 0.32 : flare * 0.22)).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(bx, by, dotR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handlePointerMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!origin || blips.length === 0) {
      if (hovered) setHovered(null);
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const maxR = Math.min(cx, cy) - 18;

    let closest: Blip | null = null;
    let bestD2 = 14 * 14;
    for (const blip of blips) {
      const bx = cx + Math.cos(blip.angleRad) * blip.normR * maxR;
      const by = cy + Math.sin(blip.angleRad) * blip.normR * maxR;
      const d2 = (px - bx) ** 2 + (py - by) ** 2;
      if (d2 < bestD2) {
        bestD2 = d2;
        closest = blip;
      }
    }
    setHovered(closest);
  };

  const triggerLocate = () => {
    window.dispatchEvent(new Event("chsr:locate"));
  };

  const totalFound = blips.length;

  let statusHeadline = "RADAR STANDBY • TAP TO SCAN";
  let statusSub = "SHARE GPS OR CHOOSE A CITY BELOW";
  if (locating) {
    statusHeadline = "ACQUIRING GPS SIGNAL…";
    statusSub = "SCANNING NEARBY COURTS & ROLLS";
  } else if (errorMsg) {
    statusHeadline = "LOCATION UNAVAILABLE";
    statusSub = errorMsg.toUpperCase();
  } else if (origin && totalFound === 0) {
    statusHeadline = "NO advocates IN YOUR AREA YET";
    statusSub = `0 WITHIN ${radiusKm} KM OF ${origin.label.toUpperCase()} • EXPANDING SOON`;
  } else if (origin && totalFound > 0) {
    statusHeadline = `${totalFound} ADVOCATE${totalFound === 1 ? "" : "S"} DETECTED • WITHIN ${radiusKm} KM`;
    statusSub = hovered
      ? `${hovered.name.toUpperCase()} • ${hovered.distanceKm.toFixed(1)} KM (${hovered.district.toUpperCase()})`
      : `LOCKED ON ${origin.label.toUpperCase()}${beyondCount > 0 ? ` • +${beyondCount} AT 300+ KM` : ""}`;
  }

  const bandMeta = [
    { label: "0–20 KM", count: bands[0], active: radiusKm >= 10 },
    { label: "20–100 KM", count: bands[1], active: radiusKm > 20 },
    { label: "100–200 KM", count: bands[2], active: radiusKm > 100 },
    { label: "200–300+ KM", count: bands[3], active: radiusKm > 200 },
  ];

  return (
    <div className="flex h-full w-full flex-col items-center justify-between gap-4">
      <div className="w-full text-center">
        <div className="inline-flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              origin && totalFound > 0
                ? "bg-white shadow-[0_0_8px_#fff]"
                : origin
                  ? "bg-white/40"
                  : "animate-pulse bg-white/70"
            }`}
          />
          <span>{statusHeadline}</span>
        </div>
        <p className="mt-1 truncate font-mono text-[10px] uppercase tracking-[0.13em] text-white/50">
          {statusSub}
        </p>
      </div>

      <div
        ref={wrapRef}
        onClick={!origin && !locating ? triggerLocate : undefined}
        role={!origin ? "button" : undefined}
        tabIndex={!origin ? 0 : undefined}
        onKeyDown={
          !origin && !locating
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  triggerLocate();
                }
              }
            : undefined
        }
        aria-label={
          !origin
            ? "Activate live location radar"
            : `${totalFound} advocates detected within ${radiusKm} km`
        }
        className={`relative flex aspect-square w-full max-w-[400px] items-center justify-center ${
          !origin ? "cursor-pointer" : ""
        }`}
      >
        <canvas
          ref={canvasRef}
          onMouseMove={handlePointerMove}
          onMouseLeave={() => setHovered(null)}
          className="block"
        />

        {!origin && !locating && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="glass inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/75 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/85">
              <LocateFixed size={12} strokeWidth={1.5} />
              Enable GPS to plot
            </span>
          </div>
        )}
      </div>

      {origin && totalFound > 0 && (
        <Link
          href={`/lawyers?nearby=1&radius=${radiusKm}`}
          className="inline-flex items-center gap-2 bg-white px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-85"
        >
          View {totalFound} nearby lawyer{totalFound === 1 ? "" : "s"}
          <ArrowRight size={12} strokeWidth={1.75} />
        </Link>
      )}

      <div className="grid w-full grid-cols-4 gap-2">
        {bandMeta.map((b) => (
          <div
            key={b.label}
            className={`border px-2 py-2 text-center transition-opacity ${
              origin && b.active
                ? "border-white/20 bg-white/[0.03]"
                : "border-white/10 opacity-45"
            }`}
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-white/50">
              {b.label}
            </p>
            <p className="mt-1 font-mono text-sm text-white">
              {origin ? b.count : "—"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
