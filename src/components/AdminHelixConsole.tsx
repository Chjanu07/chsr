"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Globe,
  Inbox,
  Search,
  ShieldCheck,
  Sliders,
  Users,
  X,
} from "lucide-react";
import { ADVOCATES } from "@/data/advocates";
import { STATE_CONFIGS } from "@/data/states";
import { LANG_LIST } from "@/lib/i18n";
import { practiceLabel, tiersOf } from "@/lib/geo";

type ModuleId =
  | "telemetry"
  | "analytics"
  | "advocates"
  | "leads"
  | "controls"
  | "security";

interface ModuleSpec {
  id: ModuleId;
  code: string;
  title: string;
  subtitle: string;
  tag: string;
  icon: typeof Activity;
  statLabel: string;
  statValue: string;
  meta: [string, string][];
}

interface LeadItem {
  id: string;
  name: string;
  city: string;
  state: string;
  court: string;
  status: "New" | "Contacted" | "Closed";
  time: string;
}

interface ControlState {
  consultationLive: boolean;
  strictGpsGate: boolean;
  topBarNotice: boolean;
  noticeText: string;
}

const TOTAL_MODULES = 6;
const MAX_INDEX = TOTAL_MODULES - 1;

const INITIAL_LEADS: LeadItem[] = [
  {
    id: "LD-104",
    name: "Raghavendra Rao",
    city: "Visakhapatnam",
    state: "Andhra Pradesh",
    court: "High Court",
    status: "New",
    time: "4m ago",
  },
  {
    id: "LD-103",
    name: "Ananya Deshmukh",
    city: "Pune",
    state: "Maharashtra",
    court: "High Court",
    status: "New",
    time: "19m ago",
  },
  {
    id: "LD-102",
    name: "Saurabh Verma",
    city: "Lucknow",
    state: "Uttar Pradesh",
    court: "District Court",
    status: "Contacted",
    time: "1h ago",
  },
  {
    id: "LD-101",
    name: "Meera Nair",
    city: "Bengaluru",
    state: "Karnataka",
    court: "Supreme Court",
    status: "Closed",
    time: "3h ago",
  },
];

const INITIAL_CONTROLS: ControlState = {
  consultationLive: false,
  strictGpsGate: true,
  topBarNotice: false,
  noticeText: "Live radar coverage now spans 8 states & 13 Indian languages.",
};

const AUDIT_ENTRIES = [
  { ts: "16:44 IST", actor: "ADMIN", action: "Firebase Hosting deploy live (chsr-d51d0.web.app)" },
  { ts: "16:38 IST", actor: "SYSTEM", action: "Nearby radar deep-link enabled (/lawyers?nearby=1)" },
  { ts: "16:38 IST", actor: "SYSTEM", action: "Book Consultation modal set to 'Will be available soon'" },
  { ts: "15:26 IST", actor: "SYSTEM", action: "GPS location gate enforced on /lawyers directory" },
  { ts: "14:55 IST", actor: "DATA", action: "Madhya Pradesh (91) & Bundeli (bns) synced to registry" },
];

