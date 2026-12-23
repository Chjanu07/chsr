import type { Coordinates } from "@/types/lawyer";

/** Approximate city / district HQ coordinates (about 1 km accuracy) */
export const RJ_CITIES: Record<string, Coordinates> = {
  "Ajmer": { lat: 26.45, lng: 74.64 },
  "Alwar": { lat: 27.55, lng: 76.63 },
  "Banswara": { lat: 23.55, lng: 74.44 },
  "Barmer": { lat: 25.75, lng: 71.39 },
  "Bharatpur": { lat: 27.22, lng: 77.49 },
  "Bhilwara": { lat: 25.35, lng: 74.64 },
  "Bikaner": { lat: 28.02, lng: 73.31 },
  "Bundi": { lat: 25.44, lng: 75.64 },
  "Chittorgarh": { lat: 24.89, lng: 74.63 },
  "Churu": { lat: 28.3, lng: 74.97 },
  "Dholpur": { lat: 26.7, lng: 77.89 },
  "Dungarpur": { lat: 23.84, lng: 73.71 },
  "Hanumangarh": { lat: 29.58, lng: 74.33 },
  "Jaipur": { lat: 26.91, lng: 75.79 },
  "Jaisalmer": { lat: 26.92, lng: 70.91 },
  "Jhalawar": { lat: 24.6, lng: 76.16 },
  "Jhunjhunu": { lat: 28.13, lng: 75.4 },
  "Jodhpur": { lat: 26.24, lng: 73.02 },
  "Kota": { lat: 25.21, lng: 75.86 },
  "Nagaur": { lat: 27.2, lng: 73.74 },
  "Pali": { lat: 25.77, lng: 73.32 },
  "Sawai Madhopur": { lat: 26.02, lng: 76.35 },
  "Sikar": { lat: 27.61, lng: 75.14 },
  "Sirohi": { lat: 24.88, lng: 72.86 },
  "Sri Ganganagar": { lat: 29.91, lng: 73.88 },
  "Tonk": { lat: 26.17, lng: 75.79 },
  "Udaipur": { lat: 24.59, lng: 73.71 },
};

/** Rajasthan High Court: principal seat (Jodhpur) and Jaipur bench */
export const RJ_BENCHES: Record<string, Coordinates> = {
  "Rajasthan High Court (Jodhpur)": { lat: 26.26, lng: 73.03 },
  "Rajasthan High Court (Jaipur Bench)": { lat: 26.9, lng: 75.8 },
};

export const RJ_KEY_HUBS = [
  "Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer", "Bikaner", "Alwar", "Bhilwara", "Sri Ganganagar",
] as const;

export const RJ_CITY_NAMES = Object.keys(RJ_CITIES).sort();

export function rjCoordsFor(name: string): Coordinates | null {
  const key = name.trim().toLowerCase();
  const alias: Record<string, string> = {
    "ganganagar": "Sri Ganganagar",
    "chittaurgarh": "Chittorgarh",
    "dhaulpur": "Dholpur",
    "jhunjhunun": "Jhunjhunu",
  };
  const target = alias[key] ?? Object.keys(RJ_CITIES).find((c) => c.toLowerCase() === key);
  return target ? RJ_CITIES[target] : null;
}
