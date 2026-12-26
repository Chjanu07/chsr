"use client";

import { useEffect, useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { SITE } from "@/lib/config";
import { useLanguage } from "@/components/LanguageProvider";

export function TopBar() {
  const { t } = useLanguage();
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("chsr_origin")) setLocked(true);
    } catch {}
    const onOrigin = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      setLocked(Boolean(detail));
    };
    window.addEventListener("chsr:origin", onOrigin);
    return () => window.removeEventListener("chsr:origin", onOrigin);
  }, []);

  return (
    <div className="border-b border-hairline bg-black">
      <div className="label-mono mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2">
        <div className="flex items-center gap-6">
          <span className="hidden items-center gap-2 sm:inline-flex">
            <MapPin size={12} strokeWidth={1.5} />
            {SITE.office}
          </span>
          <a
            href={`tel:+${SITE.phoneRaw}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <Phone size={12} strokeWidth={1.5} />
            {SITE.phone}
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="hidden items-center gap-2 transition-colors hover:text-white md:inline-flex"
          >
            <Mail size={12} strokeWidth={1.5} />
            {SITE.email}
          </a>
        </div>
        <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
          </span>
          {locked ? t.topBarStatus.replace("STANDBY", "LOCKED") : t.topBarStatus}
        </span>
      </div>
    </div>
  );
}
