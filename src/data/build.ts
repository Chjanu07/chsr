import type { Coordinates, CourtType, Lawyer, StateName } from "@/types/lawyer";
import { HC_BENCHES, coordsFor } from "@/data/up-districts";
import { MH_BENCHES, mhCoordsFor } from "@/data/mh-cities";
import { WB_BENCHES, wbCoordsFor } from "@/data/wb-cities";
import { BR_BENCHES, brCoordsFor } from "@/data/br-cities";
import { RJ_BENCHES, rjCoordsFor } from "@/data/rj-cities";
import { AP_BENCHES, apCoordsFor } from "@/data/ap-cities";
import { KA_BENCHES, kaCoordsFor } from "@/data/ka-cities";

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
        : court.includes("District") && court.includes("High Court")
          ? "District Court / High Court"
          : court.startsWith("District")
            ? "District Court"
            : "High Court";

  const hasHighCourt = courtType !== "District Court" && courtType !== "Supreme Court";
  let coordinates: Coordinates | null;
  if (state === "Uttar Pradesh") {
    if (hasHighCourt && district === "Prayagraj") coordinates = HC_BENCHES["Allahabad High Court (Prayagraj)"];
    else if (hasHighCourt && district === "Lucknow") coordinates = HC_BENCHES["Allahabad High Court (Lucknow Bench)"];
    else coordinates = coordsFor(district);
  } else if (state === "Maharashtra") {
    if (hasHighCourt && district === "Mumbai") coordinates = MH_BENCHES["Bombay High Court (Mumbai)"];
    else if (hasHighCourt && district === "Nagpur") coordinates = MH_BENCHES["Bombay High Court (Nagpur Bench)"];
    else if (hasHighCourt && district === "Aurangabad") coordinates = MH_BENCHES["Bombay High Court (Aurangabad Bench)"];
    else coordinates = mhCoordsFor(district);
  } else if (state === "West Bengal") {
    if (hasHighCourt && district === "Kolkata") coordinates = WB_BENCHES["Calcutta High Court (Kolkata)"];
    else if (hasHighCourt && district === "Jalpaiguri") coordinates = WB_BENCHES["Calcutta High Court (Jalpaiguri Circuit Bench)"];
    else coordinates = wbCoordsFor(district);
  } else if (state === "Bihar") {
    if (hasHighCourt && district === "Patna") coordinates = BR_BENCHES["Patna High Court (Patna)"];
    else coordinates = brCoordsFor(district);
  } else if (state === "Rajasthan") {
    if (hasHighCourt && district === "Jodhpur") coordinates = RJ_BENCHES["Rajasthan High Court (Jodhpur)"];
    else if (hasHighCourt && district === "Jaipur") coordinates = RJ_BENCHES["Rajasthan High Court (Jaipur Bench)"];
    else coordinates = rjCoordsFor(district);
  } else if (state === "Andhra Pradesh") {
    if (hasHighCourt && district === "Amaravati") coordinates = AP_BENCHES["High Court of Andhra Pradesh (Amaravati)"];
    else coordinates = apCoordsFor(district);
  } else {
    if (hasHighCourt && district === "Bengaluru") coordinates = KA_BENCHES["High Court of Karnataka (Bengaluru)"];
    else if (hasHighCourt && district === "Dharwad") coordinates = KA_BENCHES["High Court of Karnataka (Dharwad Bench)"];
    else if (hasHighCourt && district === "Kalaburagi") coordinates = KA_BENCHES["High Court of Karnataka (Kalaburagi Bench)"];
    else coordinates = kaCoordsFor(district);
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
    officialSource:
      /^(AHC|BHC|CHC|PHC|RHC|APHC|BCAP|KHC|KSBC|BCI)/.test(source) ||
      source.includes("Bar Council") ||
      source.includes("BSBC") ||
      source.includes("CHC panel") ||
      source.includes("Bihar Law Dept") ||
      source.includes("DSNLU") ||
      source.includes("NLSIU"),
  };
}
