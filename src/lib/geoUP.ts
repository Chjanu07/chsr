export interface LatLng {
  lat: number;
  lng: number;
}

export interface UPDistrictHub extends LatLng {
  name: string;
  region: string;
  hasHighCourtBench?: boolean;
}

export const UP_JUDICIAL_HUBS: UPDistrictHub[] = [
  { name: "Prayagraj", region: "Purvanchal / Central", lat: 25.4358, lng: 81.8463, hasHighCourtBench: true },
  { name: "Lucknow", region: "Awadh (State Capital)", lat: 26.8467, lng: 80.9462, hasHighCourtBench: true },
  { name: "Varanasi", region: "Purvanchal", lat: 25.3176, lng: 82.9739 },
  { name: "Noida / Gautam Buddha Nagar", region: "Western UP / NCR", lat: 28.5355, lng: 77.3910 },
  { name: "Ghaziabad", region: "Western UP / NCR", lat: 28.6692, lng: 77.4538 },
  { name: "Agra", region: "Braj", lat: 27.1767, lng: 78.0081 },
  { name: "Kanpur Nagar", region: "Central UP", lat: 26.4499, lng: 80.3319 },
  { name: "Meerut", region: "Western UP", lat: 28.9845, lng: 77.7064 },
  { name: "Gorakhpur", region: "Purvanchal", lat: 26.7606, lng: 83.3732 },
  { name: "Bareilly", region: "Rohilkhand", lat: 28.3670, lng: 79.4304 },
  { name: "Aligarh", region: "Braj", lat: 27.8974, lng: 78.0880 },
  { name: "Moradabad", region: "Rohilkhand", lat: 28.8386, lng: 78.7733 },
  { name: "Jhansi", region: "Bundelkhand", lat: 25.4484, lng: 78.5685 },
  { name: "Ayodhya", region: "Awadh", lat: 26.7922, lng: 82.1998 },
  { name: "Mathura", region: "Braj", lat: 27.4924, lng: 77.6737 },
  { name: "Saharanpur", region: "Western UP", lat: 29.9680, lng: 77.5510 },
  { name: "Azamgarh", region: "Purvanchal", lat: 26.0739, lng: 83.1859 },
  { name: "Sultanpur", region: "Awadh", lat: 26.2648, lng: 82.0727 },
  { name: "Mirzapur", region: "Vindhya", lat: 25.1337, lng: 82.5644 },
];

const BENCH_COORDS: Record<string, LatLng> = {
  Prayagraj: { lat: 25.4358, lng: 81.8463 },
  Lucknow: { lat: 26.8467, lng: 80.9462 },
  Varanasi: { lat: 25.3176, lng: 82.9739 },
  "Noida / Delhi": { lat: 28.5355, lng: 77.3910 },
  // Statewide UP practitioners default to central Awadh corridor (Lucknow/Barabanki)
  UP: { lat: 26.8467, lng: 80.9462 },
};

export function resolveLocationCoords(locationLabel: string): LatLng {
  if (BENCH_COORDS[locationLabel]) return BENCH_COORDS[locationLabel];
  const match = UP_JUDICIAL_HUBS.find(
    (h) => h.name.toLowerCase().includes(locationLabel.toLowerCase())
  );
  return match ? { lat: match.lat, lng: match.lng } : BENCH_COORDS.Lucknow;
}

/** Great-circle distance in kilometers using the Haversine formula */
export function haversineKm(a: LatLng, b: LatLng): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Bearing in radians from user origin to target lawyer (for live radar blip plotting) */
export function bearingRad(from: LatLng, to: LatLng): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const lat1 = toRad(from.lat);
  const lat2 = toRad(to.lat);
  const dLng = toRad(to.lng - from.lng);
  const y = Math.sin(dLng) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  return Math.atan2(y, x);
}

/** Bounding-box check for Uttar Pradesh state scope */
export function isWithinUttarPradesh(pos: LatLng): boolean {
  return pos.lat >= 23.85 && pos.lat <= 30.45 && pos.lng >= 77.05 && pos.lng <= 84.65;
}
