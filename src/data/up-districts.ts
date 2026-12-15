import type { Coordinates } from "@/types/lawyer";

/**
 * Approximate district HQ coordinates (2 decimal places ≈ 1 km accuracy).
 * Good for radius filtering; verify before using for turn-by-turn navigation.
 */
export const UP_DISTRICTS: Record<string, Coordinates> = {
  "Agra": { lat: 27.18, lng: 78.02 },
  "Aligarh": { lat: 27.88, lng: 78.08 },
  "Ambedkar Nagar": { lat: 26.43, lng: 82.54 },
  "Amethi": { lat: 26.15, lng: 81.81 },
  "Amroha": { lat: 28.9, lng: 78.47 },
  "Auraiya": { lat: 26.47, lng: 79.51 },
  "Ayodhya": { lat: 26.8, lng: 82.2 },
  "Azamgarh": { lat: 26.07, lng: 83.19 },
  "Baghpat": { lat: 28.94, lng: 77.22 },
  "Bahraich": { lat: 27.57, lng: 81.6 },
  "Ballia": { lat: 25.76, lng: 84.15 },
  "Balrampur": { lat: 27.43, lng: 82.18 },
  "Banda": { lat: 25.48, lng: 80.34 },
  "Barabanki": { lat: 26.92, lng: 81.19 },
  "Bareilly": { lat: 28.37, lng: 79.43 },
  "Basti": { lat: 26.8, lng: 82.76 },
  "Bhadohi": { lat: 25.4, lng: 82.57 },
  "Bijnor": { lat: 29.37, lng: 78.13 },
  "Budaun": { lat: 28.04, lng: 79.12 },
  "Bulandshahr": { lat: 28.41, lng: 77.85 },
  "Chandauli": { lat: 25.27, lng: 83.27 },
  "Chitrakoot": { lat: 25.2, lng: 80.9 },
  "Deoria": { lat: 26.5, lng: 83.78 },
  "Etah": { lat: 27.56, lng: 78.66 },
  "Etawah": { lat: 26.78, lng: 79.02 },
  "Farrukhabad": { lat: 27.38, lng: 79.58 },
  "Fatehpur": { lat: 25.93, lng: 80.81 },
  "Firozabad": { lat: 27.15, lng: 78.4 },
  "Gautam Buddha Nagar": { lat: 28.57, lng: 77.32 },
  "Ghaziabad": { lat: 28.67, lng: 77.45 },
  "Ghazipur": { lat: 25.58, lng: 83.58 },
  "Gonda": { lat: 27.13, lng: 81.96 },
  "Gorakhpur": { lat: 26.76, lng: 83.37 },
  "Hamirpur": { lat: 25.95, lng: 80.15 },
  "Hapur": { lat: 28.73, lng: 77.78 },
  "Hardoi": { lat: 27.4, lng: 80.13 },
  "Hathras": { lat: 27.6, lng: 78.05 },
  "Jalaun": { lat: 25.99, lng: 79.45 },
  "Jaunpur": { lat: 25.75, lng: 82.68 },
  "Jhansi": { lat: 25.45, lng: 78.57 },
  "Kannauj": { lat: 27.05, lng: 79.92 },
  "Kanpur Dehat": { lat: 26.4, lng: 79.8 },
  "Kanpur Nagar": { lat: 26.45, lng: 80.35 },
  "Kasganj": { lat: 27.81, lng: 78.64 },
  "Kaushambi": { lat: 25.53, lng: 81.38 },
  "Kushinagar": { lat: 26.9, lng: 83.98 },
  "Lakhimpur Kheri": { lat: 27.95, lng: 80.78 },
  "Lalitpur": { lat: 24.69, lng: 78.41 },
  "Lucknow": { lat: 26.85, lng: 80.95 },
  "Maharajganj": { lat: 27.14, lng: 83.56 },
  "Mahoba": { lat: 25.29, lng: 79.87 },
  "Mainpuri": { lat: 27.23, lng: 79.02 },
  "Mathura": { lat: 27.49, lng: 77.67 },
  "Mau": { lat: 25.94, lng: 83.56 },
  "Meerut": { lat: 28.98, lng: 77.71 },
  "Mirzapur": { lat: 25.15, lng: 82.57 },
  "Moradabad": { lat: 28.84, lng: 78.78 },
  "Muzaffarnagar": { lat: 29.47, lng: 77.7 },
  "Pilibhit": { lat: 28.63, lng: 79.8 },
  "Pratapgarh": { lat: 25.9, lng: 81.99 },
  "Prayagraj": { lat: 25.44, lng: 81.85 },
  "Raebareli": { lat: 26.23, lng: 81.23 },
  "Rampur": { lat: 28.81, lng: 79.03 },
  "Saharanpur": { lat: 29.96, lng: 77.55 },
  "Sambhal": { lat: 28.59, lng: 78.57 },
  "Sant Kabir Nagar": { lat: 26.77, lng: 83.07 },
  "Shahjahanpur": { lat: 27.88, lng: 79.91 },
  "Shamli": { lat: 29.45, lng: 77.31 },
  "Shravasti": { lat: 27.7, lng: 81.93 },
  "Siddharthnagar": { lat: 27.28, lng: 83.1 },
  "Sitapur": { lat: 27.57, lng: 80.68 },
  "Sonbhadra": { lat: 24.69, lng: 83.07 },
  "Sultanpur": { lat: 26.26, lng: 82.07 },
  "Unnao": { lat: 26.55, lng: 80.49 },
  "Varanasi": { lat: 25.32, lng: 82.97 },
};

/** High Court of Judicature at Allahabad — principal seat and Lucknow Bench */
export const HC_BENCHES: Record<string, Coordinates> = {
  "Allahabad High Court (Prayagraj)": { lat: 25.45, lng: 81.82 },
  "Allahabad High Court (Lucknow Bench)": { lat: 26.86, lng: 80.99 },
};

/** Quick-select hubs shown first in the selector */
export const KEY_HUBS = [
  "Prayagraj", "Lucknow", "Gautam Buddha Nagar", "Varanasi", "Agra",
  "Kanpur Nagar", "Meerut", "Ghaziabad", "Gorakhpur", "Bareilly",
  "Aligarh", "Moradabad", "Jhansi",
] as const;

/** Display label overrides */
export const DISTRICT_LABEL: Record<string, string> = {
  "Gautam Buddha Nagar": "Noida / Gautam Buddha Nagar",
  "Kanpur Nagar": "Kanpur",
};

export const DISTRICT_NAMES = Object.keys(UP_DISTRICTS).sort();

/** Resolve a free-text location (e.g. "Noida / Delhi", "Kanpur") to coordinates */
export function coordsFor(location: string): Coordinates | null {
  const key = location.toLowerCase().trim();
  const alias: Record<string, string> = {
    "noida": "Gautam Buddha Nagar",
    "greater noida": "Gautam Buddha Nagar",
    "kanpur": "Kanpur Nagar",
    "allahabad": "Prayagraj",
    "faizabad": "Ayodhya",
  };
  const first = key.split("/")[0].trim();
  const target = alias[first] ?? Object.keys(UP_DISTRICTS).find((d) => d.toLowerCase() === first);
  return target ? UP_DISTRICTS[target] : null;
}