function HelixSpringBackdrop({ progress }: { progress: MotionValue<number> }) {
  const rotate = useTransform(progress, [0, MAX_INDEX], [0, 300]);
  const counterRotate = useTransform(progress, [0, MAX_INDEX], [0, -150]);
  const coilShift = useTransform(progress, [0, MAX_INDEX], [70, -110]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      {/* Outer clockwise torque ring */}
      <motion.div
        style={{ rotate }}
        className="relative h-[540px] w-[540px] rounded-full border border-white/[0.09] sm:h-[680px] sm:w-[680px]"
      >
        <div className="absolute inset-10 rounded-full border border-dashed border-white/[0.08]" />
        <div className="absolute inset-24 rounded-full border border-white/[0.06]" />
        <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-white/60" />
        <span className="absolute bottom-0 left-1/2 h-4 w-px -translate-x-1/2 bg-white/30" />
        <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-white/30" />
        <span className="absolute right-0 top-1/2 h-px w-4 -translate-y-1/2 bg-white/60" />
      </motion.div>

      {/* Inner reticle ring */}
      <motion.div
        style={{ rotate: counterRotate }}
        className="absolute h-[300px] w-[300px] rounded-full border border-dotted border-white/[0.12] sm:h-[380px] sm:w-[380px]"
      />

      {/* Vertical helical spring wireframe */}
      <motion.svg
        style={{ y: coilShift }}
        viewBox="0 0 360 960"
        fill="none"
        className="absolute h-[960px] w-[360px] opacity-20"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <ellipse
            key={i}
            cx="180"
            cy={70 + i * 118}
            rx="155"
            ry="38"
            stroke="white"
            strokeWidth="0.8"
            strokeDasharray="3 5"
          />
        ))}
        <line
          x1="180"
          y1="20"
          x2="180"
          y2="940"
          stroke="white"
          strokeWidth="0.6"
          strokeOpacity="0.35"
        />
      </motion.svg>
    </div>
  );
}

interface HelixCardProps {
  mod: ModuleSpec;
  index: number;
  progress: MotionValue<number>;
  radiusX: number;
  radiusZ: number;
  stepY: number;
  isActive: boolean;
  onFocus: () => void;
  onOpen: () => void;
}

function HelixCard({
  mod,
  index,
  progress,
  radiusX,
  radiusZ,
  stepY,
  isActive,
  onFocus,
  onOpen,
}: HelixCardProps) {
  const Icon = mod.icon;

  // delta > 0: upcoming (lower-right); delta = 0: front-center; delta < 0: passed (upper-left)
  // Scrolling down moves cards clockwise: lower-right -> front-center -> upper-left
  const delta = useTransform(progress, (p) => index - p);
  const angleRad = useTransform(delta, (d) => d * ((62 * Math.PI) / 180));

  const x = useTransform(angleRad, (a) => Math.sin(a) * radiusX);
  const y = useTransform(delta, (d) => d * stepY);
  const z = useTransform(angleRad, (a) => (Math.cos(a) - 1) * radiusZ);
  const rotateY = useTransform(delta, (d) => Math.max(-70, Math.min(70, -d * 34)));
  const rotateZ = useTransform(delta, (d) => Math.max(-12, Math.min(12, -d * 3.2)));
  const scale = useTransform(delta, (d) => Math.max(0.62, 1 - Math.abs(d) * 0.17));
  const opacity = useTransform(delta, (d) => {
    const ad = Math.abs(d);
    if (ad >= 2.3) return 0;
    if (ad <= 0.12) return 1;
    return Math.max(0.1, 1 - ad * 0.42);
  });
  const zIndex = useTransform(delta, (d) => Math.round(50 - Math.abs(d) * 14));

  return (
    <motion.article
      style={{
        x,
        y,
        z,
        rotateY,
        rotateZ,
        scale,
        opacity,
        zIndex,
      }}
      onClick={() => (isActive ? onOpen() : onFocus())}
      role="button"
      tabIndex={isActive ? 0 : -1}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      aria-label={`${mod.code} ${mod.title}`}
      className={`glass absolute left-1/2 top-1/2 -ml-[155px] -mt-[118px] flex h-[236px] w-[310px] cursor-pointer flex-col justify-between rounded-2xl border p-5 transition-colors will-change-transform sm:-ml-[240px] sm:-mt-[126px] sm:h-[252px] sm:w-[480px] sm:p-6 ${
        isActive
          ? "border-white/70 bg-black/92 shadow-[0_0_70px_rgba(255,255,255,0.14)]"
          : "border-white/15 bg-black/75 hover:border-white/40"
      }`}
    >
      {isActive && (
        <>
          <span className="bracket bracket-tl" />
          <span className="bracket bracket-tr" />
          <span className="bracket bracket-bl" />
          <span className="bracket bracket-br" />
        </>
      )}

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
              isActive
                ? "border-white bg-white text-black"
                : "border-white/20 bg-white/[0.04] text-white/75"
            }`}
          >
            <Icon size={16} strokeWidth={1.6} />
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
              MODULE {mod.code} • {mod.tag}
            </p>
            <h2 className="display mt-0.5 text-xl leading-tight text-white sm:text-2xl">
              {mod.title}
            </h2>
          </div>
        </div>

        <div className="shrink-0 text-right">
          <p className="display text-2xl text-white sm:text-3xl">{mod.statValue}</p>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/50">
            {mod.statLabel}
          </p>
        </div>
      </div>

      <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-ash sm:text-sm">
        {mod.subtitle}
      </p>

      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-hairline pt-3.5">
        {mod.meta.map(([k, v]) => (
          <div key={k}>
            <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-white/45">{k}</p>
            <p className="mt-0.5 truncate font-mono text-xs text-white/90">{v}</p>
          </div>
        ))}
      </div>

      <div className="mt-2.5 flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/45 sm:text-[10px]">
          {isActive ? "CLICK TO OPEN WORKSPACE" : "CLICK TO ROTATE TO FRONT"}
        </span>
        <span
          className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] ${
            isActive ? "text-white" : "text-white/50"
          }`}
        >
          {isActive ? "Inspect" : `Coil ${mod.code}`}
          <ArrowUpRight size={12} strokeWidth={1.75} />
        </span>
      </div>
    </motion.article>
  );
}

