"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { FPSIndicator } from "@/components/FPSIndicator";
import { usePerf } from "@/components/AdaptiveFPSProvider";
import { SITE } from "@/lib/config";

export function Footer() {
  const { showHud, toggleHud } = usePerf();
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  // Shift + F toggles the performance HUD (hidden by default)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.shiftKey && e.key.toLowerCase() === "f") toggleHud();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleHud]);

  return (
    <footer id="contact" className="border-t border-hairline bg-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ash">
            A next-generation advocate radar for Uttar Pradesh and Maharashtra. Find representation
            within your radius.
          </p>
        </div>

        <div>
          <p className="label-mono mb-4 text-white">CONTACT</p>
          <ul className="space-y-2 text-sm text-ash">
            <li>{SITE.office}</li>
            <li>
              <a href={`tel:+${SITE.phoneRaw}`} className="transition-colors hover:text-white">
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-white">
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="label-mono mb-4 text-white">EXPLORE</p>
          <ul className="space-y-2 text-sm text-ash">
            <li><a href="#radar" className="transition-colors hover:text-white">Radar</a></li>
            <li><a href="#courts" className="transition-colors hover:text-white">Courts</a></li>
            <li><a href="#directory" className="transition-colors hover:text-white">Directory</a></li>
            <li><a href="/practice-tiers" className="transition-colors hover:text-white">Practice tiers</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-hairline">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-5 md:flex-row md:items-center md:justify-between">
          <p className="label-mono">
            © {year ?? ""} CH &amp; SR LLP • Listings from public rolls • not endorsements or legal advice
          </p>
          {showHud && <FPSIndicator />}
        </div>
      </div>
    
      <div className="border-t border-hairline">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
            CH &amp; SR LLP • LEGAL INFORMATION DIRECTORY
          </span>
          <Link
            href="/terms"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Terms &amp; Conditions →
          </Link>
        </div>
      </div>
    </footer>
  );
}
