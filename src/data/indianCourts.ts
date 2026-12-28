export type PracticeTierId = "all" | "supreme" | "high" | "district";

export type SeatType =
  | "Apex Court"
  | "Principal Seat"
  | "Permanent Bench"
  | "Circuit Bench"
  | "Wing"
  | "District Complex";

export interface IndianCourt {
  id: string;
  name: string;
  tier: Exclude<PracticeTierId, "all">;
  seatType: SeatType;
  city: string;
  state: string;
  jurisdiction: string;
  established?: string;
  lat: number;
  lng: number;
}

export interface PracticeTierMeta {
  id: Exclude<PracticeTierId, "all">;
  code: string;
  title: string;
  subtitle: string;
  scope: string;
}

export const PRACTICE_TIERS: PracticeTierMeta[] = [
  {
    id: "supreme",
    code: "TIER III • APEX",
    title: "Supreme Court of India",
    subtitle: "Constitutional, SLP & Final Appellate Jurisdiction",
    scope: "Articles 32, 131–136 • Tilak Marg, New Delhi",
  },
  {
    id: "high",
    code: "TIER II • WRIT & APPELLATE",
    title: "High Courts & Benches",
    subtitle: "25 High Courts + 18 Permanent, Circuit & Wing Benches",
    scope: "Articles 226 & 227 • 28 States & 8 Union Territories",
  },
  {
    id: "district",
    code: "TIER I • TRIAL & SESSIONS",
    title: "District & Sessions Courts",
    subtitle: "Major Original Civil, Criminal, Commercial & Family Complexes",
    scope: "District Judiciary complexes across Indian States & UTs",
  },
];

export const REFERENCE_ORIGINS: { label: string; lat: number; lng: number }[] = [
  { label: "New Delhi", lat: 28.6139, lng: 77.209 },
  { label: "Mumbai, Maharashtra", lat: 19.076, lng: 72.8777 },
  { label: "Bengaluru, Karnataka", lat: 12.9716, lng: 77.5946 },
  { label: "Hyderabad, Telangana", lat: 17.385, lng: 78.4867 },
  { label: "Chennai, Tamil Nadu", lat: 13.0827, lng: 80.2707 },
  { label: "Kolkata, West Bengal", lat: 22.5726, lng: 88.3639 },
  { label: "Visakhapatnam, Andhra Pradesh", lat: 17.6868, lng: 83.2185 },
  { label: "Vijayawada, Andhra Pradesh", lat: 16.5062, lng: 80.648 },
  { label: "Ongole, Andhra Pradesh", lat: 15.5057, lng: 80.0499 },
  { label: "Dehradun, Uttarakhand", lat: 30.3165, lng: 78.0322 },
  { label: "Ahmedabad, Gujarat", lat: 23.0225, lng: 72.5714 },
  { label: "Pune, Maharashtra", lat: 18.5204, lng: 73.8567 },
  { label: "Jaipur, Rajasthan", lat: 26.9124, lng: 75.7873 },
  { label: "Lucknow, Uttar Pradesh", lat: 26.8467, lng: 80.9462 },
  { label: "Patna, Bihar", lat: 25.5941, lng: 85.1376 },
  { label: "Chandigarh", lat: 30.7333, lng: 76.7794 },
  { label: "Kochi, Kerala", lat: 9.9312, lng: 76.2673 },
  { label: "Guwahati, Assam", lat: 26.1445, lng: 91.7362 },
  { label: "Bhubaneswar, Odisha", lat: 20.2961, lng: 85.8245 },
  { label: "Bhopal, Madhya Pradesh", lat: 23.2599, lng: 77.4126 },
];

