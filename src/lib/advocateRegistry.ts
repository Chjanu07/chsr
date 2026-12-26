"use client";

import { useEffect, useMemo, useState } from "react";
import { ADVOCATES } from "@/data/advocates";
import type { Lawyer } from "@/types/lawyer";

const STORAGE_KEY = "chsr_live_registry_v1";
const UPDATE_EVENT = "chsr:registry-updated";

export interface AuditLogEntry {
  ts: string;
  actor: "ADMIN" | "INGEST" | "SYSTEM" | "DATA";
  action: string;
}

export interface LiveRegistryState {
  added: Lawyer[];
  hiddenIds: string[];
  audit: AuditLogEntry[];
}

const DEFAULT_AUDIT: AuditLogEntry[] = [
  { ts: "LIVE", actor: "SYSTEM", action: "Smart Excel & Legal Validation Engine initialized" },
  { ts: "LIVE", actor: "ADMIN", action: "Firebase Hosting active on chsr-d51d0.web.app" },
  { ts: "LIVE", actor: "SYSTEM", action: "GPS location gate active on /lawyers directory" },
];

const EMPTY_STATE: LiveRegistryState = {
  added: [],
  hiddenIds: [],
  audit: DEFAULT_AUDIT,
};

function nowStamp(): string {
  return (
    new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }) + " IST"
  );
}

export function readRegistry(): LiveRegistryState {
  if (typeof window === "undefined") return EMPTY_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<LiveRegistryState>;
    return {
      added: Array.isArray(parsed.added) ? parsed.added : [],
      hiddenIds: Array.isArray(parsed.hiddenIds) ? parsed.hiddenIds : [],
      audit: Array.isArray(parsed.audit) && parsed.audit.length ? parsed.audit : DEFAULT_AUDIT,
    };
  } catch {
    return EMPTY_STATE;
  }
}

function writeRegistry(next: LiveRegistryState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {}
  window.dispatchEvent(new Event(UPDATE_EVENT));
}

export function addAdvocatesToWebsite(newLawyers: Lawyer[], reason: string): LiveRegistryState {
  const cur = readRegistry();
  const entry: AuditLogEntry = { ts: nowStamp(), actor: "INGEST", action: reason };
  const next: LiveRegistryState = {
    added: [...newLawyers, ...cur.added],
    hiddenIds: cur.hiddenIds,
    audit: [entry, ...cur.audit].slice(0, 60),
  };
  writeRegistry(next);
  return next;
}

export function removeAddedAdvocate(id: string): LiveRegistryState {
  const cur = readRegistry();
  const target = cur.added.find((l) => l.id === id);
  const entry: AuditLogEntry = {
    ts: nowStamp(),
    actor: "ADMIN",
    action: `Removed admin-added advocate: ${target?.lawyerName ?? id}`,
  };
  const next: LiveRegistryState = {
    added: cur.added.filter((l) => l.id !== id),
    hiddenIds: cur.hiddenIds.filter((h) => h !== id),
    audit: [entry, ...cur.audit].slice(0, 60),
  };
  writeRegistry(next);
  return next;
}

export function toggleAdvocateVisibility(id: string, name: string): LiveRegistryState {
  const cur = readRegistry();
  const isHidden = cur.hiddenIds.includes(id);
  const hiddenIds = isHidden ? cur.hiddenIds.filter((h) => h !== id) : [...cur.hiddenIds, id];
  const entry: AuditLogEntry = {
    ts: nowStamp(),
    actor: "ADMIN",
    action: `${isHidden ? "Restored" : "Hid"} advocate listing: ${name}`,
  };
  const next: LiveRegistryState = {
    added: cur.added,
    hiddenIds,
    audit: [entry, ...cur.audit].slice(0, 60),
  };
  writeRegistry(next);
  return next;
}

export function useLiveRegistry() {
  const [state, setState] = useState<LiveRegistryState>(EMPTY_STATE);

  useEffect(() => {
    const sync = () => setState(readRegistry());
    sync();
    window.addEventListener(UPDATE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(UPDATE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const allAdvocates = useMemo(() => [...state.added, ...ADVOCATES], [state.added]);

  const visibleAdvocates = useMemo(() => {
    if (state.hiddenIds.length === 0) return allAdvocates;
    const hidden = new Set(state.hiddenIds);
    return allAdvocates.filter((l) => !hidden.has(l.id));
  }, [allAdvocates, state.hiddenIds]);

  return {
    allAdvocates,
    visibleAdvocates,
    addedAdvocates: state.added,
    hiddenIds: state.hiddenIds,
    audit: state.audit,
  };
}

export function useLiveAdvocates(): Lawyer[] {
  return useLiveRegistry().visibleAdvocates;
}
