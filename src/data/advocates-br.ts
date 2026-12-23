import type { Row } from "@/data/build";

/**
 * Source: Bihar_Lawyers_Sample_Top40.xlsx (40 advocates).
 * Public sample from Patna High Court Senior Advocate designations (08 Jan 2025 batch of 30),
 * long-standing Senior Advocates, Advocate General records, and eCourtsIndia / BSBC verified listings.
 * Full enrolment numbers are not published in PHC bulk notifications (kept as null).
 */
const SR_NOTE = "Senior Advocate (designated 08 Jan 2025)";
const SR_WOMAN_NOTE = "Senior Advocate (designated 08 Jan 2025); woman advocate";
const S_NOTIF = "PHC Notification 08.01.2025";
const S_ECOURTS = "eCourtsIndia / BSBC";

export const ROWS_BR: Row[] = [
  ["Dharmeshwar Mishra", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Ansul (Anshul)", "15+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Syed Firoz Raza", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Sarvesh Kumar Singh", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Jitendra Prasad Singh", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Santosh Kumar", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Ajay Kumar @ Ajay", "15+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Namrata Mishra", "15+", null, "Patna High Court", null, "Patna", SR_WOMAN_NOTE, S_NOTIF, null],
  ["Alok Kumar", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Prasoon Sinha", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Satyabir Bharti", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Alok Kumar Sinha", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Shekhar Singh", "15+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Anand Kumar Ojha", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Rajiv Kumar Singh", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Syed Masleh Uddin Ashraf", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Alok Kumar Chaudhary", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Archana Sinha", "15+", null, "Patna High Court", null, "Patna", SR_WOMAN_NOTE, S_NOTIF, null],
  ["Sajid Salim Khan", "15+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Pradeep Kumar", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Manoj Priyadarshi", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Abhinav Shrivastava", "15+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Binodanand Mishra", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Raju Giri", "15+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Gouranga Chatterjee", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Rajesh Kumar Singh", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Sanjeev Kumar Mishra", "20+", null, "Patna High Court", null, "Patna", "Senior Advocate (designated 08 Jan 2025); also active in PHCAA elections", S_NOTIF, null],
  ["D.V. Pathy", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Sudhanshu Kumar Lal", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Ashish Giri", "20+", null, "Patna High Court", null, "Patna", SR_NOTE, S_NOTIF, null],
  ["Shashi Shekhar Dwivedi", "40+", null, "Patna High Court", null, "Patna", "Senior Advocate (designated 01.12.1984); long-standing", "PHC Senior Advocates List as on 08.01.2025", null],
  ["Vinod Kumar Kanth", "35+", null, "Patna High Court", null, "Patna", "Senior Advocate; frequently appears in reported matters", "PHC Senior Advocates List / judgments", null],
  ["Yogesh Chandra Verma", "25+", null, "Patna High Court", null, "Patna", "Senior / leading advocate; PHCAA President candidate 2026; Bar Council member", "PHCAA Election 2026 / BSBC", null],
  ["S.D. Sanjay (Satya Darshi Sanjay)", "30+", null, "Patna High Court / Supreme Court", null, "Patna", "Advocate General of Bihar (appointed 2026); formerly ASG", "Bihar Law Dept notification June 2026", "Also New Delhi"],
  ["P.K. Shahi (Prashant Kumar Shahi)", "30+", null, "Patna High Court", null, "Patna", "Former Advocate General of Bihar", "Public records / judgments", null],
  ["Shubh Bansal", null, null, "Patna High Court", null, "Patna", "Verified Advocate (civil, writ, anticipatory bail etc.)", S_ECOURTS, null],
  ["Ajay Prasad", null, null, "Patna High Court / District Courts", null, "Patna", "Verified Advocate (Padmaja Law Associates)", S_ECOURTS, null],
  ["Deep Raj", null, null, "Patna High Court", null, "Patna", "Verified Advocate", S_ECOURTS, null],
  ["Ashish Ranjan Garg", null, null, "Patna High Court", null, "Patna", "Verified Advocate (bail, appeal, civil)", S_ECOURTS, null],
  ["Sunny Kumar", null, null, "Patna High Court", null, "Patna", "Verified Advocate (civil, original suit, anticipatory bail)", S_ECOURTS, null],
];
