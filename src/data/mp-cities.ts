import type { Coordinates } from "@/types/lawyer";

/** Approximate city / district HQ coordinates (about 1 km accuracy) */
export const MP_CITIES: Record<string, Coordinates> = {
  "Bhopal": { lat: 23.26, lng: 77.41 },
  "Burhanpur": { lat: 21.31, lng: 76.23 },
  "Chhatarpur": { lat: 24.92, lng: 79.59 },
  "Chhindwara": { lat: 22.06, lng: 78.94 },
  "Damoh": { lat: 23.83, lng: 79.44 },
  "Datia": { lat: 25.67, lng: 78.46 },
  "Dewas": { lat: 22.97, lng: 76.05 },
  "Guna": { lat: 24.65, lng: 77.31 },
  "Gwalior": { lat: 26.22, lng: 78.18 },
  "Indore": { lat: 22.72, lng: 75.86 },
  "Jabalpur": { lat: 23.18, lng: 79.99 },
  "Katni": { lat: 23.83, lng: 80.4 },
  "Khandwa": { lat: 21.83, lng: 76.35 },
  "Mandsaur": { lat: 24.07, lng: 75.07 },
  "Morena": { lat: 26.5, lng: 78.0 },
  "Neemuch": { lat: 24.47, lng: 74.87 },
  "Panna": { lat: 24.72, lng: 80.19 },
  "Ratlam": { lat: 23.33, lng: 75.04 },
  "Rewa": { lat: 24.53, lng: 81.3 },
  "Sagar": { lat: 23.84, lng: 78.74 },
  "Satna": { lat: 24.6, lng: 80.83 },
  "Shivpuri": { lat: 25.43, lng: 77.66 },
  "Singrauli": { lat: 24.2, lng: 82.67 },
  "Tikamgarh": { lat: 24.74, lng: 78.83 },
  "Ujjain": { lat: 23.18, lng: 75.78 },
  "Vidisha": { lat: 23.53, lng: 77.81 },
};

/** High Court of Madhya Pradesh: Principal Seat (Jabalpur) + Indore & Gwalior Benches */
export const MP_BENCHES: Record<string, Coordinates> = {
  "MP High Court (Jabalpur)": { lat: 23.16, lng: 79.95 },
  "MP High Court (Indore Bench)": { lat: 22.72, lng: 75.87 },
  "MP High Court (Gwalior Bench)": { lat: 26.21, lng: 78.18 },
};

export const MP_KEY_HUBS = [
  "Jabalpur",
  "Indore",
  "Gwalior",
  "Bhopal",
  "Ujjain",
  "Rewa",
  "Sagar",
  "Satna",
  "Chhatarpur",
] as const;

export const MP_CITY_NAMES = Object.keys(MP_CITIES).sort();

export function mpCoordsFor(name: string): Coordinates | null {
  const key = name.trim().toLowerCase();
  const alias: Record<string, string> = {
    "jubbulpore": "Jabalpur",
    "saugor": "Sagar",
    "ujjayini": "Ujjain",
    "narmadapuram": "Bhopal",
  };
  const target = alias[key] ?? Object.keys(MP_CITIES).find((c) => c.toLowerCase() === key);
  return target ? MP_CITIES[target] : null;
}
