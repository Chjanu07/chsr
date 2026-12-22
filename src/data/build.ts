import type { Coordinates, CourtType, Lawyer, StateName } from "@/types/lawyer";
import { HC_BENCHES, coordsFor } from "@/data/up-districts";
import { MH_BENCHES, mhCoordsFor } from "@/data/mh-cities";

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

  const courtType: CourtType = court.includes("Supreme")
    ? "High Court / Supreme Court"
    : court === "District / High Court"
      ? "District Court / High Court"
      : court.startsWith("District")
        ? "District Court"
        : "High Court";

  const hasHighCourt = courtType !== "District Court";
  let coordinates: Coordinates | null;
  if (state === "Uttar Pradesh") {
    if (hasHighCourt && district === "Prayagraj") coordinates = HC_BENCHES["Allahabad High Court (Prayagraj)"];
    else if (hasHighCourt && district === "Lucknow") coordinates = HC_BENCHES["Allahabad High Court (Lucknow Bench)"];
    else coordinates = coordsFor(district);
  } else {
    if (hasHighCourt && district === "Mumbai") coordinates = MH_BENCHES["Bombay High Court (Mumbai)"];
    else if (hasHighCourt && district === "Nagpur") coordinates = MH_BENCHES["Bombay High Court (Nagpur Bench)"];
    else if (hasHighCourt && district === "Aurangabad") coordinates = MH_BENCHES["Bombay High Court (Aurangabad Bench)"];
    else coordinates = mhCoordsFor(district);
  }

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
    officialSource: /^(AHC|BHC)/.test(source) || source.includes("Bar Council"),
  };
}
