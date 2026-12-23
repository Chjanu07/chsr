import type { Coordinates } from "@/types/lawyer";

/** Approximate city / district HQ coordinates (about 1 km accuracy) */
export const BR_CITIES: Record<string, Coordinates> = {
  "Arrah": { lat: 25.55, lng: 84.66 },
  "Aurangabad": { lat: 24.75, lng: 84.37 },
  "Begusarai": { lat: 25.42, lng: 86.13 },
  "Bettiah": { lat: 26.8, lng: 84.5 },
  "Bhagalpur": { lat: 25.24, lng: 86.98 },
  "Bihar Sharif": { lat: 25.2, lng: 85.52 },
  "Buxar": { lat: 25.56, lng: 83.98 },
  "Chapra": { lat: 25.78, lng: 84.73 },
  "Darbhanga": { lat: 26.15, lng: 85.9 },
  "Gaya": { lat: 24.8, lng: 85.0 },
  "Gopalganj": { lat: 26.47, lng: 84.44 },
  "Hajipur": { lat: 25.69, lng: 85.21 },
  "Jehanabad": { lat: 25.21, lng: 84.99 },
  "Katihar": { lat: 25.54, lng: 87.57 },
  "Kishanganj": { lat: 26.1, lng: 87.95 },
  "Madhubani": { lat: 26.35, lng: 86.07 },
  "Motihari": { lat: 26.65, lng: 84.92 },
  "Munger": { lat: 25.37, lng: 86.47 },
  "Muzaffarpur": { lat: 26.12, lng: 85.39 },
  "Nawada": { lat: 24.89, lng: 85.54 },
  "Patna": { lat: 25.59, lng: 85.14 },
  "Purnia": { lat: 25.78, lng: 87.47 },
  "Saharsa": { lat: 25.88, lng: 86.6 },
  "Samastipur": { lat: 25.86, lng: 85.78 },
  "Sasaram": { lat: 24.95, lng: 84.03 },
  "Sitamarhi": { lat: 26.59, lng: 85.49 },
  "Siwan": { lat: 26.22, lng: 84.36 },
};

/** Patna High Court principal seat */
export const BR_BENCHES: Record<string, Coordinates> = {
  "Patna High Court (Patna)": { lat: 25.61, lng: 85.12 },
};

export const BR_KEY_HUBS = [
  "Patna", "Gaya", "Muzaffarpur", "Bhagalpur", "Darbhanga", "Purnia", "Arrah", "Begusarai", "Chapra",
] as const;

export const BR_CITY_NAMES = Object.keys(BR_CITIES).sort();

export function brCoordsFor(name: string): Coordinates | null {
  const key = name.trim().toLowerCase();
  const alias: Record<string, string> = {
    "ara": "Arrah",
    "chhapra": "Chapra",
    "purnea": "Purnia",
    "monghyr": "Munger",
    "nalanda": "Bihar Sharif",
    "rohtas": "Sasaram",
    "saran": "Chapra",
    "vaishali": "Hajipur",
    "bhojpur": "Arrah",
  };
  const target = alias[key] ?? Object.keys(BR_CITIES).find((c) => c.toLowerCase() === key);
  return target ? BR_CITIES[target] : null;
}
