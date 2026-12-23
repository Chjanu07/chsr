import type { Coordinates } from "@/types/lawyer";

/** Approximate city / district HQ coordinates (about 1 km accuracy) */
export const AP_CITIES: Record<string, Coordinates> = {
  "Amaravati": { lat: 16.51, lng: 80.52 },
  "Anantapur": { lat: 14.68, lng: 77.6 },
  "Bhimavaram": { lat: 16.54, lng: 81.52 },
  "Chittoor": { lat: 13.22, lng: 79.1 },
  "Eluru": { lat: 16.71, lng: 81.1 },
  "Guntakal": { lat: 15.17, lng: 77.37 },
  "Guntur": { lat: 16.31, lng: 80.44 },
  "Kadapa": { lat: 14.47, lng: 78.82 },
  "Kakinada": { lat: 16.99, lng: 82.25 },
  "Kurnool": { lat: 15.83, lng: 78.04 },
  "Machilipatnam": { lat: 16.19, lng: 81.14 },
  "Mangalagiri": { lat: 16.43, lng: 80.57 },
  "Narasaraopet": { lat: 16.24, lng: 80.05 },
  "Nellore": { lat: 14.44, lng: 79.99 },
  "Ongole": { lat: 15.51, lng: 80.05 },
  "Rajahmundry": { lat: 17.0, lng: 81.8 },
  "Srikakulam": { lat: 18.3, lng: 83.9 },
  "Tadepalli": { lat: 16.47, lng: 80.6 },
  "Tenali": { lat: 16.24, lng: 80.64 },
  "Tirupati": { lat: 13.63, lng: 79.42 },
  "Vijayawada": { lat: 16.51, lng: 80.65 },
  "Visakhapatnam": { lat: 17.69, lng: 83.22 },
  "Vizianagaram": { lat: 18.11, lng: 83.4 },
};

/** High Court of Andhra Pradesh at Amaravati (Nelapadu) */
export const AP_BENCHES: Record<string, Coordinates> = {
  "High Court of Andhra Pradesh (Amaravati)": { lat: 16.51, lng: 80.5 },
};

export const AP_KEY_HUBS = [
  "Amaravati",
  "Visakhapatnam",
  "Vijayawada",
  "Guntur",
  "Tirupati",
  "Kurnool",
  "Nellore",
  "Anantapur",
  "Rajahmundry",
] as const;

export const AP_CITY_NAMES = Object.keys(AP_CITIES).sort();

export function apCoordsFor(name: string): Coordinates | null {
  const key = name.trim().toLowerCase();
  const alias: Record<string, string> = {
    "vizag": "Visakhapatnam",
    "waltair": "Visakhapatnam",
    "rajamahendravaram": "Rajahmundry",
    "cuddapah": "Kadapa",
    "bezawada": "Vijayawada",
    "ananthapuramu": "Anantapur",
  };
  const target = alias[key] ?? Object.keys(AP_CITIES).find((c) => c.toLowerCase() === key);
  return target ? AP_CITIES[target] : null;
}
