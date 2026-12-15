"use client";

import type { ReactNode } from "react";

/** Scrolls to the directory and asks it to request the user's location */
export function LocateButton({ className, children }: { className?: string; children: ReactNode }) {
  const onClick = () => {
    document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
    window.dispatchEvent(new Event("chsr:locate"));
  };
  return (
    <button type="button" onClick={onClick} className={className}>
      {children}
    </button>
  );
}
