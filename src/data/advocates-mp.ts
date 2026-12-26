import type { Row } from "@/data/build";

/**
 * Source: MP_Lawyers_Sample_Top120.xlsx (91 unique advocates).
 * Compiled from High Court of Madhya Pradesh Senior Advocate designations (Feb & Dec 2024),
 * Permanent Committee interview lists, State Bar Council of MP lists, and SC Collegium 2026 notices.
 */
const C_MPHC = "MP High Court";
const C_MPHC_DC = "MP High Court / District Courts";
const C_DC_HC = "District Court / High Court";

const N_SR_DEC24 = "Senior Advocate (designated Dec 2024)";
const N_SR_DEC24_W = "Senior Advocate (designated Dec 2024); woman advocate";
const N_SR_FEB24 = "Senior Advocate (designated Feb 2024)";
const N_APP_DEC24 = "Applicant for Senior designation (interview Dec 2024)";
const N_BC = "Bar Council member";
const N_BC_PUB = "Bar Council member (public lists)";
const N_BC_CO = "Bar Council Co-Chairman (public lists)";
const N_COLL_26 = "Recommended for elevation as HC Judge (SC Collegium Oct 2026)";
const N_COLL_26_W = "Recommended for elevation as HC Judge (SC Collegium Oct 2026); woman advocate";
const N_PUB_24 = "Name appeared in Senior designation related public notices";

const S_DEC24 = "MPHC Notification / Permanent Committee 2024";
const S_FEB24 = "MPHC Notification A/1620 dt. 26.02.2024";
const S_INT24 = "MPHC Interview Notice Dec 2024";
const S_SBCMP = "State Bar Council of MP";
const S_COLL26 = "SC Collegium resolution 2026";
const S_PUB24 = "MPHC public notices 2024";
const S_MEDIA = "Media reports";