export const INDIAN_COURTS: IndianCourt[] = [
  { id: "sci-new-delhi", name: "Supreme Court of India", tier: "supreme", seatType: "Apex Court", city: "New Delhi", state: "Delhi", jurisdiction: "All India (28 States & 8 Union Territories)", established: "1950", lat: 28.622, lng: 77.2395 },

  { id: "hc-allahabad", name: "High Court of Judicature at Allahabad", tier: "high", seatType: "Principal Seat", city: "Prayagraj", state: "Uttar Pradesh", jurisdiction: "Uttar Pradesh", established: "1866", lat: 25.4484, lng: 81.8257 },
  { id: "hc-andhra-pradesh", name: "High Court of Andhra Pradesh", tier: "high", seatType: "Principal Seat", city: "Amaravati", state: "Andhra Pradesh", jurisdiction: "Andhra Pradesh", established: "2019", lat: 16.5194, lng: 80.5177 },
  { id: "hc-bombay", name: "High Court of Judicature at Bombay", tier: "high", seatType: "Principal Seat", city: "Mumbai", state: "Maharashtra", jurisdiction: "Maharashtra, Goa, Dadra & Nagar Haveli and Daman & Diu", established: "1862", lat: 18.9298, lng: 72.8303 },
  { id: "hc-calcutta", name: "High Court at Calcutta", tier: "high", seatType: "Principal Seat", city: "Kolkata", state: "West Bengal", jurisdiction: "West Bengal, Andaman & Nicobar Islands", established: "1862", lat: 22.5683, lng: 88.3426 },
  { id: "hc-chhattisgarh", name: "High Court of Chhattisgarh", tier: "high", seatType: "Principal Seat", city: "Bilaspur", state: "Chhattisgarh", jurisdiction: "Chhattisgarh", established: "2000", lat: 22.0258, lng: 82.1391 },
  { id: "hc-delhi", name: "High Court of Delhi", tier: "high", seatType: "Principal Seat", city: "New Delhi", state: "Delhi", jurisdiction: "NCT of Delhi", established: "1966", lat: 28.6095, lng: 77.2359 },
  { id: "hc-gauhati", name: "Gauhati High Court", tier: "high", seatType: "Principal Seat", city: "Guwahati", state: "Assam", jurisdiction: "Assam, Nagaland, Mizoram, Arunachal Pradesh", established: "1948", lat: 26.1895, lng: 91.7478 },
  { id: "hc-gujarat", name: "High Court of Gujarat", tier: "high", seatType: "Principal Seat", city: "Ahmedabad", state: "Gujarat", jurisdiction: "Gujarat", established: "1960", lat: 23.0772, lng: 72.5256 },
  { id: "hc-himachal-pradesh", name: "High Court of Himachal Pradesh", tier: "high", seatType: "Principal Seat", city: "Shimla", state: "Himachal Pradesh", jurisdiction: "Himachal Pradesh", established: "1971", lat: 31.1045, lng: 77.1778 },
  { id: "hc-jk-srinagar", name: "High Court of Jammu & Kashmir and Ladakh (Srinagar Wing)", tier: "high", seatType: "Wing", city: "Srinagar", state: "Jammu and Kashmir", jurisdiction: "Jammu & Kashmir, Ladakh", established: "1928", lat: 34.0751, lng: 74.8012 },
  { id: "hc-jharkhand", name: "High Court of Jharkhand", tier: "high", seatType: "Principal Seat", city: "Ranchi", state: "Jharkhand", jurisdiction: "Jharkhand", established: "2000", lat: 23.3072, lng: 85.2768 },
  { id: "hc-karnataka", name: "High Court of Karnataka", tier: "high", seatType: "Principal Seat", city: "Bengaluru", state: "Karnataka", jurisdiction: "Karnataka", established: "1884", lat: 12.9781, lng: 77.5924 },
  { id: "hc-kerala", name: "High Court of Kerala", tier: "high", seatType: "Principal Seat", city: "Kochi", state: "Kerala", jurisdiction: "Kerala, Lakshadweep", established: "1956", lat: 9.9854, lng: 76.2747 },
  { id: "hc-madhya-pradesh", name: "High Court of Madhya Pradesh", tier: "high", seatType: "Principal Seat", city: "Jabalpur", state: "Madhya Pradesh", jurisdiction: "Madhya Pradesh", established: "1936", lat: 23.1643, lng: 79.9519 },
  { id: "hc-madras", name: "Madras High Court", tier: "high", seatType: "Principal Seat", city: "Chennai", state: "Tamil Nadu", jurisdiction: "Tamil Nadu, Puducherry", established: "1862", lat: 13.0872, lng: 80.2869 },
  { id: "hc-manipur", name: "High Court of Manipur", tier: "high", seatType: "Principal Seat", city: "Imphal", state: "Manipur", jurisdiction: "Manipur", established: "2013", lat: 24.8359, lng: 93.9437 },
  { id: "hc-meghalaya", name: "High Court of Meghalaya", tier: "high", seatType: "Principal Seat", city: "Shillong", state: "Meghalaya", jurisdiction: "Meghalaya", established: "2013", lat: 25.5761, lng: 91.8832 },
  { id: "hc-orissa", name: "High Court of Orissa", tier: "high", seatType: "Principal Seat", city: "Cuttack", state: "Odisha", jurisdiction: "Odisha", established: "1948", lat: 20.4701, lng: 85.8648 },
  { id: "hc-patna", name: "High Court of Judicature at Patna", tier: "high", seatType: "Principal Seat", city: "Patna", state: "Bihar", jurisdiction: "Bihar", established: "1916", lat: 25.6085, lng: 85.1181 },
  { id: "hc-punjab-haryana", name: "High Court of Punjab and Haryana", tier: "high", seatType: "Principal Seat", city: "Chandigarh", state: "Chandigarh", jurisdiction: "Punjab, Haryana, Chandigarh", established: "1947", lat: 30.7586, lng: 76.8051 },
  { id: "hc-rajasthan", name: "High Court of Judicature for Rajasthan", tier: "high", seatType: "Principal Seat", city: "Jodhpur", state: "Rajasthan", jurisdiction: "Rajasthan", established: "1949", lat: 26.2089, lng: 73.0305 },
  { id: "hc-sikkim", name: "High Court of Sikkim", tier: "high", seatType: "Principal Seat", city: "Gangtok", state: "Sikkim", jurisdiction: "Sikkim", established: "1975", lat: 27.3292, lng: 88.6138 },
  { id: "hc-telangana", name: "High Court for the State of Telangana", tier: "high", seatType: "Principal Seat", city: "Hyderabad", state: "Telangana", jurisdiction: "Telangana", established: "2019", lat: 17.3702, lng: 78.469 },
  { id: "hc-tripura", name: "High Court of Tripura", tier: "high", seatType: "Principal Seat", city: "Agartala", state: "Tripura", jurisdiction: "Tripura", established: "2013", lat: 23.8617, lng: 91.2869 },
  { id: "hc-uttarakhand", name: "High Court of Uttarakhand", tier: "high", seatType: "Principal Seat", city: "Nainital", state: "Uttarakhand", jurisdiction: "Uttarakhand", established: "2000", lat: 29.3831, lng: 79.4578 },

  { id: "hcb-allahabad-lucknow", name: "Allahabad High Court — Lucknow Bench", tier: "high", seatType: "Permanent Bench", city: "Lucknow", state: "Uttar Pradesh", jurisdiction: "Awadh Region, Uttar Pradesh", lat: 26.8685, lng: 81.0169 },
  { id: "hcb-bombay-nagpur", name: "Bombay High Court — Nagpur Bench", tier: "high", seatType: "Permanent Bench", city: "Nagpur", state: "Maharashtra", jurisdiction: "Vidarbha Region, Maharashtra", lat: 21.1539, lng: 79.0762 },
  { id: "hcb-bombay-aurangabad", name: "Bombay High Court — Aurangabad Bench", tier: "high", seatType: "Permanent Bench", city: "Chhatrapati Sambhajinagar", state: "Maharashtra", jurisdiction: "Marathwada & North Maharashtra", lat: 19.8781, lng: 75.3493 },
  { id: "hcb-bombay-goa", name: "Bombay High Court at Goa", tier: "high", seatType: "Permanent Bench", city: "Porvorim, Panaji", state: "Goa", jurisdiction: "State of Goa", lat: 15.5256, lng: 73.8292 },
  { id: "hcb-bombay-kolhapur", name: "Bombay High Court — Kolhapur Circuit Bench", tier: "high", seatType: "Circuit Bench", city: "Kolhapur", state: "Maharashtra", jurisdiction: "Western Maharashtra & Konkan Districts", established: "2025", lat: 16.705, lng: 74.2433 },
  { id: "hcb-calcutta-port-blair", name: "Calcutta High Court — Port Blair Circuit Bench", tier: "high", seatType: "Circuit Bench", city: "Sri Vijaya Puram (Port Blair)", state: "Andaman and Nicobar Islands", jurisdiction: "Andaman & Nicobar Islands", lat: 11.671, lng: 92.7418 },
  { id: "hcb-calcutta-jalpaiguri", name: "Calcutta High Court — Jalpaiguri Circuit Bench", tier: "high", seatType: "Circuit Bench", city: "Jalpaiguri", state: "West Bengal", jurisdiction: "North Bengal Districts", lat: 26.5269, lng: 88.7248 },
  { id: "hcb-gauhati-kohima", name: "Gauhati High Court — Kohima Bench", tier: "high", seatType: "Permanent Bench", city: "Kohima", state: "Nagaland", jurisdiction: "Nagaland", lat: 25.6751, lng: 94.1086 },
  { id: "hcb-gauhati-aizawl", name: "Gauhati High Court — Aizawl Bench", tier: "high", seatType: "Permanent Bench", city: "Aizawl", state: "Mizoram", jurisdiction: "Mizoram", lat: 23.7271, lng: 92.7176 },
  { id: "hcb-gauhati-itanagar", name: "Gauhati High Court — Itanagar Bench", tier: "high", seatType: "Permanent Bench", city: "Naharlagun, Itanagar", state: "Arunachal Pradesh", jurisdiction: "Arunachal Pradesh", lat: 27.1045, lng: 93.6946 },
  { id: "hcb-jk-jammu", name: "High Court of J&K and Ladakh (Jammu Wing)", tier: "high", seatType: "Wing", city: "Jammu", state: "Jammu and Kashmir", jurisdiction: "Jammu Division", lat: 32.7536, lng: 74.8568 },
  { id: "hcb-jk-leh", name: "High Court of J&K and Ladakh — Ladakh Bench", tier: "high", seatType: "Permanent Bench", city: "Leh", state: "Ladakh", jurisdiction: "Union Territory of Ladakh", established: "2026", lat: 34.1526, lng: 77.5771 },
  { id: "hcb-karnataka-dharwad", name: "High Court of Karnataka — Dharwad Bench", tier: "high", seatType: "Permanent Bench", city: "Dharwad", state: "Karnataka", jurisdiction: "North-West Karnataka Districts", lat: 15.4959, lng: 74.9822 },
  { id: "hcb-karnataka-kalaburagi", name: "High Court of Karnataka — Kalaburagi Bench", tier: "high", seatType: "Permanent Bench", city: "Kalaburagi", state: "Karnataka", jurisdiction: "Kalyana-Karnataka Districts", lat: 17.3455, lng: 76.8674 },
  { id: "hcb-mp-gwalior", name: "High Court of Madhya Pradesh — Gwalior Bench", tier: "high", seatType: "Permanent Bench", city: "Gwalior", state: "Madhya Pradesh", jurisdiction: "Gwalior & Chambal Divisions", lat: 26.2124, lng: 78.1879 },
  { id: "hcb-mp-indore", name: "High Court of Madhya Pradesh — Indore Bench", tier: "high", seatType: "Permanent Bench", city: "Indore", state: "Madhya Pradesh", jurisdiction: "Indore & Ujjain Divisions", lat: 22.7244, lng: 75.8742 },
  { id: "hcb-madras-madurai", name: "Madras High Court — Madurai Bench", tier: "high", seatType: "Permanent Bench", city: "Madurai", state: "Tamil Nadu", jurisdiction: "Southern Districts of Tamil Nadu", lat: 9.9565, lng: 78.1653 },
  { id: "hcb-rajasthan-jaipur", name: "Rajasthan High Court — Jaipur Bench", tier: "high", seatType: "Permanent Bench", city: "Jaipur", state: "Rajasthan", jurisdiction: "Eastern Rajasthan Districts", lat: 26.9044, lng: 75.8069 },

  { id: "dc-tis-hazari", name: "Tis Hazari District & Sessions Court", tier: "district", seatType: "District Complex", city: "New Delhi", state: "Delhi", jurisdiction: "Central & West Delhi", lat: 28.6665, lng: 77.2167 },
  { id: "dc-patiala-house", name: "Patiala House District Court", tier: "district", seatType: "District Complex", city: "New Delhi", state: "Delhi", jurisdiction: "New Delhi District", lat: 28.6152, lng: 77.2355 },
  { id: "dc-saket", name: "Saket District & Sessions Court", tier: "district", seatType: "District Complex", city: "New Delhi", state: "Delhi", jurisdiction: "South & South-East Delhi", lat: 28.5269, lng: 77.2194 },
  { id: "dc-visakhapatnam", name: "Principal District & Sessions Court, Visakhapatnam", tier: "district", seatType: "District Complex", city: "Visakhapatnam", state: "Andhra Pradesh", jurisdiction: "Visakhapatnam District", lat: 17.7077, lng: 83.3078 },
  { id: "dc-vijayawada", name: "Metropolitan Sessions & District Court, Vijayawada", tier: "district", seatType: "District Complex", city: "Vijayawada", state: "Andhra Pradesh", jurisdiction: "NTR & Krishna Districts", lat: 16.5122, lng: 80.6305 },
  { id: "dc-ongole", name: "Principal District & Sessions Court, Prakasam (Ongole)", tier: "district", seatType: "District Complex", city: "Ongole", state: "Andhra Pradesh", jurisdiction: "Prakasam District", lat: 15.5057, lng: 80.0499 },
  { id: "dc-tirupati", name: "District & Sessions Court, Tirupati", tier: "district", seatType: "District Complex", city: "Tirupati", state: "Andhra Pradesh", jurisdiction: "Tirupati District", lat: 13.6288, lng: 79.4192 },
  { id: "dc-dehradun", name: "District & Sessions Court, Dehradun", tier: "district", seatType: "District Complex", city: "Dehradun", state: "Uttarakhand", jurisdiction: "Dehradun District", lat: 30.3212, lng: 78.0372 },
  { id: "dc-haridwar", name: "District & Sessions Court, Haridwar", tier: "district", seatType: "District Complex", city: "Haridwar", state: "Uttarakhand", jurisdiction: "Haridwar District", lat: 29.964, lng: 78.0815 },
  { id: "dc-mumbai-city-civil", name: "City Civil & Sessions Court, Mumbai", tier: "district", seatType: "District Complex", city: "Mumbai", state: "Maharashtra", jurisdiction: "Greater Mumbai", lat: 18.9284, lng: 72.8323 },
  { id: "dc-pune", name: "District & Sessions Court, Pune (Shivajinagar)", tier: "district", seatType: "District Complex", city: "Pune", state: "Maharashtra", jurisdiction: "Pune District", lat: 18.5293, lng: 73.8548 },
  { id: "dc-bengaluru-city-civil", name: "City Civil & Sessions Court, Bengaluru", tier: "district", seatType: "District Complex", city: "Bengaluru", state: "Karnataka", jurisdiction: "Bengaluru Urban", lat: 12.9718, lng: 77.5833 },
  { id: "dc-mysuru", name: "Principal District & Sessions Court, Mysuru", tier: "district", seatType: "District Complex", city: "Mysuru", state: "Karnataka", jurisdiction: "Mysuru District", lat: 12.3072, lng: 76.6413 },
  { id: "dc-hyderabad-city-civil", name: "City Civil & Metropolitan Sessions Court, Hyderabad", tier: "district", seatType: "District Complex", city: "Hyderabad", state: "Telangana", jurisdiction: "Hyderabad & Ranga Reddy", lat: 17.3676, lng: 78.4773 },
  { id: "dc-warangal", name: "Principal District & Sessions Court, Warangal", tier: "district", seatType: "District Complex", city: "Warangal", state: "Telangana", jurisdiction: "Warangal & Hanamkonda", lat: 17.9979, lng: 79.5603 },
  { id: "dc-coimbatore", name: "Combined District Court Complex, Coimbatore", tier: "district", seatType: "District Complex", city: "Coimbatore", state: "Tamil Nadu", jurisdiction: "Coimbatore District", lat: 10.9994, lng: 76.9685 },
  { id: "dc-puducherry", name: "Integrated District Court Complex, Puducherry", tier: "district", seatType: "District Complex", city: "Puducherry", state: "Puducherry", jurisdiction: "Union Territory of Puducherry", lat: 11.9341, lng: 79.8256 },
  { id: "dc-thiruvananthapuram", name: "District & Sessions Court, Thiruvananthapuram (Vanchiyoor)", tier: "district", seatType: "District Complex", city: "Thiruvananthapuram", state: "Kerala", jurisdiction: "Thiruvananthapuram District", lat: 8.4912, lng: 76.9422 },
  { id: "dc-kavaratti", name: "District & Sessions Court, Lakshadweep", tier: "district", seatType: "District Complex", city: "Kavaratti", state: "Lakshadweep", jurisdiction: "Union Territory of Lakshadweep", lat: 10.5667, lng: 72.6417 },
  { id: "dc-ahmedabad-city-civil", name: "City Civil & Sessions Court, Ahmedabad (Bhadra)", tier: "district", seatType: "District Complex", city: "Ahmedabad", state: "Gujarat", jurisdiction: "Ahmedabad City", lat: 23.0252, lng: 72.5811 },
  { id: "dc-surat", name: "District & Sessions Court, Surat", tier: "district", seatType: "District Complex", city: "Surat", state: "Gujarat", jurisdiction: "Surat District", lat: 21.1768, lng: 72.8091 },
  { id: "dc-vadodara", name: "District & Sessions Court, Vadodara", tier: "district", seatType: "District Complex", city: "Vadodara", state: "Gujarat", jurisdiction: "Vadodara District", lat: 22.3095, lng: 73.1782 },
  { id: "dc-silvassa", name: "District & Sessions Court, Dadra & Nagar Haveli and Daman & Diu", tier: "district", seatType: "District Complex", city: "Silvassa", state: "Dadra and Nagar Haveli and Daman and Diu", jurisdiction: "Dadra & Nagar Haveli and Daman & Diu", lat: 20.2739, lng: 73.0196 },
  { id: "dc-noida", name: "District & Sessions Court, Gautam Buddha Nagar", tier: "district", seatType: "District Complex", city: "Greater Noida", state: "Uttar Pradesh", jurisdiction: "Noida & Gautam Buddha Nagar", lat: 28.5137, lng: 77.4841 },
  { id: "dc-kanpur", name: "District & Sessions Court, Kanpur Nagar", tier: "district", seatType: "District Complex", city: "Kanpur", state: "Uttar Pradesh", jurisdiction: "Kanpur Nagar District", lat: 26.4731, lng: 80.3519 },
  { id: "dc-varanasi", name: "District & Sessions Court, Varanasi", tier: "district", seatType: "District Complex", city: "Varanasi", state: "Uttar Pradesh", jurisdiction: "Varanasi District", lat: 25.3358, lng: 82.9873 },
  { id: "dc-gurugram", name: "District & Sessions Court, Gurugram", tier: "district", seatType: "District Complex", city: "Gurugram", state: "Haryana", jurisdiction: "Gurugram District", lat: 28.4595, lng: 77.0266 },
  { id: "dc-ludhiana", name: "District & Sessions Court, Ludhiana", tier: "district", seatType: "District Complex", city: "Ludhiana", state: "Punjab", jurisdiction: "Ludhiana District", lat: 30.9009, lng: 75.8414 },
  { id: "dc-amritsar", name: "District & Sessions Court, Amritsar", tier: "district", seatType: "District Complex", city: "Amritsar", state: "Punjab", jurisdiction: "Amritsar District", lat: 31.6407, lng: 74.8723 },
  { id: "dc-udaipur", name: "District & Sessions Court, Udaipur", tier: "district", seatType: "District Complex", city: "Udaipur", state: "Rajasthan", jurisdiction: "Udaipur District", lat: 24.5854, lng: 73.6948 },
  { id: "dc-bhopal", name: "District & Sessions Court, Bhopal", tier: "district", seatType: "District Complex", city: "Bhopal", state: "Madhya Pradesh", jurisdiction: "Bhopal District", lat: 23.2313, lng: 77.4281 },
  { id: "dc-raipur", name: "District & Sessions Court, Raipur", tier: "district", seatType: "District Complex", city: "Raipur", state: "Chhattisgarh", jurisdiction: "Raipur District", lat: 21.2421, lng: 81.6371 },
  { id: "dc-bhubaneswar", name: "District & Sessions Court, Khurda (Bhubaneswar)", tier: "district", seatType: "District Complex", city: "Bhubaneswar", state: "Odisha", jurisdiction: "Khurda & Bhubaneswar", lat: 20.2546, lng: 85.8398 },
  { id: "dc-alipore", name: "Alipore District & Sessions Court, Kolkata", tier: "district", seatType: "District Complex", city: "Kolkata", state: "West Bengal", jurisdiction: "South 24 Parganas & Kolkata", lat: 22.5289, lng: 88.3347 },
  { id: "dc-patna-civil", name: "Civil & Sessions Court, Patna", tier: "district", seatType: "District Complex", city: "Patna", state: "Bihar", jurisdiction: "Patna District", lat: 25.6207, lng: 85.1613 },
  { id: "dc-gaya", name: "District & Sessions Court, Gaya", tier: "district", seatType: "District Complex", city: "Gaya", state: "Bihar", jurisdiction: "Gaya District", lat: 24.7955, lng: 85.0079 },
  { id: "dc-jamshedpur", name: "Civil & Sessions Court, East Singhbhum (Jamshedpur)", tier: "district", seatType: "District Complex", city: "Jamshedpur", state: "Jharkhand", jurisdiction: "East Singhbhum District", lat: 22.7996, lng: 86.2089 },
  { id: "dc-dibrugarh", name: "District & Sessions Court, Dibrugarh", tier: "district", seatType: "District Complex", city: "Dibrugarh", state: "Assam", jurisdiction: "Dibrugarh District", lat: 27.4728, lng: 94.912 },
];

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistanceKm(km: number): string {
  if (km < 1) return `${Math.max(100, Math.round(km * 1000))} m`;
  if (km < 100) return `${km.toFixed(1)} km`;
  return `${Math.round(km).toLocaleString("en-IN")} km`;
}
