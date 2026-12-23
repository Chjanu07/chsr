"use client";

import { MapPin } from "lucide-react";
import { DISTRICT_LABEL, DISTRICT_NAMES, KEY_HUBS } from "@/data/up-districts";
import { MH_CITY_NAMES, MH_KEY_HUBS } from "@/data/mh-cities";
import { WB_CITY_NAMES, WB_KEY_HUBS } from "@/data/wb-cities";
import { BR_CITY_NAMES, BR_KEY_HUBS } from "@/data/br-cities";
import { RJ_CITY_NAMES, RJ_KEY_HUBS } from "@/data/rj-cities";
import { AP_CITY_NAMES, AP_KEY_HUBS } from "@/data/ap-cities";
import { KA_CITY_NAMES, KA_KEY_HUBS } from "@/data/ka-cities";
import { useLanguage } from "@/components/LanguageProvider";
import type { StateName } from "@/types/lawyer";

interface Props {
  state: StateName;
  selected: string | null;
  onSelect: (place: string) => void;
}

export function RegionSelector({ state, selected, onSelect }: Props) {
  const { t } = useLanguage();
  const isUP = state === "Uttar Pradesh";
  const isMH = state === "Maharashtra";
  const isWB = state === "West Bengal";
  const isBR = state === "Bihar";
  const isRJ = state === "Rajasthan";
  const isAP = state === "Andhra Pradesh";
  const hubs: readonly string[] = isUP
    ? KEY_HUBS
    : isMH
      ? MH_KEY_HUBS
      : isWB
        ? WB_KEY_HUBS
        : isBR
          ? BR_KEY_HUBS
          : isRJ
            ? RJ_KEY_HUBS
            : isAP
              ? AP_KEY_HUBS
              : KA_KEY_HUBS;
  const all: string[] = isUP
    ? DISTRICT_NAMES
    : isMH
      ? MH_CITY_NAMES
      : isWB
        ? WB_CITY_NAMES
        : isBR
          ? BR_CITY_NAMES
          : isRJ
            ? RJ_CITY_NAMES
            : isAP
              ? AP_CITY_NAMES
              : KA_CITY_NAMES;
  const label = (d: string) => (isUP ? (DISTRICT_LABEL[d] ?? d) : d);

  return (
    <div>
      <p className="label-mono mb-3 flex items-center gap-2">
        <MapPin size={12} strokeWidth={1.5} />{" "}
        {isUP ? t.region.chooseDistrict : t.region.chooseCity}
      </p>
      <div className="mb-3 flex flex-wrap gap-2">
        {hubs.map((d) => {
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
        value={selected && all.includes(selected) ? selected : ""}
        onChange={(e) => e.target.value && onSelect(e.target.value)}
        aria-label={
          isUP
            ? "Select any of the 75 Uttar Pradesh districts"
            : isMH
              ? "Select a Maharashtra city"
              : isWB
                ? "Select a West Bengal city"
                : isBR
                  ? "Select a Bihar city"
                  : isRJ
                    ? "Select a Rajasthan city"
                    : isAP
                      ? "Select an Andhra Pradesh city"
                      : "Select a Karnataka city"
        }
        className="glass w-full px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-white outline-none focus:border-white/60"
      >
        <option value="" className="bg-black">
          {isUP
            ? t.region.allUP
            : isMH
              ? t.region.moreMH
              : isWB
                ? t.region.moreWB
                : isBR
                  ? t.region.moreBR
                  : isRJ
                    ? t.region.moreRJ
                    : isAP
                      ? t.region.moreAP
                      : t.region.moreKA}
        </option>
        {all.map((d) => (
          <option key={d} value={d} className="bg-black">
            {label(d)}
          </option>
        ))}
      </select>
    </div>
  );
}
