"use client";

import { useEffect, useState, type CSSProperties } from "react";

/* ---------- Settings you can tweak ---------- */
const ANIM_MS = 1550; // time for the logo reveal to complete
const HOLD_MS = 450; // brief pause on the completed logo
const FADE_MS = 800; // dissolve into the website
const MAX_WAIT_MS = 4500; // never hold the visitor longer than this
const ONCE_PER_SESSION = false; // true = only on the first visit of a browser tab
const SESSION_KEY = "chsr:preloaded";

/* Same four strokes as the navbar logo: C, shared stem, R bowl, R leg */
const STROKES = [
  { d: "M 76 14 H 43 A 37 37 0 0 0 43 88 H 71", delay: 0, duration: 750 },
  { d: "M 52 65 H 60 A 11 11 0 0 1 71 76 V 104", delay: 160, duration: 650 },
  { d: "M 30 47 H 104 A 15.5 15.5 0 0 1 104 78 H 77", delay: 300, duration: 750 },
  { d: "M 92 78 L 136 104", delay: 540, duration: 520 },
];

const silverText: CSSProperties = {
  backgroundImage: "linear-gradient(180deg, #ffffff 0%, #a1a1aa 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};

type Phase = "running" | "exiting" | "gone";

export function Preloader() {
  const [phase, setPhase] = useState<Phase>("running");

  useEffect(() => {
    let skip = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!skip && ONCE_PER_SESSION) {
      try {
        skip = sessionStorage.getItem(SESSION_KEY) === "1";
      } catch {
        /* storage unavailable */
      }
    }
    if (skip) {
      setPhase("gone");
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timers: number[] = [];
    let pageReady = false;
    let animReady = false;
    let startedExit = false;

    const tryExit = () => {
      if (startedExit || !pageReady || !animReady) return;
      startedExit = true;

      timers.push(
        window.setTimeout(() => {
          setPhase("exiting");
          timers.push(
            window.setTimeout(() => {
              setPhase("gone");
              document.body.style.overflow = prevOverflow;
              try {
                if (ONCE_PER_SESSION) sessionStorage.setItem(SESSION_KEY, "1");
              } catch {
                /* ignore */
              }
            }, FADE_MS),
          );
        }, HOLD_MS),
      );
    };

    const markPageReady = () => {
      pageReady = true;
      tryExit();
    };

    Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise<void>((res) => {
        if (document.readyState === "complete") res();
        else window.addEventListener("load", () => res(), { once: true });
      }),
    ]).then(markPageReady);

    timers.push(window.setTimeout(markPageReady, MAX_WAIT_MS));
    timers.push(
      window.setTimeout(() => {
        animReady = true;
        tryExit();
      }, ANIM_MS),
    );

    return () => {
      timers.forEach((id) => clearTimeout(id));
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (phase === "gone") return null;

  const exiting = phase === "exiting";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="CH & SR LLP"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-black px-6 select-none"
      style={{
        opacity: exiting ? 0 : 1,
        transform: exiting ? "scale(1.04)" : "scale(1)",
        transition: `opacity ${FADE_MS}ms cubic-bezier(0.4, 0, 0.2, 1), transform ${FADE_MS}ms cubic-bezier(0.4, 0, 0.2, 1)`,
        pointerEvents: exiting ? "none" : "auto",
      }}
    >
      <style>{`
        @keyframes chsr-draw {
          0% {
            stroke-dashoffset: 1;
            opacity: 0;
          }
          12% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
        }
        @keyframes chsr-settle {
          0% {
            opacity: 0;
            transform: scale(0.95);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes chsr-wordmark {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at center, rgba(255,255,255,0.07) 0%, transparent 58%)",
        }}
      />

      {/* Centered Logo Lockup */}
      <div
        className="relative flex flex-col items-center"
        style={{
          animation: "chsr-settle 1100ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
        }}
      >
        <svg
          viewBox="0 0 142 114"
          className="w-[min(46vw,210px)] overflow-visible"
          style={{ filter: "drop-shadow(0 0 18px rgba(255,255,255,0.18))" }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="chsr-silver"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="142"
              y2="114"
            >
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.35" stopColor="#9a9a9a" />
              <stop offset="0.55" stopColor="#f2f2f2" />
              <stop offset="0.8" stopColor="#7a7a7a" />
              <stop offset="1" stopColor="#d9d9d9" />
            </linearGradient>
          </defs>

          <g
            fill="none"
            stroke="url(#chsr-silver)"
            strokeWidth="12"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          >
            {STROKES.map((s, i) => (
              <path
                key={i}
                d={s.d}
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1}
                style={{
                  animation: `chsr-draw ${s.duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${s.delay}ms forwards`,
                }}
              />
            ))}
          </g>
        </svg>

        <div
          className="mt-6 text-center opacity-0"
          style={{
            animation:
              "chsr-wordmark 750ms cubic-bezier(0.22, 1, 0.36, 1) 680ms forwards",
          }}
        >
          <span
            style={silverText}
            className="text-3xl font-medium tracking-[0.08em] sm:text-4xl"
          >
            CH &amp; SR
            <sup className="ml-1.5 align-super text-[0.42em] tracking-[0.2em]">
              LLP
            </sup>
          </span>
        </div>
      </div>
    </div>
  );
}
