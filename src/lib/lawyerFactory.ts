import { ADVOCATES } from "@/data/advocates";
import { STATE_MAP } from "@/data/states";
import type { Coordinates, CourtTier, Lawyer, StateName } from "@/types/lawyer";

export interface NormalizedAdvocateInput {
  id: string;
  lawyerName: string;
  enrolmentNumber: string;
  enrolmentYear: number;
  courtTier: CourtTier;
  courtName: string;
  state: StateName;
  locationDistrict: string;
  locationDetail: string;
  designation: string;
  source: string;
  phone?: string;
  email?: string;
}

function resolveCoords(state: StateName, district: string): Coordinates | null {
  const cfg = STATE_MAP[state];
  if (!cfg?.cities) return null;
  const target = district.trim().toLowerCase();
  for (const [city, coords] of Object.entries(cfg.cities)) {
    const label = (cfg.cityLabels?.[city] ?? city).toLowerCase();
    if (city.toLowerCase() === target || label === target || label.includes(target) || target.includes(city.toLowerCase())) {
      return coords;
    }
  }
  return null;
}

export function buildLawyerRecord(input: NormalizedAdvocateInput): Lawyer {
  const rec: Record<string, unknown> = { ...(ADVOCATES[0] as unknown as Record<string, unknown>) };
  const resolvedCoords = resolveCoords(input.state, input.locationDistrict);
  rec.id = input.id;
  rec["state"] = input.state;
  rec["lawyerName"] = input.lawyerName;
  rec["yearsOfPractice"] = Math.max(0, new Date().getFullYear() - input.enrolmentYear);
  rec["enrolmentYear"] = input.enrolmentYear;
  rec["courtType"] = input.courtName;
  rec["courtBenchDetail"] = input.courtName;
  rec["enrolmentNumber"] = input.enrolmentNumber;
  rec["locationDistrict"] = input.locationDistrict;
  rec["locality"] = null;
  rec["coordinates"] = resolvedCoords;
  rec["designationNotes"] = input.designation;
  rec["source"] = input.source;
  rec["officialSource"] = input.source;
  return rec as unknown as Lawyer;
}
