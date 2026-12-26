"use client";

import { MapPin } from "lucide-react";
import { STATE_MAP } from "@/data/states";
import { useLanguage } from "@/components/LanguageProvider";
import type { StateName } from "@/types/lawyer";

interface Props {
  state: StateName;
  selected: string | null;
  onSelect: (place: string) => void;
}

export function RegionSelector({ state, selected, onSelect }: Props) {
  const { t } = useLanguage();
  const cfg = STATE_MAP[state];
  if (!cfg) return null;

  const isDistrict = cfg.placeKind === "district";
  const label = (d: string) => cfg.cityLabels?.[d] ?? d;
  const placeholder = t.region.moreCities[state] ?? cfg.dropdownPlaceholder;

  return (
    <div>
      <p className="label-mono mb-3 flex items-center gap-2">
        <MapPin size={12} strokeWidth={1.5} />{" "}
        {isDistrict ? t.region.chooseDistrict : t.region.chooseCity}
      </p>
      <div className="mb-3 flex flex-wrap gap-2">
        {cfg.keyHubs.map((d) => {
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
              {label(d)}
            </button>
          );
        })}
      </div>
      <select
        value={selected && cfg.cityNames.includes(selected) ? selected : ""}
        onChange={(e) => e.target.value && onSelect(e.target.value)}
        aria-label={`Select a ${isDistrict ? "district" : "city"} in ${state}`}
        className="glass w-full px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white outline-none focus:border-white/60"
      >
        <option value="" className="bg-black">
          {placeholder}
        </option>
        {cfg.cityNames.map((d) => (
          <option key={d} value={d} className="bg-black">
            {label(d)}
          </option>
        ))}
      </select>
    </div>
  );
}
