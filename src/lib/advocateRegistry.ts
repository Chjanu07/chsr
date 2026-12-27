"use client";

import { useEffect, useMemo, useState } from "react";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  setDoc,
  writeBatch,
} from "firebase/firestore";
import { ADVOCATES } from "@/data/advocates";
import { getDb, isFirestoreConfigured } from "@/lib/firebase";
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
  {
    ts: "LIVE",
    actor: "SYSTEM",
    action: isFirestoreConfigured
      ? "Cloud Firestore global live sync active"
      : "Local browser sync active (add NEXT_PUBLIC_FIREBASE_* to sync globally)",
  },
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

function writeLocalRegistry(next: LiveRegistryState): void {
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
  writeLocalRegistry(next);

  const db = getDb();
  if (db) {
    const batch = writeBatch(db);
    for (const l of newLawyers) {
      batch.set(doc(db, "advocates_live", l.id), { ...l, _addedAt: Date.now() });
    }
    batch.set(doc(db, "admin_meta", "audit_latest"), entry);
    void batch.commit().catch((err) => console.error("Firestore batch write failed:", err));
  }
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
  writeLocalRegistry(next);

  const db = getDb();
  if (db) {
    void deleteDoc(doc(db, "advocates_live", id)).catch((err) =>
      console.error("Firestore delete failed:", err),
    );
  }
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
  writeLocalRegistry(next);

  const db = getDb();
  if (db) {
    void setDoc(doc(db, "admin_meta", "hidden_ids"), { ids: hiddenIds }).catch((err) =>
      console.error("Firestore hidden_ids update failed:", err),
    );
  }
  return next;
}

export function useLiveRegistry() {
  const [state, setState] = useState<LiveRegistryState>(EMPTY_STATE);

  useEffect(() => {
    const syncLocal = () => setState(readRegistry());
    syncLocal();
    window.addEventListener(UPDATE_EVENT, syncLocal);
    window.addEventListener("storage", syncLocal);

    const db = getDb();
    let unsubAdv: (() => void) | undefined;
    let unsubHidden: (() => void) | undefined;

    if (db) {
      unsubAdv = onSnapshot(
        collection(db, "advocates_live"),
        (snap) => {
          const remoteAdded = snap.docs.map((d) => d.data() as Lawyer);
          setState((prev) => ({ ...prev, added: remoteAdded }));
        },
        (err) => console.error("Firestore advocates_live listener error:", err),
      );

      unsubHidden = onSnapshot(
        doc(db, "admin_meta", "hidden_ids"),
        (snap) => {
          const ids = snap.exists() && Array.isArray(snap.data()?.ids) ? (snap.data().ids as string[]) : [];
          setState((prev) => ({ ...prev, hiddenIds: ids }));
        },
        (err) => console.error("Firestore hidden_ids listener error:", err),
      );
    }

    return () => {
      window.removeEventListener(UPDATE_EVENT, syncLocal);
      window.removeEventListener("storage", syncLocal);
      unsubAdv?.();
      unsubHidden?.();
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
    isCloudSynced: isFirestoreConfigured,
  };
}

export function useLiveAdvocates(): Lawyer[] {
  return useLiveRegistry().visibleAdvocates;
}
