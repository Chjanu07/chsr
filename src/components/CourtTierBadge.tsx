import type { CourtTier } from "@/types/lawyer";

const STYLE: Record<CourtTier, string> = {
  "District Court": "border-white/25 text-white/70",
  "High Court": "border-white/60 text-white",
  "Supreme Court": "border-white bg-white text-black",
};

export function CourtTierBadge({ tier }: { tier: CourtTier }) {
  return (
    <span
      className={`inline-block border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] ${STYLE[tier]}`}
    >
      {tier}
    </span>
  );
}
