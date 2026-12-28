"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <div
        key={`beam-${pathname}`}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[9998] h-[2px] overflow-hidden"
      >
        <div className="chsr-radar-beam h-full w-full bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_16px_rgba(255,255,255,0.85)]" />
      </div>
      <div key={`page-${pathname}`} className="chsr-page-shell">
        {children}
      </div>
    </>
  );
}
