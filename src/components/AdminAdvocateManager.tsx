"use client";

import { useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { STATE_CONFIGS, STATE_NAMES } from "@/data/states";
import { practiceLabel } from "@/lib/geo";
import {
  parseArbitraryWorkbook,
  validateAdvocateRow,
  type WorkbookIngestReport,
} from "@/lib/advocateIngest";
import {
  addAdvocatesToWebsite,
  removeAddedAdvocate,
  toggleAdvocateVisibility,
  useLiveRegistry,
} from "@/lib/advocateRegistry";
import type { CourtTier, StateName } from "@/types/lawyer";

type Tab = "excel" | "manual" | "directory";

export function AdminAdvocateManager() {
  const { allAdvocates, addedAdvocates, hiddenIds } = useLiveRegistry();
  const [tab, setTab] = useState<Tab>("excel");

  const [query, setQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("All");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [parsing, setParsing] = useState(false);
  const [parseErr, setParseErr] = useState("");
  const [report, setReport] = useState<WorkbookIngestReport | null>(null);
  const [publishBanner, setPublishBanner] = useState("");

  const [mName, setMName] = useState("");
  const [mEnrol, setMEnrol] = useState("");
  const [mState, setMState] = useState<StateName | "">("");
  const [mDistrict, setMDistrict] = useState("");
  const [mCourtTier, setMCourtTier] = useState<CourtTier>("High Court");
  const [mCourtName, setMCourtName] = useState("");
  const [mYear, setMYear] = useState("");
  const [mDesignation, setMDesignation] = useState("");
  const [mSource, setMSource] = useState("Admin Manual Entry");
  const [manualSuccess, setManualSuccess] = useState("");

  const addedIdSet = useMemo(() => new Set(addedAdvocates.map((l) => l.id)), [addedAdvocates]);
  const hiddenSet = useMemo(() => new Set(hiddenIds), [hiddenIds]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allAdvocates
      .filter((l) => {
        if (stateFilter !== "All" && l.state !== stateFilter) return false;
        if (!q) return true;
        return (
          l.lawyerName.toLowerCase().includes(q) ||
          (l.enrolmentNumber ?? "").toLowerCase().includes(q) ||
          l.locationDistrict.toLowerCase().includes(q) ||
          l.state.toLowerCase().includes(q)
        );
      })
      .slice(0, 30);
  }, [allAdvocates, query, stateFilter]);

  const handleFile = async (file: File) => {
    setParsing(true);
    setParseErr("");
    setPublishBanner("");
    setReport(null);
    try {
      const res = await parseArbitraryWorkbook(file, allAdvocates);
      setReport(res);
    } catch (e) {
      setParseErr(e instanceof Error ? e.message : "Could not read file. Upload .xlsx, .xls, or .csv.");
    } finally {
      setParsing(false);
    }
  };

  const publishValidExcel = () => {
    if (!report || report.validRows.length === 0) return;
    const toAdd = report.validRows
      .map((r) => r.lawyer)
      .filter((l): l is NonNullable<typeof l> => Boolean(l));
    addAdvocatesToWebsite(
      toAdd,
      `Imported ${toAdd.length} verified advocate(s) from "${report.fileName}" (${report.invalidRows.length} rejected)`,
    );
    setPublishBanner(
      `Published ${toAdd.length} advocate${toAdd.length === 1 ? "" : "s"} live to the website!`,
    );
    setReport(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const manualValidation = useMemo(() => {
    if (!mName.trim() && !mEnrol.trim() && !mDistrict.trim()) return null;

    const existingEnrols = new Set<string>();
    const existingNameState = new Set<string>();
    for (const l of allAdvocates) {
      if (l.enrolmentNumber) existingEnrols.add(l.enrolmentNumber.replace(/\s/g, "").toLowerCase());
      existingNameState.add(`${l.lawyerName.toLowerCase()}::${l.state.toLowerCase()}`);
    }

    return validateAdvocateRow(
      {
        rowIndex: 1,
        sheetName: "Manual",
        lawyerName: mName,
        enrolmentNumber: mEnrol,
        court: mCourtName.trim() || mCourtTier,
        state: mState,
        district: mDistrict,
        yearOrExp: mYear,
        designation: mDesignation,
        source: mSource,
      },
      existingEnrols,
      existingNameState,
    );
  }, [allAdvocates, mCourtName, mCourtTier, mDesignation, mDistrict, mEnrol, mName, mSource, mState, mYear]);

  const submitManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualValidation?.valid || !manualValidation.lawyer) return;
    addAdvocatesToWebsite(
      [manualValidation.lawyer],
      `Manually added ${manualValidation.lawyer.lawyerName} (${manualValidation.lawyer.enrolmentNumber})`,
    );
    setManualSuccess(
      `Added ${manualValidation.lawyer.lawyerName} (${manualValidation.lawyer.enrolmentNumber}) live to ${manualValidation.lawyer.state}!`,
    );
    setMName("");
    setMEnrol("");
    setMDistrict("");
    setMCourtName("");
    setMYear("");
    setMDesignation("");
  };

  const downloadAddedJson = () => {
    const blob = new Blob([JSON.stringify(addedAdvocates, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `chsr-added-advocates-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "excel" as const, label: "Smart Excel / CSV Import", icon: FileSpreadsheet },
            { id: "manual" as const, label: "Manual Entry (Legal Guard)", icon: Plus },
            { id: "directory" as const, label: `Directory (${allAdvocates.length})`, icon: Search },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setPublishBanner("");
                  setManualSuccess("");
                }}
                className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "border-white bg-white text-black"
                    : "border-white/25 text-white/75 hover:border-white hover:text-white"
                }`}
              >
                <Icon size={13} strokeWidth={1.6} />
                {item.label}
              </button>
            );
          })}
        </div>

        {addedAdvocates.length > 0 && (
          <button
            type="button"
            onClick={downloadAddedJson}
            className="inline-flex items-center gap-1.5 border border-white/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/75 transition-colors hover:border-white hover:text-white"
          >
            <Download size={12} strokeWidth={1.5} />
            Export {addedAdvocates.length} Added (JSON)
          </button>
        )}
      </div>

      {tab === "excel" && (
        <div className="space-y-5">
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const f = e.dataTransfer.files?.[0];
              if (f) void handleFile(f);
            }}
            className="rounded-xl border border-dashed border-white/35 bg-white/[0.02] p-7 text-center transition-colors hover:border-white/65"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void handleFile(f);
              }}
            />
            <Upload size={22} strokeWidth={1.5} className="mx-auto text-white/80" />
            <p className="mt-3 text-sm font-medium text-white">
              Drop any Excel (.xlsx / .xls) or CSV file — any column order or layout
            </p>
            <p className="mx-auto mt-1.5 max-w-lg text-xs text-ash">
              Automatically finds headers, infers columns from content, rejects numbers in names,
              validates Bar Council enrolment structure (STATE/NO/YEAR or AOR), blocks duplicates,
              and resolves state &amp; coordinates.
            </p>
            <button
              type="button"
              disabled={parsing}
              onClick={() => fileInputRef.current?.click()}
              className="mt-5 inline-flex items-center gap-2 bg-white px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] text-black transition-opacity hover:opacity-85 disabled:opacity-60"
            >
              <Sparkles size={13} strokeWidth={1.6} />
              {parsing ? "Analyzing workbook…" : "Choose Excel / CSV File"}
            </button>
          </div>

          {parseErr && (
            <p className="rounded-xl border border-white/30 bg-white/[0.04] px-4 py-3 font-mono text-xs text-white">
              {parseErr}
            </p>
          )}

          {publishBanner && (
            <div className="flex items-center gap-3 rounded-xl border border-white/45 bg-white/[0.06] px-4 py-3.5 text-sm text-white">
              <CheckCircle2 size={16} strokeWidth={1.6} className="shrink-0" />
              <span>{publishBanner}</span>
            </div>
          )}

          {report && (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/15 bg-white/[0.03] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">Rows Scanned</p>
                  <p className="display mt-1 text-3xl text-white">{report.totalRowsScanned}</p>
                </div>
                <div className="rounded-xl border border-white/35 bg-white/[0.06] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">Legally Valid</p>
                  <p className="display mt-1 text-3xl text-white">{report.validRows.length}</p>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/[0.02] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">Blocked / Rejected</p>
                  <p className="display mt-1 text-3xl text-ash">{report.invalidRows.length}</p>
                </div>
              </div>

              {report.columnsDetected.map((sheet) => (
                <div key={sheet.sheetName} className="rounded-xl border border-hairline p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/60">
                    AUTO-DETECTED SCHEMA • SHEET &ldquo;{sheet.sheetName}&rdquo;
                    {sheet.inferredWithoutHeaders ? " (INFERRED BY CONTENT)" : ` (HEADER ROW #${sheet.headerRowIndex})`}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {Object.entries(sheet.mapping).map(([field, col]) => (
                      <span key={field} className="border border-white/20 px-2.5 py-1 font-mono text-[10px] text-white/85">
                        {field} ← {col}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              {report.validRows.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/40 bg-white/[0.05] p-4">
                  <p className="text-sm text-white">
                    {report.validRows.length} advocate{report.validRows.length === 1 ? "" : "s"} passed all legal checks.
                  </p>
                  <button
                    type="button"
                    onClick={publishValidExcel}
                    className="bg-white px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] text-black transition-opacity hover:opacity-85"
                  >
                    Publish {report.validRows.length} to Website →
                  </button>
                </div>
              )}

              {report.validRows.length > 0 && (
                <div className="rounded-xl border border-hairline">
                  <div className="border-b border-hairline px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.15em] text-white/70">
                    VALID PREVIEW (UP TO 12 OF {report.validRows.length})
                  </div>
                  <div className="divide-y divide-white/10">
                    {report.validRows.slice(0, 12).map((r) => (
                      <div key={`${r.sheetName}-${r.rowIndex}`} className="px-4 py-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-medium text-white">{r.normalized?.lawyerName}</p>
                          <span className="font-mono text-[10px] uppercase text-white/80">
                            {r.normalized?.enrolmentNumber} • {r.normalized?.courtTier}
                          </span>
                        </div>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ash">
                          Row {r.rowIndex} • {r.normalized?.state} • {r.normalized?.locationDistrict}
                        </p>
                        {r.fixes.length > 0 && (
                          <p className="mt-1 font-mono text-[10px] text-white/55">
                            Auto-cleaned: {r.fixes.join(" | ")}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {report.invalidRows.length > 0 && (
                <div className="rounded-xl border border-white/20">
                  <div className="flex items-center gap-2 border-b border-hairline px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.15em] text-white/70">
                    <AlertTriangle size={12} strokeWidth={1.6} />
                    BLOCKED ROWS ({report.invalidRows.length} FAILED LEGAL VALIDATION)
                  </div>
                  <div className="divide-y divide-white/10">
                    {report.invalidRows.slice(0, 15).map((r) => (
                      <div key={`bad-${r.sheetName}-${r.rowIndex}`} className="px-4 py-3">
                        <p className="font-mono text-[10px] uppercase text-white/60">
                          Row {r.rowIndex} ({r.sheetName}) • Name: &ldquo;{r.raw.lawyerName || "—"}&rdquo; •
                          Roll: &ldquo;{r.raw.enrolmentNumber || "—"}&rdquo;
                        </p>
                        <ul className="mt-1 list-disc pl-4 text-xs text-ash">
                          {r.errors.map((err, i) => (
                            <li key={i}>{err}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {tab === "manual" && (
        <form onSubmit={submitManual} className="space-y-4">
          {manualSuccess && (
            <div className="flex items-center gap-3 rounded-xl border border-white/45 bg-white/[0.06] px-4 py-3 text-sm text-white">
              <CheckCircle2 size={16} strokeWidth={1.6} className="shrink-0" />
              <span>{manualSuccess}</span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-mono block">Advocate Full Name *</label>
              <input
                type="text"
                required
                value={mName}
                onChange={(e) => setMName(e.target.value)}
                placeholder="e.g. G.L.V. Ramana Murthy (no numbers)"
                className="glass mt-1.5 w-full px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/60"
              />
            </div>

            <div>
              <label className="label-mono block">Bar Council Enrolment / Practice No. *</label>
              <input
                type="text"
                required
                value={mEnrol}
                onChange={(e) => setMEnrol(e.target.value)}
                placeholder="e.g. AP/279/1974 or UP/4521/2018 or AOR/1234"
                className="glass mt-1.5 w-full px-3.5 py-2.5 font-mono text-sm uppercase text-white outline-none focus:border-white/60"
              />
            </div>

            <div>
              <label className="label-mono block">State (auto-detected from roll if blank)</label>
              <select
                value={mState}
                onChange={(e) => setMState(e.target.value as StateName | "")}
                className="glass mt-1.5 w-full px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/60"
              >
                <option value="" className="bg-black">Auto-detect from enrolment / city</option>
                {STATE_NAMES.map((st) => (
                  <option key={st} value={st} className="bg-black">{st}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="label-mono block">District / City</label>
              <input
                type="text"
                value={mDistrict}
                onChange={(e) => setMDistrict(e.target.value)}
                placeholder="e.g. Visakhapatnam, Lucknow, Pune"
                className="glass mt-1.5 w-full px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/60"
              />
            </div>

            <div>
              <label className="label-mono block">Court Level</label>
              <select
                value={mCourtTier}
                onChange={(e) => setMCourtTier(e.target.value as CourtTier)}
                className="glass mt-1.5 w-full px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/60"
              >
                <option value="District Court" className="bg-black">District Court</option>
                <option value="High Court" className="bg-black">High Court</option>
                <option value="Supreme Court" className="bg-black">Supreme Court</option>
              </select>
            </div>

            <div>
              <label className="label-mono block">Court Name (optional)</label>
              <input
                type="text"
                value={mCourtName}
                onChange={(e) => setMCourtName(e.target.value)}
                placeholder="Auto-filled from state High Court if blank"
                className="glass mt-1.5 w-full px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/60"
              />
            </div>

            <div>
              <label className="label-mono block">Enrolment Year or Experience (optional)</label>
              <input
                type="text"
                value={mYear}
                onChange={(e) => setMYear(e.target.value)}
                placeholder="Auto-extracted from enrolment no."
                className="glass mt-1.5 w-full px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/60"
              />
            </div>

            <div>
              <label className="label-mono block">Designation / Standing</label>
              <input
                type="text"
                value={mDesignation}
                onChange={(e) => setMDesignation(e.target.value)}
                placeholder="e.g. Verified Practising Advocate"
                className="glass mt-1.5 w-full px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/60"
              />
            </div>
          </div>

          <div>
            <label className="label-mono block">Verification Source</label>
            <input
              type="text"
              value={mSource}
              onChange={(e) => setMSource(e.target.value)}
              className="glass mt-1.5 w-full px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/60"
            />
          </div>

          {manualValidation && (
            <div
              className={`rounded-xl border p-4 ${
                manualValidation.valid ? "border-white/40 bg-white/[0.05]" : "border-white/20 bg-white/[0.02]"
              }`}
            >
              {manualValidation.valid ? (
                <div className="space-y-1">
                  <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white">
                    <CheckCircle2 size={14} strokeWidth={1.6} />
                    PASSES ALL LEGAL CHECKS
                  </p>
                  <p className="font-mono text-xs text-ash">
                    Will publish as: {manualValidation.normalized?.lawyerName} •{" "}
                    {manualValidation.normalized?.enrolmentNumber} •{" "}
                    {manualValidation.normalized?.state} ({manualValidation.normalized?.locationDistrict})
                  </p>
                </div>
              ) : (
                <div>
                  <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/80">
                    <AlertTriangle size={14} strokeWidth={1.6} />
                    LEGAL VALIDATION BLOCKED
                  </p>
                  <ul className="mt-1.5 list-disc pl-5 text-xs text-ash">
                    {manualValidation.errors.map((err, i) => (
                      <li key={i}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={!manualValidation?.valid}
            className="bg-white px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-35"
          >
            Add Verified Advocate to Website →
          </button>
        </form>
      )}

      {tab === "directory" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1">
              <Search
                size={14}
                strokeWidth={1.5}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ash"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, enrolment no., state, or district…"
                className="glass w-full py-2.5 pl-10 pr-4 text-sm text-white outline-none focus:border-white/60"
              />
            </div>
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              aria-label="Filter state"
              className="glass px-3 py-2.5 font-mono text-xs uppercase text-white outline-none"
            >
              <option value="All" className="bg-black">All States ({allAdvocates.length})</option>
              {STATE_CONFIGS.map((s) => (
                <option key={s.name} value={s.name} className="bg-black">{s.name}</option>
              ))}
            </select>
          </div>

          <div className="divide-y divide-white/10 rounded-xl border border-hairline">
            {filtered.map((l) => {
              const isHidden = hiddenSet.has(l.id);
              const isAdded = addedIdSet.has(l.id);
              return (
                <div
                  key={l.id}
                  className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3 ${
                    isHidden ? "opacity-45" : ""
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-medium text-white">{l.lawyerName}</p>
                      {isAdded && (
                        <span className="border border-white/40 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white">
                          Admin Added
                        </span>
                      )}
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ash">
                      {l.state} • {l.locationDistrict} • {practiceLabel(l) ?? "N/A"} •{" "}
                      {l.enrolmentNumber ?? "Roll unlisted"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleAdvocateVisibility(l.id, l.lawyerName)}
                      className="border border-white/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black"
                    >
                      {isHidden ? "Restore" : "Hide"}
                    </button>
                    {isAdded && (
                      <button
                        type="button"
                        onClick={() => removeAddedAdvocate(l.id)}
                        aria-label={`Delete ${l.lawyerName}`}
                        className="border border-white/25 p-1.5 text-white/60 transition-colors hover:border-white hover:text-white"
                      >
                        <Trash2 size={12} strokeWidth={1.5} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
