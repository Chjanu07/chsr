import type { Coordinates, CourtType, Lawyer, StateName } from "@/types/lawyer";
import { STATE_MAP } from "@/data/states";

/** One advocate as a compact row. null = not in the sheet -> UI shows "Available soon" */
export type Row = [
  name: string,
  years: number | string | null,
  enrolmentYear: number | null,
  court: string,
  enrolmentNo: string | null,
  district: string,
  notes: string | null,
  source: string,
  locality?: string | null,
];

export function build(row: Row, id: string, state: StateName): Lawyer {
  const [name, years, enrolmentYear, court, enrolmentNo, district, notes, source, locality = null] =
    row;

  const courtType: CourtType =
    court.includes("Supreme") && court.includes("High Court")
      ? "High Court / Supreme Court"
      : court.includes("Supreme")
        ? "Supreme Court"
        : court.includes("District") && (court.includes("High Court") || court.includes("HC"))
          ? "District Court / High Court"
          : court.startsWith("District")
            ? "District Court"
            : "High Court";

  const cfg = STATE_MAP[state];
  const hasHighCourt = courtType !== "District Court" && courtType !== "Supreme Court";
  const coordinates: Coordinates | null =
    (hasHighCourt ? cfg?.benches[district] : undefined) ?? (cfg ? cfg.coordsFor(district) : null);

  return {
    id,
    state,
    lawyerName: name,
    yearsOfPractice: years,
    enrolmentYear,
    courtType,
    courtBenchDetail: court,
    enrolmentNumber: enrolmentNo,
    locationDistrict: district,
    locality,
    coordinates,
    designationNotes: notes,
    source,
    officialSource:
      /^(AHC|BHC|CHC|PHC|RHC|APHC|BCAP|KHC|KSBC|BCI|MPHC|SBCMP|SC Collegium)/.test(source) ||
      source.includes("Bar Council") ||
      source.includes("BSBC") ||
      source.includes("CHC panel") ||
      source.includes("Law Dept") ||
      source.includes("DSNLU") ||
      source.includes("NLSIU"),
  };
}
