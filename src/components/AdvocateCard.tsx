"use client";

import { MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { CourtTierBadge } from "@/components/CourtTierBadge";
import { Soon } from "@/components/Soon";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE } from "@/lib/config";
import { benchLabel, practiceLabel, tiersOf } from "@/lib/geo";
import type { LawyerWithDistance } from "@/types/lawyer";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash">{label}</dt>
      <dd className="mt-1 text-sm text-white">{children}</dd>
    </div>
  );
}

export function AdvocateCard({ lawyer }: { lawyer: LawyerWithDistance }) {
  const { t } = useLanguage();
  const tiers = tiersOf(lawyer);
  const years = practiceLabel(lawyer);
  const bench = benchLabel(lawyer);

  const message = encodeURIComponent(
    `Hello ${SITE.name}, I would like a consultation regarding ${lawyer.lawyerName} (${tiers.join(" / ")}).`,
  );

  return (
    <article className="glass-card flex h-full flex-col rounded-2xl p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <span className="border border-white/25 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70">
          {lawyer.officialSource ? t.card.publicRoll : t.card.empanelment}
        </span>
        <div className="flex flex-wrap justify-end gap-1.5">
          {tiers.map((tier) => (
            <CourtTierBadge key={tier} tier={tier} />
          ))}
        </div>
      </div>

      <h3 className="display text-2xl leading-tight">{lawyer.lawyerName}</h3>
      <p className="mt-1 text-sm text-ash">{lawyer.designationNotes ?? <Soon />}</p>

      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white">
        {lawyer.distanceKm !== null ? (
          <>
            {lawyer.distanceKm.toFixed(1)} {t.card.kmAway}
            {bench ? ` • ${bench}` : ""}
          </>
        ) : lawyer.coordinates ? (
          <span className="text-white/50">{t.card.chooseLocationForDist}</span>
        ) : (
          <span className="text-white/50">
            {t.card.exactLocation} <Soon />
          </span>
        )}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-hairline pt-5">
        <Field label={t.card.enrolmentNo}>{lawyer.enrolmentNumber ?? <Soon />}</Field>
        <Field label={t.card.practice}>{years ?? <Soon />}</Field>
        <Field label={t.card.court}>{lawyer.courtBenchDetail}</Field>
        <Field label={t.card.district}>
          {lawyer.locationDistrict === lawyer.state ? (
            <Soon />
          ) : lawyer.locality ? (
            `${lawyer.locationDistrict}, ${lawyer.locality}`
          ) : (
            lawyer.locationDistrict
          )}
        </Field>
      </dl>

      <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
        {t.card.source} {lawyer.source}
      </p>

      <div className="mt-auto flex gap-3 pt-6">
        <a
          href={`https://wa.me/${SITE.phoneRaw}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 border border-white/60 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black"
        >
          <MessageCircle size={14} strokeWidth={1.5} />
          {t.card.requestConsult}
        </a>
        <a
          href={`tel:+${SITE.phoneRaw}`}
          aria-label={`Call ${SITE.name}`}
          className="inline-flex items-center justify-center border border-white/25 px-4 text-white/80 transition-colors hover:border-white hover:text-white"
        >
          <Phone size={14} strokeWidth={1.5} />
        </a>
      </div>
    </article>
  );
}
