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

/** Rough bounding boxes kept for compatibility */
export const UP_BOUNDS = { minLat: 23.8, maxLat: 30.5, minLng: 77.0, maxLng: 84.7 };
export const MH_BOUNDS = { minLat: 15.6, maxLat: 22.1, minLng: 72.6, maxLng: 80.9 };
export const WB_BOUNDS = { minLat: 21.5, maxLat: 27.3, minLng: 85.8, maxLng: 89.9 };
export const BR_BOUNDS = { minLat: 24.25, maxLat: 27.55, minLng: 83.3, maxLng: 88.25 };
export const RJ_BOUNDS = { minLat: 23.05, maxLat: 30.2, minLng: 69.5, maxLng: 78.2 };
export const AP_BOUNDS = { minLat: 12.6, maxLat: 19.2, minLng: 76.7, maxLng: 84.8 };
export const KA_BOUNDS = { minLat: 11.6, maxLat: 18.5, minLng: 74.05, maxLng: 78.6 };

type Poly = readonly (readonly [number, number])[];

const BR_POLY: Poly = [
  [27.52, 83.85], [27.3, 85.0], [26.6, 87.95], [26.35, 88.2],
  [25.95, 87.95], [25.25, 87.85], [24.55, 87.0], [24.28, 85.2],
  [24.45, 83.32], [25.5, 83.78], [26.0, 84.05], [26.7, 83.95],
];

const WB_POLY: Poly = [
  [27.22, 88.0], [27.15, 88.95], [26.65, 89.88], [26.15, 89.8],
  [25.2, 88.9], [24.0, 88.95], [21.55, 89.1], [21.55, 87.35],
  [22.25, 86.75], [23.15, 85.82], [23.95, 86.75], [24.75, 87.85],
  [25.55, 87.9], [26.15, 88.15], [26.65, 88.0],
];

const RJ_POLY: Poly = [
  [30.18, 73.88], [29.6, 75.0], [28.25, 76.0], [27.95, 76.95],
  [27.45, 77.45], [27.15, 77.6], [26.65, 78.0], [26.4, 77.6],
  [25.2, 76.6], [23.95, 76.2], [23.1, 74.45], [24.1, 73.0],
  [24.6, 71.95], [25.45, 70.9], [26.9, 69.5], [28.0, 70.5],
  [29.1, 72.6],
];

const UP_POLY: Poly = [
  [30.4, 77.55], [29.5, 78.9], [28.9, 80.1], [27.5, 83.85],
  [26.7, 83.95], [26.0, 84.05], [25.5, 83.78], [24.45, 83.32],
  [23.85, 82.8], [24.8, 80.8], [24.2, 78.2], [26.65, 78.0],
  [27.05, 77.65], [27.6, 77.45], [28.35, 77.45], [28.75, 77.3],
  [29.95, 77.15],
];

const MH_POLY: Poly = [
  [22.05, 74.2], [21.7, 77.5], [21.55, 80.6], [19.0, 80.9],
  [18.6, 79.9], [19.5, 77.8], [17.5, 76.9], [16.5, 74.6],
  [15.62, 73.65], [19.0, 72.65], [20.2, 72.7], [21.3, 73.6],
];

const AP_POLY: Poly = [
  [19.15, 84.78], [18.95, 83.4], [18.3, 82.6], [17.75, 81.1],
  [17.15, 80.85], [16.85, 80.15], [16.5, 79.35], [16.05, 78.55],
  [15.95, 77.2], [15.1, 77.15], [14.4, 76.78], [13.68, 77.45],
  [13.62, 78.35], [12.8, 78.38], [13.3, 79.7], [13.55, 80.35],
  [15.2, 80.25], [16.0, 81.3], [17.0, 82.45], [17.85, 83.6],
  [18.65, 84.65],
];

const KA_POLY: Poly = [
  [18.45, 77.55], [17.55, 77.65], [16.25, 77.55], [15.95, 77.18],
  [15.1, 77.12], [14.4, 76.75], [13.68, 77.45], [13.62, 78.35],
  [12.8, 78.35], [12.75, 77.7], [11.65, 77.25], [11.75, 76.25],
  [12.2, 75.7], [12.75, 74.82], [14.85, 74.08], [15.05, 74.3],
  [15.65, 74.3], [16.5, 74.55], [17.45, 76.85], [18.1, 77.25],
];

function pointInPoly(c: Coordinates, poly: Poly): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [yi, xi] = poly[i];
    const [yj, xj] = poly[j];
    const hit =
      (yi > c.lat) !== (yj > c.lat) &&
      c.lng < ((xj - xi) * (c.lat - yi)) / (yj - yi || 1e-12) + xi;
    if (hit) inside = !inside;
  }
  return inside;
}

export function isInsideUP(c: Coordinates): boolean {
  return pointInPoly(c, UP_POLY);
}

export function stateOf(c: Coordinates): StateName | null {
  if (pointInPoly(c, BR_POLY)) return "Bihar";
  if (pointInPoly(c, WB_POLY)) return "West Bengal";
  if (pointInPoly(c, RJ_POLY)) return "Rajasthan";
  if (pointInPoly(c, UP_POLY)) return "Uttar Pradesh";
  if (pointInPoly(c, MH_POLY)) return "Maharashtra";
  if (pointInPoly(c, AP_POLY)) return "Andhra Pradesh";
  if (pointInPoly(c, KA_POLY)) return "Karnataka";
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

/** e.g. "Prayagraj Bench", "Mumbai Principal Seat", "Bengaluru Principal Bench" */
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
  if (l.state === "West Bengal") {
    if (l.locationDistrict === "Kolkata") return "Kolkata Principal Seat";
    if (l.locationDistrict === "Jalpaiguri") return "Jalpaiguri Circuit Bench";
    return l.locationDistrict;
  }
  if (l.state === "Bihar") {
    if (l.locationDistrict === "Patna") return "Patna Principal Seat";
    return l.locationDistrict;
  }
  if (l.state === "Rajasthan") {
    if (l.locationDistrict === "Jodhpur") return "Jodhpur Principal Seat";
    if (l.locationDistrict === "Jaipur") return "Jaipur Bench";
    return l.locationDistrict;
  }
  if (l.state === "Andhra Pradesh") {
    if (l.locationDistrict === "Amaravati") return "Amaravati Principal Seat";
    return l.locationDistrict;
  }
  if (l.locationDistrict === "Bengaluru") return "Bengaluru Principal Bench";
  if (l.locationDistrict === "Dharwad") return "Dharwad Bench";
  if (l.locationDistrict === "Kalaburagi") return "Kalaburagi Bench";
  return l.locationDistrict;
}

/** Initial compass bearing in degrees (0 = North, 90 = East, 180 = South, 270 = West) */
export function bearingDeg(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const p1 = toRad(lat1);
  const p2 = toRad(lat2);
  const dL = toRad(lng2 - lng1);
  const y = Math.sin(dL) * Math.cos(p2);
  const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dL);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}
