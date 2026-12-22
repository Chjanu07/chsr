import { SITE } from "@/lib/config";
import type {
  Coordinates,
  CourtTier,
  Lawyer,
  LawyerWithDistance,
  StateName,
} from "@/types/lawyer";

const EARTH_RADIUS_KM = 6371.0088;
const toRad = (deg: number) => (deg * Math.PI) / 180;

/** Great-circle distance in km between two points */
export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(a)));
}

/** Rough non-overlapping bounding boxes, used only to detect which state a live location is in */
export const UP_BOUNDS = { minLat: 23.8, maxLat: 30.5, minLng: 77.0, maxLng: 84.7 };
export const MH_BOUNDS = { minLat: 15.6, maxLat: 22.1, minLng: 72.6, maxLng: 80.9 };
export const WB_BOUNDS = { minLat: 21.5, maxLat: 27.3, minLng: 85.8, maxLng: 89.9 };

type Bounds = typeof UP_BOUNDS;
const inside = (c: Coordinates, b: Bounds) =>
  c.lat >= b.minLat && c.lat <= b.maxLat && c.lng >= b.minLng && c.lng <= b.maxLng;

export function isInsideUP(c: Coordinates): boolean {
  return inside(c, UP_BOUNDS);
}

export function stateOf(c: Coordinates): StateName | null {
  if (inside(c, UP_BOUNDS)) return "Uttar Pradesh";
  if (inside(c, MH_BOUNDS)) return "Maharashtra";
  if (inside(c, WB_BOUNDS)) return "West Bengal";
  return null;
}

export function withDistance(lawyers: Lawyer[], origin: Coordinates): LawyerWithDistance[] {
  return lawyers.map((l) => ({
    ...l,
    distanceKm: l.coordinates
      ? Math.round(
          haversineKm(origin.lat, origin.lng, l.coordinates.lat, l.coordinates.lng) * 10,
        ) / 10
      : null,
  }));
}

/** Numeric years of practice (0 when unknown) */
export function practiceYears(l: Lawyer): number {
  if (l.enrolmentYear) return SITE.dataYear - l.enrolmentYear;
  if (typeof l.yearsOfPractice === "number") return l.yearsOfPractice;
  if (typeof l.yearsOfPractice === "string") {
    const n = parseInt(l.yearsOfPractice, 10);
    return Number.isFinite(n) ? n : 0;
  }
  return 0;
}

/** Display label, or null when unknown (UI then shows "Available soon") */
export function practiceLabel(l: Lawyer): string | null {
  if (l.enrolmentYear) return `${SITE.dataYear - l.enrolmentYear} Years`;
  if (l.yearsOfPractice === null || l.yearsOfPractice === "") return null;
  return `${l.yearsOfPractice} Years`;
}

/** Which court tiers an advocate appears under */
export function tiersOf(l: Lawyer): CourtTier[] {
  if (l.courtType === "High Court / Supreme Court") return ["High Court", "Supreme Court"];
  if (l.courtType === "District Court / High Court") return ["District Court", "High Court"];
  return [l.courtType];
}

/** e.g. "Prayagraj Bench", "Mumbai Principal Seat", "Kolkata Principal Seat" */
export function benchLabel(l: Lawyer): string | null {
  if (!l.coordinates) return null;
  if (l.courtType === "District Court") return `${l.locationDistrict} District Court`;
  if (l.courtType === "Supreme Court") return "Supreme Court of India";
  if (l.state === "Uttar Pradesh") {
    if (l.locationDistrict === "Prayagraj") return "Prayagraj Bench";
    if (l.locationDistrict === "Lucknow") return "Lucknow Bench";
    return l.locationDistrict;
  }
  if (l.state === "Maharashtra") {
    if (l.locationDistrict === "Mumbai") return "Mumbai Principal Seat";
    if (l.locationDistrict === "Nagpur") return "Nagpur Bench";
    if (l.locationDistrict === "Aurangabad") return "Aurangabad Bench";
    return l.locationDistrict;
  }
  if (l.locationDistrict === "Kolkata") return "Kolkata Principal Seat";
  if (l.locationDistrict === "Jalpaiguri") return "Jalpaiguri Circuit Bench";
  return l.locationDistrict;
}
