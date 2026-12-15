import { resolveLocationCoords, type LatLng } from "@/lib/geoUP";

export type CourtTier = "District Court" | "High Court" | "Supreme Court";

export interface Advocate {
  id: string;
  name: string;
  yearsLabel: string;
  yearsNumeric: number;
  courtRaw: string;
  eligibleTiers: CourtTier[];
  enrolmentNo: string;
  location: string;
  coords: LatLng;
  designation: string;
  source: string;
}

interface RawRow {
  sno: number;
  name: string;
  years: string | number;
  court: string;
  tiers: CourtTier[];
  enrolment: string;
  location: string;
  notes: string;
  source: string;
}

const RAW_UP_LAWYERS: RawRow[] = [
  { sno: 1, name: "S. C. Maheshwari", years: "40+", court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "Designated 1985", location: "Prayagraj", notes: "Senior Advocate", source: "AHC Senior List May 2025" },
  { sno: 2, name: "Sudhir Chand Agarwal", years: 62, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "9827/1964", location: "Prayagraj", notes: "Senior Advocate (designated 1987)", source: "AHC Senior List May 2025" },
  { sno: 3, name: "Rakesh Dwivedi", years: 51, court: "High Court (Allahabad)", tiers: ["High Court", "Supreme Court"], enrolment: "1746/1975", location: "Prayagraj", notes: "Senior Advocate", source: "AHC Senior List May 2025" },
  { sno: 4, name: "G. S. Chaturvedi", years: 54, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "923/1972", location: "Prayagraj", notes: "Senior Advocate", source: "AHC Senior List May 2025" },
  { sno: 5, name: "N. C. Rajvanshi", years: 64, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "6268/1962", location: "Prayagraj", notes: "Senior Advocate", source: "AHC Senior List May 2025" },
  { sno: 6, name: "T. P. Singh", years: 58, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "292/1968", location: "Prayagraj", notes: "Senior Advocate", source: "AHC Senior List May 2025" },
  { sno: 7, name: "Dinesh Dwivedi", years: 47, court: "High Court (Allahabad)", tiers: ["High Court", "Supreme Court"], enrolment: "1145/1979", location: "Prayagraj", notes: "Senior Advocate", source: "AHC Senior List May 2025" },
  { sno: 8, name: "Ashok Khare", years: 47, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "878/1979", location: "Prayagraj", notes: "Senior Advocate", source: "AHC Senior List May 2025" },
  { sno: 9, name: "Vijay Bahadur Singh", years: 64, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "6702/1962", location: "Prayagraj", notes: "Senior Advocate", source: "AHC Senior List May 2025" },
  { sno: 10, name: "Satish Trivedi", years: 57, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "864/1969", location: "Prayagraj", notes: "Senior Advocate", source: "AHC Senior List May 2025" },
  { sno: 11, name: "Navin Sinha", years: 51, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "569/1975", location: "Prayagraj", notes: "Senior Advocate", source: "AHC Senior List May 2025" },
  { sno: 12, name: "Ashok Kumar Srivastava", years: 57, court: "High Court / Supreme Court", tiers: ["High Court", "Supreme Court"], enrolment: "D/208/1969", location: "Noida / Delhi", notes: "Senior Advocate; also SC practice", source: "AHC Senior List May 2025" },
  { sno: 13, name: "Amarendra Nath Singh", years: 41, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "03318/1985", location: "Prayagraj", notes: "Senior Advocate; Bar Council member", source: "AHC Senior List + UP Bar Council" },
  { sno: 14, name: "Ajay Kumar Mishra", years: "40+", court: "High Court (Lucknow) / AG", tiers: ["High Court", "Supreme Court"], enrolment: "Sr. Advocate", location: "Lucknow", notes: "Advocate General of Uttar Pradesh", source: "UP Bar Council members list" },
  { sno: 15, name: "Shreenath Tripathi", years: 41, court: "High Court", tiers: ["High Court"], enrolment: "UP4138/85", location: "Varanasi", notes: "Member, Bar Council of India", source: "UP Bar Council" },
  { sno: 16, name: "Ajay Kumar Singh", years: 36, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "3649/1990", location: "Prayagraj", notes: "Senior Advocate (designated Nov 2025)", source: "AHC Notification 05.11.2025" },
  { sno: 17, name: "Akhilesh Kumar Srivastava", years: 41, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "1018/1985", location: "Prayagraj", notes: "Senior Advocate (designated Nov 2025)", source: "AHC Notification 05.11.2025" },
  { sno: 18, name: "Akhilesh Singh", years: 32, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "5168/1994", location: "Prayagraj", notes: "Senior Advocate (designated Nov 2025)", source: "AHC Notification 05.11.2025" },
  { sno: 19, name: "Alka Verma", years: 38, court: "High Court (Lucknow)", tiers: ["High Court"], enrolment: "2392/1988", location: "Lucknow", notes: "Senior Advocate (designated Nov 2025)", source: "AHC Notification 05.11.2025" },
  { sno: 20, name: "Alok Kumar Yadav", years: 27, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "13823/1999", location: "Prayagraj", notes: "Senior Advocate (designated Nov 2025)", source: "AHC Notification 05.11.2025" },
  { sno: 21, name: "Amit Daga", years: 27, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "3493/1999", location: "Prayagraj", notes: "Senior Advocate (designated Nov 2025)", source: "AHC Notification 05.11.2025" },
  { sno: 22, name: "Amit Krishan", years: 31, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "4710/1995", location: "Prayagraj", notes: "Senior Advocate (designated Nov 2025)", source: "AHC Notification 05.11.2025" },
  { sno: 23, name: "Anand Mani Tripathi", years: 36, court: "High Court (Lucknow)", tiers: ["High Court"], enrolment: "3483/1990", location: "Lucknow", notes: "Senior Advocate (designated Nov 2025)", source: "AHC Notification 05.11.2025" },
  { sno: 24, name: "Anil Kumar Mehrotra", years: 39, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "4604/1987", location: "Prayagraj", notes: "Senior Advocate (designated Nov 2025)", source: "AHC Notification 05.11.2025" },
  { sno: 25, name: "Anita Tripathi", years: "30+", court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "AHC-SR-2025", location: "Prayagraj", notes: "Senior Advocate (designated Nov 2025)", source: "AHC Notification 05.11.2025" },
  { sno: 26, name: "Archana Singh", years: "30+", court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "AHC-SR-2025", location: "Prayagraj", notes: "Senior Advocate (designated Nov 2025)", source: "AHC Notification 05.11.2025" },
  { sno: 27, name: "Arti Raje", years: "30+", court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "AHC-SR-2025", location: "Prayagraj", notes: "Senior Advocate (designated Nov 2025)", source: "AHC Notification 05.11.2025" },
  { sno: 28, name: "Bushra Maryam", years: "25+", court: "High Court", tiers: ["High Court"], enrolment: "AHC-SR-2025", location: "UP", notes: "Senior Advocate (designated Nov 2025)", source: "AHC Notification 05.11.2025" },
  { sno: 29, name: "Tarun Agrawal", years: "25+", court: "High Court", tiers: ["High Court"], enrolment: "AHC-SR-2025", location: "UP", notes: "Senior Advocate (designated Nov 2025)", source: "AHC Notification 05.11.2025" },
  { sno: 30, name: "Vikrant Rana", years: "25+", court: "High Court", tiers: ["High Court"], enrolment: "AHC-SR-2025", location: "UP", notes: "Senior Advocate (designated Nov 2025)", source: "AHC Notification 05.11.2025" },
  { sno: 31, name: "Shad Azam", years: 8, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "3812/2018", location: "Prayagraj", notes: "Chamber in High Court", source: "AHC Roll of Advocates Part-A" },
  { sno: 32, name: "Saurabh Yadav", years: 5, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "13234/2021", location: "Prayagraj", notes: "Chamber: Tribhuvan Upadhyay Hall", source: "AHC Roll of Advocates Part-A" },
  { sno: 33, name: "Akash Tripathi", years: 11, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "4515A/2015", location: "Prayagraj", notes: "Chamber: New Building", source: "AHC Roll of Advocates Part-A" },
  { sno: 34, name: "Akhilesh Pratap Singh", years: 6, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "3568/2020", location: "Prayagraj", notes: "Roll of Advocates Part-A", source: "AHC Roll of Advocates Part-A" },
  { sno: 35, name: "Alok Ranjan Mishra", years: 7, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "08163/2019", location: "Prayagraj", notes: "Roll of Advocates Part-A", source: "AHC Roll of Advocates Part-A" },
  { sno: 36, name: "Vipul Agarwal", years: 6, court: "High Court (Allahabad)", tiers: ["High Court"], enrolment: "03009/2020", location: "Prayagraj", notes: "Chamber No-173, Old Building", source: "AHC Roll of Advocates Part-A" },
  { sno: 37, name: "Vinod Kumar Maurya", years: 19, court: "High Court (Lucknow)", tiers: ["High Court"], enrolment: "UP 922/2007", location: "Lucknow", notes: "Lucknow Bench Roll Part-B", source: "AHC Lucknow Bench Roll Part-B" },
  { sno: 38, name: "Fariya Fatima Jeelani", years: 7, court: "High Court (Lucknow)", tiers: ["High Court"], enrolment: "UP 13295/2019", location: "Lucknow", notes: "Lucknow Bench Roll Part-B", source: "AHC Lucknow Bench Roll Part-B" },
  { sno: 39, name: "Rajesh Kumar Tripathi", years: 33, court: "High Court (Lucknow)", tiers: ["High Court"], enrolment: "UP 937/1993", location: "Lucknow", notes: "High Court Bar Association", source: "AHC Lucknow Bench Roll Part-B" },
  { sno: 40, name: "Anand Prakash Sen", years: 40, court: "District / High Court", tiers: ["District Court", "High Court"], enrolment: "UP2518/1986", location: "Lucknow", notes: "Empanelled for District & High Courts", source: "Public empanelment list (Lucknow Division)" },
  { sno: 41, name: "Adarsh Mahendra", years: 17, court: "District Court (Lucknow)", tiers: ["District Court"], enrolment: "UP B06204/09", location: "Lucknow", notes: "Empanelled District Court Advocate", source: "Public empanelment list" },
];

export const UP_LAWYERS: Advocate[] = RAW_UP_LAWYERS.map((r) => {
  const numeric =
    typeof r.years === "number"
      ? r.years
      : parseInt(String(r.years).replace(/\D/g, ""), 10) || 10;
  return {
    id: `up-adv-${r.sno}`,
    name: r.name,
    yearsLabel: typeof r.years === "number" ? `${r.years} Yrs` : `${r.years} Yrs`,
    yearsNumeric: numeric,
    courtRaw: r.court,
    eligibleTiers: r.tiers,
    enrolmentNo: r.enrolment,
    location: r.location,
    coords: resolveLocationCoords(r.location),
    designation: r.notes,
    source: r.source,
  };
});
