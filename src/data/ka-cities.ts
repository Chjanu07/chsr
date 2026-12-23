import type { Coordinates } from "@/types/lawyer";

/** Approximate city / district HQ coordinates (about 1 km accuracy) */
export const KA_CITIES: Record<string, Coordinates> = {
  "Bagalkot": { lat: 16.18, lng: 75.7 },
  "Ballari": { lat: 15.14, lng: 76.92 },
  "Belagavi": { lat: 15.85, lng: 74.5 },
  "Bengaluru": { lat: 12.97, lng: 77.59 },
  "Bidar": { lat: 17.91, lng: 77.52 },
  "Chikkamagaluru": { lat: 13.32, lng: 75.77 },
  "Chitradurga": { lat: 14.23, lng: 76.4 },
  "Davanagere": { lat: 14.46, lng: 75.92 },
  "Dharwad": { lat: 15.46, lng: 75.01 },
  "Gadag": { lat: 15.43, lng: 75.63 },
  "Hassan": { lat: 13.0, lng: 76.1 },
  "Hubballi": { lat: 15.36, lng: 75.12 },
  "Kalaburagi": { lat: 17.33, lng: 76.83 },
  "Karwar": { lat: 14.81, lng: 74.13 },
  "Kolar": { lat: 13.14, lng: 78.13 },
  "Madikeri": { lat: 12.42, lng: 75.74 },
  "Mandya": { lat: 12.52, lng: 76.9 },
  "Mangaluru": { lat: 12.91, lng: 74.86 },
  "Mysuru": { lat: 12.3, lng: 76.64 },
  "Raichur": { lat: 16.21, lng: 77.36 },
  "Shivamogga": { lat: 13.93, lng: 75.57 },
  "Tumakuru": { lat: 13.34, lng: 77.1 },
  "Udupi": { lat: 13.34, lng: 74.74 },
  "Vijayapura": { lat: 16.83, lng: 75.71 },
  "Yadgir": { lat: 16.77, lng: 77.14 },
};

/** High Court of Karnataka: Principal Bench (Bengaluru), Dharwad & Kalaburagi Benches */
export const KA_BENCHES: Record<string, Coordinates> = {
  "High Court of Karnataka (Bengaluru)": { lat: 12.98, lng: 77.59 },
  "High Court of Karnataka (Dharwad Bench)": { lat: 15.47, lng: 75.02 },
  "High Court of Karnataka (Kalaburagi Bench)": { lat: 17.34, lng: 76.84 },
};

export const KA_KEY_HUBS = [
  "Bengaluru",
  "Mysuru",
  "Mangaluru",
  "Hubballi",
  "Dharwad",
  "Belagavi",
  "Kalaburagi",
  "Shivamogga",
  "Ballari",
] as const;

export const KA_CITY_NAMES = Object.keys(KA_CITIES).sort();

export function kaCoordsFor(name: string): Coordinates | null {
  const key = name.trim().toLowerCase();
  const alias: Record<string, string> = {
    "bangalore": "Bengaluru",
    "mysore": "Mysuru",
    "mangalore": "Mangaluru",
    "hubli": "Hubballi",
    "belgaum": "Belagavi",
    "gulbarga": "Kalaburagi",
    "bellary": "Ballari",
    "bijapur": "Vijayapura",
    "shimoga": "Shivamogga",
    "tumkur": "Tumakuru",
    "coorg": "Madikeri",
    "mercara": "Madikeri",
    "hospet": "Ballari",
  };
  const target = alias[key] ?? Object.keys(KA_CITIES).find((c) => c.toLowerCase() === key);
  return target ? KA_CITIES[target] : null;
}
