import type { Coordinates, StateName } from "@/types/lawyer";
import {
  DISTRICT_LABEL,
  DISTRICT_NAMES,
  HC_BENCHES,
  KEY_HUBS,
  UP_DISTRICTS,
  coordsFor,
} from "@/data/up-districts";
import { MH_BENCHES, MH_CITIES, MH_CITY_NAMES, MH_KEY_HUBS, mhCoordsFor } from "@/data/mh-cities";
import { WB_BENCHES, WB_CITIES, WB_CITY_NAMES, WB_KEY_HUBS, wbCoordsFor } from "@/data/wb-cities";
import { BR_BENCHES, BR_CITIES, BR_CITY_NAMES, BR_KEY_HUBS, brCoordsFor } from "@/data/br-cities";
import { RJ_BENCHES, RJ_CITIES, RJ_CITY_NAMES, RJ_KEY_HUBS, rjCoordsFor } from "@/data/rj-cities";
import { AP_BENCHES, AP_CITIES, AP_CITY_NAMES, AP_KEY_HUBS, apCoordsFor } from "@/data/ap-cities";
import { KA_BENCHES, KA_CITIES, KA_CITY_NAMES, KA_KEY_HUBS, kaCoordsFor } from "@/data/ka-cities";
import { MP_BENCHES, MP_CITIES, MP_CITY_NAMES, MP_KEY_HUBS, mpCoordsFor } from "@/data/mp-cities";

export interface StateConfig {
  name: StateName;
  code: string;
  placeKind: "district" | "city";
  cities: Record<string, Coordinates>;
  cityNames: string[];
  keyHubs: readonly string[];
  cityLabels?: Record<string, string>;
  benches: Record<string, Coordinates>;
  benchLabels: Record<string, string>;
  coordsFor: (name: string) => Coordinates | null;
  polygon: readonly (readonly [number, number])[];
  tagline: { text: string; lang: string };
  langTaglines?: Record<string, { text: string; lang: string }>;
  dropdownPlaceholder: string;
  courtsInfo: {
    highCourtName: string;
    principalSeat: string;
    benches: string[];
    districtCourts: string;
  };
  note?: string;
}