export const ROWS_MP: Row[] = [
  ["Aditya Sanghi", "30+", 1994, C_MPHC, "SBCMP/1533/1994", "Jabalpur", N_SR_DEC24, S_DEC24, "Also Indore"],
  ["Amit Seth", "21+", 2003, C_MPHC, "SBCMP/508/2003", "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Anjali Banerjee", "42+", 1982, C_MPHC, "SBCMP/508/1982", "Jabalpur", N_SR_DEC24_W, S_DEC24, "Also Indore"],
  ["Arpan Pawar", "28+", 1996, C_MPHC, "SBCMP/2881/1996", "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Ashok Lalwani", "44+", 1980, C_MPHC, "SBCMP/468/1980", "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Harpreet Singh Ruprah", "25+", 1999, C_MPHC, "SBCMP/2532/1999", "Jabalpur", N_SR_DEC24, S_DEC24, "Also Indore"],
  ["Jitendra Kumar Sharma", "31+", 1993, C_MPHC, "SBCMP/244/1993", "Jabalpur", "Senior Advocate (designated Dec 2024); also BCI / Bar Council related", S_DEC24, null],
  ["Manoj Munshi", "21+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, "Also Indore"],
  ["Mohammed Ali", "42+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Narinderpal Singh Ruprah", "40+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, "Also Indore"],
  ["Prahlad Choudhary", "20+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Prakash Upadhyay", "19+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Pushpendra Yadav", "24+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Radhe Lal Gupta", "46+", null, C_MPHC, null, "Jabalpur", "Senior Advocate (designated Dec 2024); former / related to Bar Council leadership", S_DEC24, null],
  ["Rajnish Kumar Sanghi", "48+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Rameshwar P Singh Thakur", "23+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Shashank Verma", "24+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Shekhar Sharma", "29+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Siddharth Gulatee", "19+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Sudha Shrivastava", "30+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24_W, S_DEC24, null],
  ["Sunil Gupta", "24+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Udayan Tiwari", "37+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Virendra Sharma", "23+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Vishal Baheti", "26+", null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, "Also Indore"],
  ["Vivek Khedkar", null, null, C_MPHC, null, "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Vivek Sharan", null, null, C_MPHC, null, "Indore", "Senior Advocate (designated Dec 2024); recommended for elevation as HC Judge (2026 Collegium)", "MPHC Notification / SC Collegium 2026", null],
  ["Vivek Singh", 28, 1998, C_MPHC, "SBCMP/1053/1998", "Jabalpur", N_SR_DEC24, S_DEC24, null],
  ["Devendra Kumar Dixit", "48+", 1976, C_MPHC, "MP/798/1976", "Jabalpur", N_SR_FEB24, S_FEB24, null],
  ["Anoop Nair", "27+", 1997, C_MPHC, "MP/1140/1997", "Jabalpur", N_SR_FEB24, S_FEB24, null],
  ["Nidhi Patankar", "27+", 1997, C_MPHC, "MP/1662/1997", "Gwalior", "Senior Advocate (designated Feb 2024); woman advocate", S_FEB24, null],
  ["Harish Kumar Dixit", "20+", 2004, C_MPHC, "MP/1/2004", "Gwalior", N_SR_FEB24, S_FEB24, null],
  ["Manoj Dwivedi", "33+", 1993, C_MPHC, null, "Indore", "Advocate General of Madhya Pradesh (appointed Dec 2026); formerly AAG", "State Law Dept notification Dec 2026", null],
  ["Prashant Singh", null, null, C_MPHC, null, "Jabalpur", "Former Advocate General of Madhya Pradesh (relieved Dec 2026); Senior Advocate", "Public records / State notifications", "Also Indore"],
  ["Abhishek Arjaria", 24, 2002, C_MPHC, "SBCMP/1558/2002", "Jabalpur", N_APP_DEC24, S_INT24, null],
  ["Ashish Gupta", 32, 1994, C_MPHC, "SBCMP/1188/1994", "Jabalpur", N_APP_DEC24, S_INT24, null],
  ["Deepesh Joshi", 33, 1993, C_MPHC, "SBCMP/2049/1993", "Jabalpur", N_APP_DEC24, S_INT24, null],
  ["Devendra Kumar Tripathi", 27, 1999, C_MPHC, "SBCMP/3781/1999", "Jabalpur", N_APP_DEC24, S_INT24, null],
  ["Guru Prasanna Singh Parihar", 31, 1995, C_MPHC, "SBCMP/1798/1995", "Jabalpur", N_APP_DEC24, S_INT24, null],
  ["Lokesh Achhara", 16, 2010, C_MPHC, "SBCMP/934/2010", "Jabalpur", N_APP_DEC24, S_INT24, null],
  ["Manish Tiwari", null, null, C_MPHC, null, "Jabalpur", "Applicant / Bar Council related", "MPHC / Bar Council public info", null],
  ["Yash Soni", 15, 2011, C_MPHC, "SBCMP/1194/2011", "Jabalpur", N_APP_DEC24, S_INT24, null],
  ["Yawar Mustufa Khan", 26, 2000, C_MPHC, "SBCMP/640/2000", "Jabalpur", N_APP_DEC24, S_INT24, null],
  ["Shailendra Verma", null, null, C_MPHC_DC, null, "Jabalpur", "Chairman, State Bar Council of MP (public member list)", S_SBCMP, null],
  ["Pratibha Walia", null, null, C_MPHC, null, "Indore", "Vice Chairman, State Bar Council of MP; woman advocate", S_SBCMP, null],
  ["Gaurav Mishra", 12, 2014, C_MPHC, null, "Gwalior", "Treasurer, State Bar Council of MP", "State Bar Council of MP / reports 2026", null],
  ["Hitoshi Jay Hardia (Jay Hardia)", null, null, C_MPHC, null, "Indore", "BCI Representative / Bar Council member", S_SBCMP, null],
  ["Rakesh Singh Bhadoria", null, null, C_MPHC, null, "Indore", N_BC, S_SBCMP, null],
  ["Akhlesh Kumar Saxena", null, null, C_MPHC, null, "Indore", N_BC, S_SBCMP, null],
  ["Sandeep Mehta", null, null, C_MPHC_DC, null, "Ujjain", N_BC, S_SBCMP, null],
  ["Narendra Kumar Jain", null, null, C_MPHC, null, "Indore", N_BC, S_SBCMP, null],
  ["Dr. Vijay Kumar Chaudhary", null, null, C_MPHC, null, "Bhopal", "Bar Council member / Co-Chairman", S_SBCMP, null],
  ["Rajesh Kumar Shukla", null, null, C_MPHC, null, "Gwalior", N_COLL_26, S_COLL26, null],
  ["Kanak Gaharwar (Kanak Lata Singh)", null, null, C_MPHC, null, "Jabalpur", N_COLL_26_W, S_COLL26, null],
  ["Bhakti Vyas", null, null, C_MPHC, null, "Indore", N_COLL_26_W, S_COLL26, null],
  ["Shreyas Pandit", null, null, C_MPHC, null, "Jabalpur", N_COLL_26, S_COLL26, null],
  ["Mrinal Elker (Mrinal Mazumdar)", null, null, "MP High Court / Delhi", null, "Jabalpur", N_COLL_26_W, S_COLL26, "Also New Delhi"],
  ["Avinash Zargar", null, null, C_MPHC, null, "Jabalpur", N_COLL_26, S_COLL26, null],
  ["Ankur Mody", null, null, C_MPHC, null, "Jabalpur", N_PUB_24, S_PUB24, null],
  ["Amitabha Gupta", null, null, C_MPHC, null, "Jabalpur", N_PUB_24, S_PUB24, null],
  ["Dinesh Kumar Agarawal", null, null, C_MPHC, null, "Jabalpur", N_PUB_24, S_PUB24, null],
  ["Prakash Chandra Chandil", null, null, C_MPHC, null, "Jabalpur", N_PUB_24, S_PUB24, null],
  ["Ramesh Prasad Gupta", null, null, C_MPHC, null, "Jabalpur", N_PUB_24, S_PUB24, null],
  ["Sanjay Kumar Dwivedi", null, null, C_MPHC, null, "Jabalpur", N_PUB_24, S_PUB24, null],
  ["Sanjay Kumar Agarawal", null, null, C_MPHC, null, "Jabalpur", N_PUB_24, S_PUB24, null],
  ["Sanjay Ram Tamrakar", null, null, C_MPHC, null, "Jabalpur", N_PUB_24, S_PUB24, null],
  ["Suresh Agrawal", null, null, C_MPHC, null, "Jabalpur", N_PUB_24, S_PUB24, null],
  ["Samdarshi Tiwari", null, null, C_MPHC, null, "Jabalpur", N_PUB_24, S_PUB24, null],
  ["Umesh Shrivastava", null, null, C_MPHC, null, "Jabalpur", N_PUB_24, S_PUB24, null],
  ["Vijay Dutt Sharma", null, null, C_MPHC, null, "Jabalpur", N_PUB_24, S_PUB24, null],
  ["Vashistha Narayan Dubey", null, null, C_MPHC, null, "Jabalpur", N_PUB_24, S_PUB24, null],
  ["Vijay Atre", null, null, C_MPHC, null, "Indore", "Designated / reported in 2026 Senior process (Indore Bench)", "Media reports on 2026 designation process", null],
  ["Rajesh Vyas", null, null, C_MPHC, null, "Madhya Pradesh", "Bar Council related / public member lists", S_SBCMP, null],
  ["Manish Datt", null, null, C_MPHC, null, "Madhya Pradesh", N_BC_CO, S_SBCMP, null],
  ["Jagannath Tripathi", null, null, C_MPHC, null, "Madhya Pradesh", N_BC_CO, S_SBCMP, null],
  ["Dinesh Narayan Pathak", null, null, C_MPHC, null, "Madhya Pradesh", N_BC_CO, S_SBCMP, null],
  ["R K Singh Saini", null, null, C_MPHC, null, "Madhya Pradesh", "Bar Council Vice Chairman (earlier public lists)", S_SBCMP, null],
  ["Akhand Pratap Singh", null, null, C_MPHC_DC, null, "Rewa", "Re-elected to State Bar Council 2026", "Media / Bar Council election reports 2026", null],
  ["Pratika Pathak", 23, 2003, C_MPHC, null, "Gwalior", "State Bar Council member (2026); woman advocate", "Media reports 2026", null],
  ["Annu Patel", 6, 2020, C_MPHC, null, "Madhya Pradesh", "State Bar Council member (2026); woman advocate", "Media reports 2026", null],
  ["Shivendra Upadhyay", null, null, C_MPHC, null, "Madhya Pradesh", N_BC_PUB, S_SBCMP, null],
  ["Mrigendra Singh", null, null, C_MPHC, null, "Madhya Pradesh", N_BC_PUB, S_SBCMP, null],
  ["Rashmi Ritu Jain", null, null, C_MPHC, null, "Madhya Pradesh", "Bar Council member; woman advocate", S_SBCMP, null],
  ["Prem Singh Bhadouria", null, null, C_MPHC, null, "Madhya Pradesh", N_BC_PUB, S_SBCMP, null],
  ["Rajesh Kumar Pandey", null, null, C_MPHC, null, "Madhya Pradesh", N_BC_PUB, S_SBCMP, null],
  ["Khiladilal (KP) Gangore", null, null, C_MPHC, null, "Madhya Pradesh", N_BC_PUB, S_SBCMP, null],
  ["Geeta Shukla", null, null, "MP High Court / Admin", null, "Jabalpur", "Secretary, State Bar Council of MP (public)", S_SBCMP, null],
  ["Manish Yadav", null, null, C_MPHC, null, "Indore", "President, High Court Bar Association Indore (reported 2026)", "Media reports on Bar representation 2026", null],
  ["Manish Gadkar", null, null, C_MPHC, null, "Indore", "Secretary, High Court Bar Association Indore (reported 2026)", "Media reports on Bar representation 2026", null],
  ["Rajendra Pandey", null, null, C_DC_HC, null, "Rewa", "President, Rewa Bar Association (reported)", S_MEDIA, null],
  ["Shulabh Pandey", null, null, C_DC_HC, null, "Rewa", "Secretary, Rewa Bar Association (reported)", S_MEDIA, null],
  ["Rajkumar Shukla", null, null, C_MPHC_DC, null, "Rewa", "Senior advocate (reported in regional Bar context)", S_MEDIA, null],
];
