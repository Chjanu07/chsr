"use client";

import { LifeBuoy } from "lucide-react";

export function HelpDeskTrigger() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("chsr:open-helpdesk"))}
      className="glass inline-flex items-center gap-1.5 border border-white/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 transition-colors hover:border-white hover:text-white"
    >
      <LifeBuoy size={12} strokeWidth={1.6} />
      <span>Help Desk</span>
    </button>
  );
}
