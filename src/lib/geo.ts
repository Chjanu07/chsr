import { SITE } from "@/lib/config";
import { STATE_CONFIGS, STATE_MAP } from "@/data/states";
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

/** Initial compass bearing in degrees (0 = North, 90 = East, 180 = South, 270 = West) */
export function bearingDeg(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const p1 = toRad(lat1);
  const p2 = toRad(lat2);
  const dL = toRad(lng2 - lng1);
  const y = Math.sin(dL) * Math.cos(p2);
  const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dL);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

type Poly = readonly (readonly [number, number])[];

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
  const up = STATE_MAP["Uttar Pradesh"];
  return up ? pointInPoly(c, up.polygon) : false;
}

export function stateOf(c: Coordinates): StateName | null {
  for (const cfg of STATE_CONFIGS) {
    if (pointInPoly(c, cfg.polygon)) return cfg.name;
  }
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
  const ct = String(l.courtType ?? "");
  if (ct === "High Court / Supreme Court") return ["High Court", "Supreme Court"];
  if (ct === "District Court / High Court") return ["District Court", "High Court"];
  if (ct === "High Court" || ct === "District Court" || ct === "Supreme Court") return [ct];
  if (/supreme/i.test(ct)) return ["Supreme Court"];
  if (/district|sessions|civil|magistrate|family|trial/i.test(ct)) return ["District Court"];
  return ["High Court"];
}

/** e.g. "Prayagraj Bench", "Mumbai Principal Seat", "Jabalpur Principal Seat" */
export function benchLabel(l: Lawyer): string | null {
  if (!l.coordinates) return null;
  if (l.courtType === "District Court") return `${l.locationDistrict} District Court`;
  if (l.courtType === "Supreme Court") return "Supreme Court of India";
  return STATE_MAP[l.state]?.benchLabels[l.locationDistrict] ?? l.locationDistrict;
}
