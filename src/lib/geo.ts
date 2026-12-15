import { SITE } from "@/lib/config";
import type {
  Coordinates,
  CourtTier,
  Lawyer,
  LawyerWithDistance,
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

/** Rough bounding box of Uttar Pradesh, used to validate a live location */
export const UP_BOUNDS = { minLat: 23.8, maxLat: 30.5, minLng: 77.0, maxLng: 84.7 };

export function isInsideUP(c: Coordinates): boolean {
  return (
    c.lat >= UP_BOUNDS.minLat && c.lat <= UP_BOUNDS.maxLat &&
    c.lng >= UP_BOUNDS.minLng && c.lng <= UP_BOUNDS.maxLng
  );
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
  return [l.courtType];
}

/** e.g. "Prayagraj Bench", "Lucknow Bench", "Lucknow District Court" */
export function benchLabel(l: Lawyer): string | null {
  if (!l.coordinates) return null;
  if (l.courtType === "District Court") return `${l.locationDistrict} District Court`;
  if (l.locationDistrict === "Prayagraj") return "Prayagraj Bench";
  if (l.locationDistrict === "Lucknow") return "Lucknow Bench";
  return l.locationDistrict;
}