export function AdminHelixConsole() {
  const stageRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef(0);
  const settleTimerRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.32,
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const [angleDeg, setAngleDeg] = useState(0);
  const [openModule, setOpenModule] = useState<ModuleId | null>(null);
  const [viewportW, setViewportW] = useState(1280);

  const [advQuery, setAdvQuery] = useState("");
  const [advStateFilter, setAdvStateFilter] = useState<string>("All");
  const [hiddenIds, setHiddenIds] = useState<Record<string, boolean>>({});
  const [leads, setLeads] = useState<LeadItem[]>(INITIAL_LEADS);
  const [controls, setControls] = useState<ControlState>(INITIAL_CONTROLS);

  useEffect(() => {
    const onResize = () => setViewportW(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Lock page scroll while inside the full-screen Helix viewport
  useEffect(() => {
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("chsr_admin_controls");
      if (saved) setControls({ ...INITIAL_CONTROLS, ...JSON.parse(saved) });
    } catch {}
  }, []);

  const updateControls = (patch: Partial<ControlState>) => {
    setControls((prev) => {
      const next = { ...prev, ...patch };
      try {
        window.localStorage.setItem("chsr_admin_controls", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const setProgressTarget = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(MAX_INDEX, next));
      targetRef.current = clamped;
      rawProgress.set(clamped);
    },
    [rawProgress],
  );

  const scheduleSnap = useCallback(() => {
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
    }
    settleTimerRef.current = window.setTimeout(() => {
      const snapped = Math.round(targetRef.current);
      targetRef.current = snapped;
      rawProgress.set(snapped);
      settleTimerRef.current = null;
    }, 180);
  }, [rawProgress]);

  const jumpToModule = useCallback(
    (idx: number) => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
      setProgressTarget(Math.round(idx));
    },
    [setProgressTarget],
  );

  // Direct wheel / trackpad & touch listeners (immune to CSS sticky/overflow bugs)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (openModule) return;
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 28 : e.deltaMode === 2 ? 400 : 1;
      const dy = Math.max(-180, Math.min(180, e.deltaY * unit));
      setProgressTarget(targetRef.current + dy / 340);
      scheduleSnap();
    };

    const onTouchStart = (e: TouchEvent) => {
      if (openModule || e.touches.length !== 1) return;
      touchStartYRef.current = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (openModule || touchStartYRef.current === null || e.touches.length !== 1) return;
      e.preventDefault();
      const curY = e.touches[0].clientY;
      const dy = touchStartYRef.current - curY;
      touchStartYRef.current = curY;
      setProgressTarget(targetRef.current + dy / 220);
    };

    const onTouchEnd = () => {
      if (touchStartYRef.current !== null) {
        touchStartYRef.current = null;
        scheduleSnap();
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);
    };
  }, [openModule, scheduleSnap, setProgressTarget]);

  useMotionValueEvent(smoothProgress, "change", (v) => {
    const idx = Math.max(0, Math.min(MAX_INDEX, Math.round(v)));
    setActiveIdx(idx);
    setAngleDeg(Math.round(v * 60));
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (openModule) {
        if (e.key === "Escape") setOpenModule(null);
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        jumpToModule(activeIdx + 1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        jumpToModule(activeIdx - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, jumpToModule, openModule]);

  const stateCounts = useMemo(
    () =>
      STATE_CONFIGS.map((s) => ({
        name: s.name,
        count: ADVOCATES.filter((l) => l.state === s.name).length,
      })).sort((a, b) => b.count - a.count),
    [],
  );

  const highCourtCount = useMemo(
    () => ADVOCATES.filter((l) => tiersOf(l).includes("High Court")).length,
    [],
  );

  const newLeadsCount = leads.filter((l) => l.status === "New").length;

  const modules: ModuleSpec[] = useMemo(
    () => [
      {
        id: "telemetry",
        code: "01",
        title: "Live Telemetry HUD",
        subtitle:
          "Real-time stream of GPS radar locks, court tab hits, nearby lawyer lookups, and unserved-region pings.",
        tag: "REAL-TIME FEED",
        icon: Activity,
        statLabel: "LIVE NODES",
        statValue: "ACTIVE",
        meta: [
          ["HOST", "chsr-d51d0.web.app"],
          ["RADAR", "300 KM"],
          ["SYNC", "READY"],
        ],
      },
      {
        id: "analytics",
        code: "02",
        title: "Geo & Language Analytics",
        subtitle:
          "State-by-state advocate coverage, 13-language switcher usage, and demand hotspots showing which state to add next.",
        tag: "COVERAGE MATRIX",
        icon: Globe,
        statLabel: "STATES / LANGS",
        statValue: `${STATE_CONFIGS.length} / ${LANG_LIST.length}`,
        meta: [
          ["TOP STATE", stateCounts[0]?.name ?? "UP"],
          ["HIGH COURT", String(highCourtCount)],
          ["SCRIPTS", "6 SCRIPTS"],
        ],
      },
      {
        id: "advocates",
        code: "03",
        title: "Advocate Manager",
        subtitle:
          "Search, verify, feature, or hide listings across all covered High Courts and District Courts without rebuilding.",
        tag: "LIVE CRUD",
        icon: Users,
        statLabel: "TOTAL LISTED",
        statValue: String(ADVOCATES.length),
        meta: [
          ["VISIBLE", String(ADVOCATES.length - Object.values(hiddenIds).filter(Boolean).length)],
          ["HIDDEN", String(Object.values(hiddenIds).filter(Boolean).length)],
          ["STATES", String(STATE_CONFIGS.length)],
        ],
      },
      {
        id: "leads",
        code: "04",
        title: "Consultation Leads Inbox",
        subtitle:
          "Incoming client consultation requests tagged by city, court tier, and status pipeline (New → Contacted → Closed).",
        tag: "CLIENT PIPELINE",
        icon: Inbox,
        statLabel: "NEW LEADS",
        statValue: String(newLeadsCount),
        meta: [
          ["TOTAL", String(leads.length)],
          ["CONTACTED", String(leads.filter((l) => l.status === "Contacted").length)],
          ["CLOSED", String(leads.filter((l) => l.status === "Closed").length)],
        ],
      },
      {
        id: "controls",
        code: "05",
        title: "Remote System Controls",
        subtitle:
          "Instant kill-switches to flip Book Consultation live, enforce the /lawyers GPS gate, or broadcast a TopBar notice.",
        tag: "FEATURE FLAGS",
        icon: Sliders,
        statLabel: "ACTIVE FLAGS",
        statValue: `${[controls.consultationLive, controls.strictGpsGate, controls.topBarNotice].filter(Boolean).length}/3`,
        meta: [
          ["BOOKING", controls.consultationLive ? "LIVE" : "SOON MODAL"],
          ["GPS GATE", controls.strictGpsGate ? "STRICT" : "OPEN"],
          ["BANNER", controls.topBarNotice ? "ON" : "OFF"],
        ],
      },
      {
        id: "security",
        code: "06",
        title: "Security & Audit Log",
        subtitle:
          "Admin authentication guard, Firestore rule enforcement checklist, and timestamped history of every platform change.",
        tag: "ACCESS GUARD",
        icon: ShieldCheck,
        statLabel: "AUDIT EVENTS",
        statValue: String(AUDIT_ENTRIES.length),
        meta: [
          ["INDEXING", "NOINDEX"],
          ["AUTH", "FIREBASE READY"],
          ["DATA", "ON-DEVICE GPS"],
        ],
      },
    ],
    [controls, hiddenIds, highCourtCount, leads, newLeadsCount, stateCounts],
  );

  const filteredAdvocates = useMemo(() => {
    const q = advQuery.trim().toLowerCase();
    return ADVOCATES.filter((l) => {
      if (advStateFilter !== "All" && l.state !== advStateFilter) return false;
      if (!q) return true;
      return (
        l.lawyerName.toLowerCase().includes(q) ||
        (l.enrolmentNumber ?? "").toLowerCase().includes(q) ||
        l.locationDistrict.toLowerCase().includes(q)
      );
    }).slice(0, 24);
  }, [advQuery, advStateFilter]);

  const isCompact = viewportW < 640;
  const radiusX = isCompact ? 130 : viewportW < 1024 ? 270 : 380;
  const radiusZ = isCompact ? 180 : 310;
  const stepY = isCompact ? 170 : 215;

  const activeMod = modules[activeIdx];
  const openedMod = openModule ? modules.find((m) => m.id === openModule) ?? null : null;

  return (
    <div
      ref={stageRef}
      className="fixed inset-0 overflow-hidden bg-black text-white select-none"
    >
      <div className="grid-bg pointer-events-none fixed inset-0" aria-hidden="true" />
      <div className="vignette pointer-events-none fixed inset-0" aria-hidden="true" />

      {/* Top HUD Bar */}
      <header className="glass fixed inset-x-0 top-0 z-40 border-x-0 border-t-0">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white"
            >
              <ArrowLeft size={12} strokeWidth={1.6} />
              Exit
            </Link>
            <span className="h-3.5 w-px bg-white/20" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white">
              CH &amp; SR // COMMAND HELIX
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.15em]">
            <span className="hidden text-white/60 sm:inline">
              COIL {activeMod.code} / 06 • CW {angleDeg}°
            </span>
            <span className="inline-flex items-center gap-2 border border-white/25 px-2.5 py-1 text-white/85">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white shadow-[0_0_8px_#fff]" />
              HUD LIVE
            </span>
          </div>
        </div>
      </header>

      {/* Top-left subtle legend (clear of bottom corners) */}
      <div className="pointer-events-none fixed left-6 top-20 z-30 hidden max-w-xs lg:block">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
          CLOCKWISE SPRING NAVIGATION
        </p>
        <p className="display mt-1 text-2xl text-white">{activeMod.title}</p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
          SCROLL / SWIPE TO SCREW CLOCKWISE
        </p>
      </div>

      {/* Main 3D Helix Stage */}
      <div className="relative flex h-full w-full items-center justify-center pt-10">
        <HelixSpringBackdrop progress={smoothProgress} />

        <div
          className="relative h-[560px] w-full max-w-6xl"
          style={{ perspective: "1450px", transformStyle: "preserve-3d" }}
        >
          {modules.map((mod, idx) => (
            <HelixCard
              key={mod.id}
              mod={mod}
              index={idx}
              progress={smoothProgress}
              radiusX={radiusX}
              radiusZ={radiusZ}
              stepY={stepY}
              isActive={idx === activeIdx}
              onFocus={() => jumpToModule(idx)}
              onOpen={() => setOpenModule(mod.id)}
            />
          ))}
        </div>
      </div>

      {/* Right-side interactive coil dial (01 - 06) */}
      <aside
        aria-label="Helix module dial"
        className="fixed right-4 top-1/2 z-30 flex -translate-y-1/2 flex-col items-end gap-2 sm:right-6"
      >
        <button
          type="button"
          onClick={() => jumpToModule(activeIdx - 1)}
          disabled={activeIdx === 0}
          aria-label="Previous module"
          className="glass rounded-full p-1.5 text-white/70 transition-colors hover:text-white disabled:opacity-25"
        >
          <ChevronUp size={14} strokeWidth={1.6} />
        </button>

        {modules.map((m, idx) => {
          const current = idx === activeIdx;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => jumpToModule(idx)}
              aria-current={current ? "step" : undefined}
              className="group flex items-center gap-2 py-0.5 text-right"
            >
              <span
                className={`hidden font-mono text-[10px] uppercase tracking-[0.14em] transition-opacity sm:inline ${
                  current
                    ? "text-white opacity-100"
                    : "text-white/40 opacity-0 group-hover:opacity-80"
                }`}
              >
                {m.title}
              </span>
              <span
                className={`flex h-6 w-8 items-center justify-center border font-mono text-[10px] transition-all ${
                  current
                    ? "border-white bg-white text-black"
                    : "border-white/20 bg-black/70 text-white/60 group-hover:border-white/60 group-hover:text-white"
                }`}
              >
                {m.code}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => jumpToModule(activeIdx + 1)}
          disabled={activeIdx === MAX_INDEX}
          aria-label="Next module"
          className="glass rounded-full p-1.5 text-white/70 transition-colors hover:text-white disabled:opacity-25"
        >
          <ChevronDown size={14} strokeWidth={1.6} />
        </button>
      </aside>

      {/* Bottom Open CTA */}
      <div className="fixed bottom-7 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3">
        <button
          type="button"
          onClick={() => setOpenModule(activeMod.id)}
          className="inline-flex items-center gap-2 bg-white px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-85"
        >
          Open {activeMod.code} • {activeMod.title}
          <ArrowUpRight size={13} strokeWidth={1.75} />
        </button>
      </div>

      {/* Expanded Interactive Module Workspace Drawer */}
      <AnimatePresence>
        {openedMod && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenModule(null)}
            role="dialog"
            aria-modal="true"
            aria-label={openedMod.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md select-text sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative flex max-h-[86vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/30 bg-black/95 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
                    MODULE {openedMod.code} • {openedMod.tag}
                  </p>
                  <h2 className="display mt-1 text-2xl text-white sm:text-3xl">
                    {openedMod.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenModule(null)}
                  aria-label="Close workspace"
                  className="border border-white/25 p-2 text-white/70 transition-colors hover:border-white hover:text-white"
                >
                  <X size={16} strokeWidth={1.5} />
                </button>
              </div>

              <div className="overflow-y-auto p-6">
                {openedMod.id === "telemetry" && (
                  <div className="space-y-6">
                    <div className="grid gap-4 sm:grid-cols-3">
                      {[
                        ["Active Host", "chsr-d51d0.web.app"],
                        ["Listed Advocates", `${ADVOCATES.length} Verified Rolls`],
                        ["Radar Radius", "10 – 300 KM Live"],
                      ].map(([label, val]) => (
                        <div key={label} className="rounded-xl border border-white/15 bg-white/[0.03] p-4">
                          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                            {label}
                          </p>
                          <p className="mt-2 font-mono text-sm text-white">{val}</p>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-xl border border-hairline p-4">
                      <p className="label-mono mb-3">
                        LIVE EVENT STREAM (CONNECT FIRESTORE FOR REAL-TIME VISITORS)
                      </p>
                      <ul className="space-y-2.5 font-mono text-xs text-white/80">
                        <li className="flex justify-between border-b border-hairline pb-2">
                          <span>GPS_LOCK • Andhra Pradesh (9 nearby advocates)</span>
                          <span className="text-white/45">JUST NOW</span>
                        </li>
                        <li className="flex justify-between border-b border-hairline pb-2">
                          <span>ROUTE_VIEW • /lawyers?nearby=1&amp;radius=300</span>
                          <span className="text-white/45">2m AGO</span>
                        </li>
                        <li className="flex justify-between border-b border-hairline pb-2">
                          <span>LANG_SWITCH • Telugu (te) selected via GPS prompt</span>
                          <span className="text-white/45">6m AGO</span>
                        </li>
                        <li className="flex justify-between">
                          <span>UNSERVED_PING • Hyderabad, Telangana (0 within 300 km)</span>
                          <span className="text-white/45">14m AGO</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}

                {openedMod.id === "analytics" && (
                  <div className="space-y-6">
                    <div>
                      <p className="label-mono mb-4">
                        ADVOCATE COVERAGE BY STATE ({STATE_CONFIGS.length} STATES)
                      </p>
                      <div className="space-y-3">
                        {stateCounts.map((st) => {
                          const pct = Math.round((st.count / ADVOCATES.length) * 100);
                          return (
                            <div key={st.name}>
                              <div className="mb-1 flex justify-between font-mono text-xs">
                                <span className="text-white">{st.name}</span>
                                <span className="text-ash">
                                  {st.count} ({pct}%)
                                </span>
                              </div>
                              <div className="h-1.5 w-full bg-white/10">
                                <div className="h-full bg-white" style={{ width: `${pct}%` }} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div className="border-t border-hairline pt-5">
                      <p className="label-mono mb-3">SUPPORTED LANGUAGES ({LANG_LIST.length})</p>
                      <div className="flex flex-wrap gap-2">
                        {LANG_LIST.map((l) => (
                          <span
                            key={l.code}
                            className="border border-white/20 px-3 py-1.5 font-mono text-[11px] text-white/80"
                          >
                            {l.native} • {l.code.toUpperCase()}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {openedMod.id === "advocates" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-3">
                      <div className="relative flex-1">
                        <Search
                          size={14}
                          strokeWidth={1.5}
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ash"
                        />
                        <input
                          type="text"
                          value={advQuery}
                          onChange={(e) => setAdvQuery(e.target.value)}
                          placeholder="Search name, enrolment no., or district…"
                          className="glass w-full py-2.5 pl-10 pr-4 text-sm text-white outline-none focus:border-white/60"
                        />
                      </div>
                      <select
                        value={advStateFilter}
                        onChange={(e) => setAdvStateFilter(e.target.value)}
                        aria-label="Filter state"
                        className="glass px-3 py-2.5 font-mono text-xs uppercase text-white outline-none"
                      >
                        <option value="All" className="bg-black">
                          All States ({ADVOCATES.length})
                        </option>
                        {STATE_CONFIGS.map((s) => (
                          <option key={s.name} value={s.name} className="bg-black">
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="divide-y divide-white/10 rounded-xl border border-hairline">
                      {filteredAdvocates.map((l) => {
                        const isHidden = Boolean(hiddenIds[l.id]);
                        return (
                          <div
                            key={l.id}
                            className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3 ${
                              isHidden ? "opacity-45" : ""
                            }`}
                          >
                            <div>
                              <p className="text-sm font-medium text-white">{l.lawyerName}</p>
                              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ash">
                                {l.state} • {l.locationDistrict} • {practiceLabel(l) ?? "N/A"} •{" "}
                                {l.enrolmentNumber ?? "Roll unlisted"}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setHiddenIds((prev) => ({ ...prev, [l.id]: !prev[l.id] }))
                              }
                              className="border border-white/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black"
                            >
                              {isHidden ? "Restore" : "Hide"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {openedMod.id === "leads" && (
                  <div className="space-y-3">
                    {leads.map((lead) => (
                      <div
                        key={lead.id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/15 bg-white/[0.02] p-4"
                      >
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                            {lead.id} • {lead.time} • {lead.court}
                          </p>
                          <p className="mt-1 text-base font-medium text-white">{lead.name}</p>
                          <p className="text-xs text-ash">
                            {lead.city}, {lead.state}
                          </p>
                        </div>

                        <div className="flex gap-1.5">
                          {(["New", "Contacted", "Closed"] as const).map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() =>
                                setLeads((prev) =>
                                  prev.map((item) =>
                                    item.id === lead.id ? { ...item, status: st } : item,
                                  ),
                                )
                              }
                              className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                                lead.status === st
                                  ? "border-white bg-white text-black"
                                  : "border-white/25 text-white/60 hover:border-white hover:text-white"
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {openedMod.id === "controls" && (
                  <div className="space-y-4">
                    {[
                      {
                        key: "consultationLive" as const,
                        label: "Book Consultation Live Form",
                        desc: "When off, clicking Book Consultation displays 'Will be available soon'.",
                      },
                      {
                        key: "strictGpsGate" as const,
                        label: "Strict GPS Gate on /lawyers",
                        desc: "Require location permission before revealing advocate cards.",
                      },
                      {
                        key: "topBarNotice" as const,
                        label: "TopBar Broadcast Banner",
                        desc: "Push a custom status announcement across all public routes.",
                      },
                    ].map((row) => (
                      <div
                        key={row.key}
                        className="flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-white/[0.02] p-4"
                      >
                        <div>
                          <p className="text-sm font-medium text-white">{row.label}</p>
                          <p className="mt-0.5 text-xs text-ash">{row.desc}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => updateControls({ [row.key]: !controls[row.key] })}
                          aria-pressed={controls[row.key]}
                          className={`min-w-[74px] border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                            controls[row.key]
                              ? "border-white bg-white text-black"
                              : "border-white/30 text-white/70 hover:border-white"
                          }`}
                        >
                          {controls[row.key] ? "Enabled" : "Off"}
                        </button>
                      </div>
                    ))}

                    <div className="rounded-xl border border-white/15 p-4">
                      <label className="label-mono block">Broadcast Notice Text</label>
                      <input
                        type="text"
                        value={controls.noticeText}
                        onChange={(e) => updateControls({ noticeText: e.target.value })}
                        className="glass mt-2 w-full px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/60"
                      />
                    </div>
                  </div>
                )}

                {openedMod.id === "security" && (
                  <div className="space-y-5">
                    <div className="rounded-xl border border-white/15 bg-white/[0.02] p-4">
                      <p className="label-mono">NEXT STEP TO LOCK PRODUCTION ADMIN</p>
                      <p className="mt-2 text-sm text-ash">
                        Enable Firebase Authentication (Email/Password) and Cloud Firestore in
                        project <span className="font-mono text-white">chsr-d51d0</span> so only
                        your admin UID can read telemetry or mutate live flags.
                      </p>
                    </div>
                    <div className="divide-y divide-white/10 rounded-xl border border-hairline">
                      {AUDIT_ENTRIES.map((e, i) => (
                        <div
                          key={i}
                          className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 font-mono text-xs"
                        >
                          <span className="text-white/90">{e.action}</span>
                          <span className="text-white/45">
                            {e.actor} • {e.ts}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
