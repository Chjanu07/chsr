import type { Coordinates } from "@/types/lawyer";

/** Approximate city / district HQ coordinates (about 1 km accuracy) */
export const MH_CITIES: Record<string, Coordinates> = {
  "Ahmednagar": { lat: 19.1, lng: 74.75 },
  "Akola": { lat: 20.71, lng: 77.0 },
  "Amravati": { lat: 20.93, lng: 77.75 },
  "Aurangabad": { lat: 19.88, lng: 75.34 },
  "Chandrapur": { lat: 19.96, lng: 79.3 },
  "Jalgaon": { lat: 21.01, lng: 75.57 },
  "Kolhapur": { lat: 16.7, lng: 74.24 },
  "Latur": { lat: 18.4, lng: 76.58 },
  "Mumbai": { lat: 19.08, lng: 72.88 },
  "Nagpur": { lat: 21.15, lng: 79.09 },
  "Nanded": { lat: 19.14, lng: 77.32 },
  "Nashik": { lat: 20.0, lng: 73.79 },
  "Navi Mumbai": { lat: 19.03, lng: 73.03 },
  "Pune": { lat: 18.52, lng: 73.86 },
  "Sangli": { lat: 16.85, lng: 74.57 },
  "Satara": { lat: 17.69, lng: 74.0 },
  "Solapur": { lat: 17.66, lng: 75.91 },
  "Thane": { lat: 19.22, lng: 72.98 },
};

/** Bombay High Court: principal seat and benches */
export const MH_BENCHES: Record<string, Coordinates> = {
  "Bombay High Court (Mumbai)": { lat: 18.93, lng: 72.83 },
  "Bombay High Court (Nagpur Bench)": { lat: 21.15, lng: 79.08 },
  "Bombay High Court (Aurangabad Bench)": { lat: 19.88, lng: 75.35 },
};

export const MH_KEY_HUBS = [
  "Mumbai", "Pune", "Nagpur", "Nashik", "Thane", "Aurangabad", "Solapur", "Navi Mumbai", "Kolhapur",
] as const;

export const MH_CITY_NAMES = Object.keys(MH_CITIES).sort();

export function mhCoordsFor(name: string): Coordinates | null {
  const key = name.trim().toLowerCase();
  const alias: Record<string, string> = {
    "chhatrapati sambhajinagar": "Aurangabad",
    "ahilyanagar": "Ahmednagar",
    "bombay": "Mumbai",
  };
  const target = alias[key] ?? Object.keys(MH_CITIES).find((c) => c.toLowerCase() === key);
  return target ? MH_CITIES[target] : null;
}