export const STATE_CONFIGS: readonly StateConfig[] = [
  {
    name: "Uttar Pradesh",
    code: "up",
    placeKind: "district",
    cities: UP_DISTRICTS,
    cityNames: DISTRICT_NAMES,
    keyHubs: KEY_HUBS,
    cityLabels: DISTRICT_LABEL,
    benches: {
      Prayagraj: HC_BENCHES["Allahabad High Court (Prayagraj)"],
      Lucknow: HC_BENCHES["Allahabad High Court (Lucknow Bench)"],
    },
    benchLabels: {
      Prayagraj: "Prayagraj Bench",
      Lucknow: "Lucknow Bench",
    },
    coordsFor,
    polygon: [
      [30.4, 77.55], [29.5, 78.9], [28.9, 80.1], [27.5, 83.85],
      [26.7, 83.95], [26.0, 84.05], [25.5, 83.78], [24.45, 83.32],
      [24.0, 83.1], [24.65, 82.45], [25.05, 81.2], [25.2, 79.8],
      [25.2, 78.7], [24.45, 78.6], [24.45, 78.15], [25.4, 78.3],
      [25.8, 78.8], [26.65, 78.0], [27.05, 77.65], [27.6, 77.45],
      [28.35, 77.45], [28.75, 77.3], [29.95, 77.15],
    ],
    tagline: { text: "धर्मो रक्षति रक्षित", lang: "sa" },
    langTaglines: {
      bns: { text: "न्याय ही धरम आय", lang: "bns" },
    },
    courtsInfo: {"highCourtName":"High Court of Judicature at Allahabad","principalSeat":"Prayagraj","benches":["Lucknow Bench"],"districtCourts":"75 District & Sessions Courts across Uttar Pradesh"},
    dropdownPlaceholder: "All 75 districts of Uttar Pradesh…",
  },
  {
    name: "Maharashtra",
    code: "mh",
    placeKind: "city",
    cities: MH_CITIES,
    cityNames: MH_CITY_NAMES,
    keyHubs: MH_KEY_HUBS,
    benches: {
      Mumbai: MH_BENCHES["Bombay High Court (Mumbai)"],
      Nagpur: MH_BENCHES["Bombay High Court (Nagpur Bench)"],
      Aurangabad: MH_BENCHES["Bombay High Court (Aurangabad Bench)"],
    },
    benchLabels: {
      Mumbai: "Mumbai Principal Seat",
      Nagpur: "Nagpur Bench",
      Aurangabad: "Aurangabad Bench",
    },
    coordsFor: mhCoordsFor,
    polygon: [
      [22.0, 74.2], [21.2, 75.6], [21.15, 76.5], [21.55, 77.6],
      [21.5, 80.6], [19.0, 80.9], [18.6, 79.9], [19.5, 77.8],
      [17.5, 76.9], [16.5, 74.6], [15.62, 73.65], [19.0, 72.65],
      [20.2, 72.7], [21.3, 73.6],
    ],
    tagline: { text: "न्याय हाच धर्म", lang: "mr" },
    courtsInfo: {"highCourtName":"High Court of Judicature at Bombay","principalSeat":"Mumbai","benches":["Nagpur Bench","Aurangabad Bench"],"districtCourts":"District & Sessions Courts across Mumbai, Pune, Thane, Nashik, Solapur & more"},
    dropdownPlaceholder: "More Maharashtra cities…",
    note: "Bombay High Court public rolls redact enrolment years (MAH/XXXX/XXXX), and Senior Advocate / Bar Council notifications do not publish enrolment numbers.",
  },
  {
    name: "West Bengal",
    code: "wb",
    placeKind: "city",
    cities: WB_CITIES,
    cityNames: WB_CITY_NAMES,
    keyHubs: WB_KEY_HUBS,
    benches: {
      Kolkata: WB_BENCHES["Calcutta High Court (Kolkata)"],
      Jalpaiguri: WB_BENCHES["Calcutta High Court (Jalpaiguri Circuit Bench)"],
    },
    benchLabels: {
      Kolkata: "Kolkata Principal Seat",
      Jalpaiguri: "Jalpaiguri Circuit Bench",
    },
    coordsFor: wbCoordsFor,
    polygon: [
      [27.22, 88.0], [27.15, 88.95], [26.65, 89.88], [26.15, 89.8],
      [25.2, 88.9], [24.0, 88.95], [21.55, 89.1], [21.55, 87.35],
      [22.25, 86.75], [23.15, 85.82], [23.95, 86.75], [24.75, 87.85],
      [25.55, 87.9], [26.15, 88.15], [26.65, 88.0],
    ],
    tagline: { text: "ন্যায়ই ধর্ম", lang: "bn" },
    courtsInfo: {"highCourtName":"High Court at Calcutta","principalSeat":"Kolkata","benches":["Jalpaiguri Circuit Bench"],"districtCourts":"District & Sessions Courts across West Bengal"},
    dropdownPlaceholder: "More West Bengal cities…",
    note: "Includes Calcutta High Court Senior Advocates (Nov 2024), CHC panel members, and Supreme Court practitioners. Enrolment numbers are shown where publicly listed.",
  },
  {
    name: "Bihar",
    code: "br",
    placeKind: "city",
    cities: BR_CITIES,
    cityNames: BR_CITY_NAMES,
    keyHubs: BR_KEY_HUBS,
    benches: {
      Patna: BR_BENCHES["Patna High Court (Patna)"],
    },
    benchLabels: {
      Patna: "Patna Principal Seat",
    },
    coordsFor: brCoordsFor,
    polygon: [
      [27.52, 83.85], [27.3, 85.0], [26.6, 87.95], [26.35, 88.2],
      [25.95, 87.95], [25.25, 87.85], [24.55, 87.0], [24.28, 85.2],
      [24.45, 83.32], [25.5, 83.78], [26.0, 84.05], [26.7, 83.95],
    ],
    tagline: { text: "न्याय ही धर्म बा", lang: "bho" },
    langTaglines: {
      bho: { text: "न्याय ही धर्म बा", lang: "bho" },
      mai: { text: "न्याय टा धर्म अछि", lang: "mai" },
      mag: { text: "न्याय ही धर्म हइ", lang: "mag" },
      ur: { text: "انصاف ہی دھرم ہے", lang: "ur" },
    },
    courtsInfo: {"highCourtName":"High Court of Judicature at Patna","principalSeat":"Patna","benches":[],"districtCourts":"District & Sessions Courts across 38 districts of Bihar"},
    dropdownPlaceholder: "More Bihar cities…",
    note: "Includes Patna High Court Senior Advocates (Jan 2025 batch & senior roll), Advocate General listings, and BSBC-enrolled advocates. PHC bulk notifications do not publish enrolment numbers.",
  },
  {
    name: "Rajasthan",
    code: "rj",
    placeKind: "city",
    cities: RJ_CITIES,
    cityNames: RJ_CITY_NAMES,
    keyHubs: RJ_KEY_HUBS,
    benches: {
      Jodhpur: RJ_BENCHES["Rajasthan High Court (Jodhpur)"],
      Jaipur: RJ_BENCHES["Rajasthan High Court (Jaipur Bench)"],
    },
    benchLabels: {
      Jodhpur: "Jodhpur Principal Seat",
      Jaipur: "Jaipur Bench",
    },
    coordsFor: rjCoordsFor,
    polygon: [
      [30.18, 73.88], [29.6, 75.0], [28.25, 76.0], [27.95, 76.95],
      [27.45, 77.45], [27.15, 77.6], [26.65, 78.0], [26.4, 77.6],
      [25.2, 76.6], [24.65, 75.6], [24.75, 74.7], [23.95, 74.7],
      [23.1, 74.45], [24.1, 73.0], [24.6, 71.95], [25.45, 70.9],
      [26.9, 69.5], [28.0, 70.5], [29.1, 72.6],
    ],
    tagline: { text: "न्याय ही धरम है", lang: "mwr" },
    langTaglines: {
      pa: { text: "ਨਿਆਂ ਹੀ ਧਰਮ ਹੈ", lang: "pa" },
    },
    courtsInfo: {"highCourtName":"High Court of Judicature for Rajasthan","principalSeat":"Jodhpur","benches":["Jaipur Bench"],"districtCourts":"District & Sessions Courts across Rajasthan"},
    dropdownPlaceholder: "More Rajasthan cities…",
    note: "Includes Rajasthan High Court Designated Senior Advocates (Jaipur Bench & Jodhpur Principal Seat) and Rules 2026 applicants with published Bar Council of Rajasthan enrolment numbers (R/XXXX/YYYY).",
  },
  {
    name: "Andhra Pradesh",
    code: "ap",
    placeKind: "city",
    cities: AP_CITIES,
    cityNames: AP_CITY_NAMES,
    keyHubs: AP_KEY_HUBS,
    benches: {
      Amaravati: AP_BENCHES["High Court of Andhra Pradesh (Amaravati)"],
    },
    benchLabels: {
      Amaravati: "Amaravati Principal Seat",
    },
    coordsFor: apCoordsFor,
    polygon: [
      [19.15, 84.78], [18.95, 83.4], [18.3, 82.6], [17.75, 81.1],
      [17.15, 80.85], [16.85, 80.15], [16.5, 79.35], [16.05, 78.55],
      [15.95, 77.2], [15.1, 77.15], [14.4, 76.78], [13.68, 77.45],
      [13.62, 78.35], [12.8, 78.38], [13.3, 79.7], [13.55, 80.35],
      [15.2, 80.25], [16.0, 81.3], [17.0, 82.45], [17.85, 83.6],
      [18.65, 84.65],
    ],
    tagline: { text: "న్యాయమే ధర్మం", lang: "te" },
    langTaglines: {
      ur: { text: "انصاف ہی دھرم ہے", lang: "ur" },
    },
    courtsInfo: {"highCourtName":"High Court of Andhra Pradesh","principalSeat":"Amaravati","benches":[],"districtCourts":"District & Sessions Courts across Visakhapatnam, Vijayawada, Guntur, Kurnool, Nellore & more"},
    dropdownPlaceholder: "More Andhra Pradesh cities…",
    note: "Includes High Court of Andhra Pradesh (Amaravati) Designated Senior Advocates, BCAP Elected Members (2026), and COP-verified practising advocates. Full AP/XXXX/YYYY enrolment numbers are shown where published.",
  },
  {
    name: "Karnataka",
    code: "ka",
    placeKind: "city",
    cities: KA_CITIES,
    cityNames: KA_CITY_NAMES,
    keyHubs: KA_KEY_HUBS,
    benches: {
      Bengaluru: KA_BENCHES["High Court of Karnataka (Bengaluru)"],
      Dharwad: KA_BENCHES["High Court of Karnataka (Dharwad Bench)"],
      Kalaburagi: KA_BENCHES["High Court of Karnataka (Kalaburagi Bench)"],
    },
    benchLabels: {
      Bengaluru: "Bengaluru Principal Bench",
      Dharwad: "Dharwad Bench",
      Kalaburagi: "Kalaburagi Bench",
    },
    coordsFor: kaCoordsFor,
    polygon: [
      [18.45, 77.55], [17.55, 77.65], [16.25, 77.55], [15.95, 77.18],
      [15.1, 77.12], [14.4, 76.75], [13.68, 77.45], [13.62, 78.35],
      [12.8, 78.35], [12.75, 77.7], [11.65, 77.25], [11.75, 76.25],
      [12.2, 75.7], [12.75, 74.82], [14.85, 74.08], [15.05, 74.3],
      [15.65, 74.3], [16.5, 74.55], [17.45, 76.85], [18.1, 77.25],
    ],
    tagline: { text: "ನ್ಯಾಯವೇ ಧರ್ಮ", lang: "kn" },
    langTaglines: {
      ur: { text: "انصاف ہی دھرم ہے", lang: "ur" },
    },
    courtsInfo: {"highCourtName":"High Court of Karnataka","principalSeat":"Bengaluru","benches":["Dharwad Bench","Kalaburagi Bench"],"districtCourts":"District & Sessions Courts across Bengaluru, Mysuru, Mangaluru, Belagavi & more"},
    dropdownPlaceholder: "More Karnataka cities…",
    note: "Includes High Court of Karnataka (Bengaluru, Dharwad & Kalaburagi Benches) Designated Senior Advocates and KSBC Elected Members. Exact KAR/XXXX/YYYY numbers are shown where cited in court orders.",
  },
  {
    name: "Madhya Pradesh",
    code: "mp",
    placeKind: "city",
    cities: MP_CITIES,
    cityNames: MP_CITY_NAMES,
    keyHubs: MP_KEY_HUBS,
    benches: {
      Jabalpur: MP_BENCHES["MP High Court (Jabalpur)"],
      Indore: MP_BENCHES["MP High Court (Indore Bench)"],
      Gwalior: MP_BENCHES["MP High Court (Gwalior Bench)"],
    },
    benchLabels: {
      Jabalpur: "Jabalpur Principal Seat",
      Indore: "Indore Bench",
      Gwalior: "Gwalior Bench",
    },
    coordsFor: mpCoordsFor,
    polygon: [
      [26.85, 78.1], [26.65, 78.0], [25.8, 78.8], [25.4, 78.3],
      [24.45, 78.15], [24.45, 78.6], [25.2, 78.7], [25.2, 79.8],
      [25.05, 81.2], [24.65, 82.45], [24.1, 82.85], [23.25, 81.9],
      [22.65, 81.65], [21.65, 80.7], [21.5, 78.9], [21.55, 77.6],
      [21.15, 76.5], [21.2, 75.6], [21.5, 74.4], [22.4, 74.05],
      [23.1, 74.45], [23.95, 74.7], [24.75, 74.7], [24.65, 75.6],
      [25.2, 76.6], [26.4, 77.6],
    ],
    tagline: { text: "न्याय ही धरम आय", lang: "bns" },
    langTaglines: {
      hi: { text: "न्याय ही धर्म है", lang: "hi" },
      bns: { text: "न्याय ही धरम आय", lang: "bns" },
    },
    courtsInfo: {"highCourtName":"High Court of Madhya Pradesh","principalSeat":"Jabalpur","benches":["Indore Bench","Gwalior Bench"],"districtCourts":"District & Sessions Courts across Bhopal, Ujjain, Rewa, Sagar & more"},
    dropdownPlaceholder: "More Madhya Pradesh cities…",
    note: "Includes High Court of Madhya Pradesh (Jabalpur Principal Seat, Indore & Gwalior Benches) Senior Advocates (Feb & Dec 2024 batches), State Bar Council of MP members, and SC Collegium 2026 recommendations. SBCMP/MP enrolment numbers are shown where publicly listed.",
  },
];

export const STATE_NAMES: StateName[] = STATE_CONFIGS.map((s) => s.name);

export const STATE_MAP: Record<StateName, StateConfig> = Object.fromEntries(
  STATE_CONFIGS.map((s) => [s.name, s]),
);
