"use client";

import { MapPin } from "lucide-react";
import { DISTRICT_LABEL, DISTRICT_NAMES, KEY_HUBS } from "@/data/up-districts";

interface Props {
  selected: string | null;
  onSelect: (district: string) => void;
}

export function UPDistrictSelector({ selected, onSelect }: Props) {
  return (
    <div>
      <p className="label-mono mb-3 flex items-center gap-2">
        <MapPin size={12} strokeWidth={1.5} /> Or choose your district
      </p>
      <div className="mb-3 flex flex-wrap gap-2">
        {KEY_HUBS.map((d) => {
          const active = selected === d;
          return (
            <button
              key={d}
              type="button"
              onClick={() => onSelect(d)}
              aria-pressed={active}
              className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                active
                  ? "border-white bg-white text-black"
                  : "border-white/25 text-white/70 hover:border-white hover:text-white"
              }`}
            >
              {DISTRICT_LABEL[d] ?? d}
            </button>
          );
        })}
      </div>
      <select
        value={selected && DISTRICT_NAMES.includes(selected) ? selected : ""}
        onChange={(e) => e.target.value && onSelect(e.target.value)}
        aria-label="Select any of the 75 Uttar Pradesh districts"
        className="glass w-full px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white outline-none focus:border-white/60"
      >
        <option value="" className="bg-black">
          All 75 districts of Uttar Pradesh…
        </option>
        {DISTRICT_NAMES.map((d) => (
          <option key={d} value={d} className="bg-black">
            {DISTRICT_LABEL[d] ?? d}
          </option>
        ))}
      </select>
    </div>
  );
}
