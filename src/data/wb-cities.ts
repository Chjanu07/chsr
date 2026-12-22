import type { Coordinates } from "@/types/lawyer";

/** Approximate city / district HQ coordinates (about 1 km accuracy) */
export const WB_CITIES: Record<string, Coordinates> = {
  "Alipurduar": { lat: 26.49, lng: 89.53 },
  "Asansol": { lat: 23.68, lng: 86.95 },
  "Baharampur": { lat: 24.1, lng: 88.25 },
  "Bankura": { lat: 23.23, lng: 87.07 },
  "Barasat": { lat: 22.72, lng: 88.48 },
  "Bardhaman": { lat: 23.23, lng: 87.86 },
  "Cooch Behar": { lat: 26.32, lng: 89.45 },
  "Darjeeling": { lat: 27.04, lng: 88.26 },
  "Durgapur": { lat: 23.52, lng: 87.31 },
  "Haldia": { lat: 22.07, lng: 88.07 },
  "Howrah": { lat: 22.59, lng: 88.26 },
  "Jalpaiguri": { lat: 26.54, lng: 88.72 },
  "Kalyani": { lat: 22.97, lng: 88.43 },
  "Kharagpur": { lat: 22.35, lng: 87.23 },
  "Kolkata": { lat: 22.57, lng: 88.36 },
  "Krishnanagar": { lat: 23.4, lng: 88.5 },
  "Malda": { lat: 25.01, lng: 88.14 },
  "Medinipur": { lat: 22.43, lng: 87.32 },
  "Purulia": { lat: 23.33, lng: 86.36 },
  "Raiganj": { lat: 25.62, lng: 88.13 },
  "Siliguri": { lat: 26.73, lng: 88.4 },
};

/** Calcutta High Court: principal seat and circuit bench */
export const WB_BENCHES: Record<string, Coordinates> = {
  "Calcutta High Court (Kolkata)": { lat: 22.57, lng: 88.34 },
  "Calcutta High Court (Jalpaiguri Circuit Bench)": { lat: 26.52, lng: 88.72 },
};

export const WB_KEY_HUBS = [
  "Kolkata", "Howrah", "Siliguri", "Durgapur", "Asansol", "Jalpaiguri", "Bardhaman", "Kharagpur", "Darjeeling",
] as const;

export const WB_CITY_NAMES = Object.keys(WB_CITIES).sort();

export function wbCoordsFor(name: string): Coordinates | null {
  const key = name.trim().toLowerCase();
  const alias: Record<string, string> = {
    "calcutta": "Kolkata",
    "burdwan": "Bardhaman",
    "midnapore": "Medinipur",
    "berhampore": "Baharampur",
  };
  const target = alias[key] ?? Object.keys(WB_CITIES).find((c) => c.toLowerCase() === key);
  return target ? WB_CITIES[target] : null;
}
