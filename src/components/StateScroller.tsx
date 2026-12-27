"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface StateScrollerItem {
  value: string;
  label: string;
  count: number;
  active: boolean;
  isGps?: boolean;
  soon?: boolean;
}

interface Props {
  items: StateScrollerItem[];
  onSelect: (value: string) => void;
}

export function StateScroller({ items, onSelect }: Props) {
  const railRef = useRef<HTMLDivElement>(null);

  // Convert vertical trackpad/mouse wheel over the rail into smooth horizontal scrolling
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  // Auto-center the active state button when changed
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const activeBtn = el.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [items]);

  const nudge = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 280, behavior: "smooth" });
  };

  return (
    <div className="relative flex items-center gap-2">
      <button
        type="button"
        onClick={() => nudge(-1)}
        aria-label="Scroll states left"
        className="glass shrink-0 rounded-full p-2 text-white/70 transition-colors hover:border-white hover:text-white"
      >
        <ChevronLeft size={14} strokeWidth={1.6} />
      </button>

      <div
        ref={railRef}
        className="flex flex-1 gap-2 overflow-x-auto scroll-smooth py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => onSelect(item.value)}
            aria-pressed={item.active}
            className={`shrink-0 whitespace-nowrap border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${
              item.active
                ? "border-white bg-white text-black"
                : item.soon
                  ? "border-white/15 text-white/40 hover:border-white/45 hover:text-white/75"
                  : "border-white/25 text-white/80 hover:border-white hover:text-white"
            }`}
          >
            {item.label}
            <span className="ml-1.5 opacity-65">
              {item.soon ? "• Soon" : `(${item.count})`}
            </span>
            {item.isGps ? " •" : ""}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => nudge(1)}
        aria-label="Scroll states right"
        className="glass shrink-0 rounded-full p-2 text-white/70 transition-colors hover:border-white hover:text-white"
      >
        <ChevronRight size={14} strokeWidth={1.6} />
      </button>
    </div>
  );
}
