"use client";

import { useEffect, useRef } from "react";
import { useFrame, usePerf } from "@/components/AdaptiveFPSProvider";

interface Dot {
  x: number;
  y: number;
  r: number;
}

export function RadarPreview() {
  const { config } = usePerf();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const angle = useRef(0);
  const dots = useRef<Dot[]>([]);

  useEffect(() => {
    const count = Math.round(120 * config.particleScale);
    dots.current = Array.from({ length: count }, () => {
      const a = Math.random() * Math.PI * 2;
      const d = Math.sqrt(Math.random());
      return { x: Math.cos(a) * d, y: Math.sin(a) * d, r: 0.6 + Math.random() * 1.6 };
    });
  }, [config.particleScale]);

  useFrame(({ dt }) => {
    const c = canvasRef.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = c.clientWidth;
    const h = c.clientHeight;
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    const R = Math.min(w, h) / 2 - 8;

    angle.current = (angle.current + dt * 1.4) % (Math.PI * 2);

    // rings
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    for (let i = 1; i <= 4; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy, (R * i) / 4, 0, Math.PI * 2);
      ctx.stroke();
    }
    // crosshair
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.beginPath();
    ctx.moveTo(cx - R, cy);
    ctx.lineTo(cx + R, cy);
    ctx.moveTo(cx, cy - R);
    ctx.lineTo(cx, cy + R);
    ctx.stroke();

    // trailing sweep wedge
    const sweep = 0.9;
    const grad = ctx.createConicGradient(angle.current - sweep, cx, cy);
    grad.addColorStop(0, "rgba(255,255,255,0)");
    grad.addColorStop(sweep / (Math.PI * 2), "rgba(255,255,255,0.16)");
    grad.addColorStop(sweep / (Math.PI * 2) + 0.001, "rgba(255,255,255,0)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();

    // nodes
    for (const p of dots.current) {
      const pa = Math.atan2(p.y, p.x);
      const behind = (angle.current - pa + Math.PI * 2) % (Math.PI * 2);
      const alpha = Math.max(0.1, 1 - behind / (Math.PI * 2));
      ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(cx + p.x * R, cy + p.y * R, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // sweep line
    ctx.strokeStyle = "rgba(255,255,255,0.95)";
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle.current) * R, cy + Math.sin(angle.current) * R);
    ctx.stroke();
  });

  return <canvas ref={canvasRef} className="h-full w-full" />;
}
