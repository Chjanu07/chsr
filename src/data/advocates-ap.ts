import type { Row } from "@/data/build";

/**
 * Source: Andhra_Pradesh_Lawyers_Sample_Top90.xlsx (90 advocates).
 * Compiled from APHC Senior Advocate Designation Notification (06 May 2022),
 * APHC Interaction Notices (Apr 2022 & Oct 2026), BCAP Elected Members Directory (2026),
 * and BCAP COP Rules Notifications (Aug & Nov 2025).
 * "Andhra Pradesh" as district = exact city not in the sheet -> UI shows "Available soon".
 */
const C_APHC = "Andhra Pradesh High Court";
const C_APHC_DC = "AP High Court / District Courts";

const N_SR_22 = "Designated Senior Advocate (w.e.f. 06 May 2022)";
const N_SR = "Designated Senior Advocate, High Court of Andhra Pradesh";
const N_INT_22 = "Senior-standing Advocate (Senior Advocate Interaction List, Apr 2022)";
const N_INT_26 = "Advocate (Senior Advocate Applicant, Interaction Oct 2026)";
const N_BCAP = "Elected Member, Bar Council of Andhra Pradesh";
const N_BCAP_W = "Elected Member, Bar Council of Andhra Pradesh; woman advocate";
const N_COP = "Verified Practising Advocate (COP Rules Notification)";
const N_COP_W = "Verified Practising Advocate (COP Rules Notification); woman advocate";

const S_NOTIF_22 = "APHC Notification 06.05.2022";
const S_INT_22 = "APHC Notification 21.04.2022";
const S_INT_26 = "APHC Notification 09.10.2026";
const S_BCAP_MEM = "Bar Council of AP Members List";
const S_COP_AUG25 = "BCAP Notification 18.08.2025";
const S_COP_NOV25 = "BCAP Notification 22.11.2025";

export const ROWS_AP: Row[] = [
  ["K.S. Gopalakrishnan", 51, 1975, C_APHC, "AP/149-A/1975", "Amaravati", N_SR_22, S_NOTIF_22, "Mangalagiri"],
  ["N. Subba Rao", 41, 1985, C_APHC, "AP/379/1985", "Amaravati", N_SR_22, S_NOTIF_22, "Guntur"],
  ["Ponnavolu Sudhakara Reddy", 46, 1980, C_APHC, "AP/295/1980", "Amaravati", "Designated Senior Advocate (w.e.f. 06 May 2022); former Additional Advocate General", S_NOTIF_22, "Nellore"],
  ["Challa Dhanamjaya", 43, 1983, C_APHC, "AP/317/1983", "Amaravati", N_SR_22, S_NOTIF_22, "Vijayawada"],
  ["Amilineni Chaya Devi", 42, 1984, C_APHC, "AP/552/1984", "Amaravati", "Designated Senior Advocate (w.e.f. 06 May 2022); woman advocate", S_NOTIF_22, null],
  ["C. Raghu", 36, 1990, C_APHC, "AP/340/1990", "Amaravati", N_SR_22, S_NOTIF_22, "Tadepalli"],
  ["K. Srinivasa Murthy", 37, 1989, C_APHC, "AP/55/1989", "Amaravati", N_SR_22, S_NOTIF_22, "Vijayawada"],
  ["Duba Venkata Nagarjuna Babu", 39, 1987, C_APHC, "AP/1300/1987", "Amaravati", N_SR_22, S_NOTIF_22, null],
  ["Vijaya Kumar Motupalli", 41, 1985, C_APHC, "AP/432/1985", "Amaravati", N_SR_22, S_NOTIF_22, null],
  ["Kaligineedi Chidambaram", 35, 1991, C_APHC, "AP/697/1991", "Amaravati", "Designated Senior Advocate (w.e.f. 06 May 2022); Member, Bar Council of India (BCAP)", "APHC Notification 06.05.2022 / BCAP", "Vijayawada"],
  ["C.B. Ram Mohan Reddy", 51, 1975, C_APHC, "AP/43/1975", "Amaravati", N_SR_22, S_NOTIF_22, null],
  ["W.B. Srinivas", 37, 1989, C_APHC, "AP/135/1989", "Amaravati", N_SR_22, S_NOTIF_22, null],
  ["Gurram Pedda Babu", 49, 1977, C_APHC, "AP/223/1977", "Amaravati", N_SR_22, S_NOTIF_22, null],
  ["G.L.V. Ramana Murthy", 52, 1974, C_APHC, "AP/279/1974", "Amaravati", N_SR_22, S_NOTIF_22, "Narasaraopet"],
  ["Ravi Kondaveeti (K. Ravi)", 34, 1992, C_APHC, "AP/857/1992", "Amaravati", N_SR_22, S_NOTIF_22, null],
  ["P. Girish Kumar", 41, 1985, C_APHC, "AP/924/1985", "Amaravati", N_SR_22, S_NOTIF_22, null],
  ["Mavidi Rama Rao", 46, 1980, C_APHC, "AP/615/1980", "Amaravati", N_SR_22, S_NOTIF_22, null],
  ["Posani Venkateswarlu", 38, 1988, C_APHC, "AP/1569/1988", "Amaravati", N_SR_22, S_NOTIF_22, null],
  ["V. Venugopala Rao", 35, 1991, C_APHC, "AP/709/1991", "Amaravati", N_SR_22, S_NOTIF_22, "Mangalagiri"],
  ["O. Manohar Reddy", 42, 1984, C_APHC, "AP/91/1984", "Amaravati", N_SR_22, S_NOTIF_22, null],
  ["Yallaparagada Srinivasa Murthy", 39, 1987, C_APHC, "AP/855/1987", "Amaravati", N_SR_22, S_NOTIF_22, null],
  ["M. Ravindranath Reddy", 43, 1983, C_APHC, "AP/577/1983", "Amaravati", N_SR_22, S_NOTIF_22, null],
  ["Dammalapati Srinivas", "25+", null, C_APHC, null, "Amaravati", "Advocate General of Andhra Pradesh; Designated Senior Advocate", "Bar Council of AP (2026)", null],
  ["Subrahmanyam Sriram (S. Sriram)", "25+", null, C_APHC, null, "Amaravati", "Designated Senior Advocate; former Advocate General of Andhra Pradesh", "APHC Order / BCI", null],
  ["B. Adinarayana Rao", "35+", null, C_APHC, null, "Amaravati", N_SR, "APHC Judgments / DSNLU", null],
  ["Y.V. Ravi Prasad", "30+", null, C_APHC, null, "Amaravati", "Designated Senior Advocate; Permanent Committee Member (APHC)", S_NOTIF_22, null],
  ["P. Veera Reddy", "30+", null, C_APHC, null, "Amaravati", N_SR, "APHC Judgments", null],
  ["P. Sri Raghuram", "30+", null, C_APHC, null, "Amaravati", N_SR, "DSNLU General Council", null],
  ["G. Rama Sarma", 48, 1978, C_APHC, "AP/109/1978", "Amaravati", N_INT_22, S_INT_22, null],
  ["Sistla Sriramachandra Murthy", 38, 1988, C_APHC, "AP/572/1988", "Amaravati", N_INT_22, S_INT_22, null],
  ["M.V. Raja Raam", 35, 1991, C_APHC, "AP/1252/1991", "Amaravati", N_INT_22, S_INT_22, null],
  ["Ilapakurti Chandra Sekhar", 33, 1993, C_APHC, "AP/825/1993", "Amaravati", "Senior-standing Advocate (Senior Advocate Applicant, Apr 2022 & Oct 2026)", "APHC Notice 21.04.2022 / 09.10.2026", null],
  ["K. Lakshmana Sastry", 33, 1993, C_APHC, "AP/2156/1993", "Amaravati", N_INT_22, S_INT_22, null],
  ["Karlapalem Sarva Bhouma Rao", 42, 1984, C_APHC, "AP/348/1984", "Amaravati", N_INT_22, S_INT_22, null],
  ["Badri Venkata Reddy", 33, 1993, C_APHC, "AP/920/1993", "Amaravati", N_INT_22, S_INT_22, null],
  ["Venkata Ramanaiah Machavaram (V.R. Machavaram)", "15+", null, C_APHC, null, "Amaravati", N_INT_26, S_INT_26, null],
  ["Nageswara Reddy Guvvala (G.N. Reddy)", "15+", null, C_APHC, null, "Amaravati", N_INT_26, S_INT_26, null],
  ["Prabhala Raja Sekhar", "15+", null, C_APHC, null, "Amaravati", N_INT_26, S_INT_26, null],
  ["Madugula Venkata Jagan Mohini Kesava Kumar (M.V.J.K. Kumar)", "15+", null, C_APHC, null, "Amaravati", N_INT_26, S_INT_26, null],
  ["K.A. Narasimham", "15+", null, C_APHC, null, "Amaravati", N_INT_26, S_INT_26, null],
  ["Nagisetty Ravi Prasad", "15+", null, C_APHC, null, "Amaravati", N_INT_26, S_INT_26, null],
  ["T. Nagarjuna Reddy", "15+", null, C_APHC, null, "Amaravati", N_INT_26, S_INT_26, null],
  ["Chiratla Viswa Rama Rudra Prasad (C.V.R. Rudra Prasad)", "15+", null, C_APHC, null, "Amaravati", N_INT_26, S_INT_26, null],
  ["P. Roy Reddy", "15+", null, C_APHC, null, "Amaravati", N_INT_26, S_INT_26, null],
  ["Challa Subbarao", "15+", null, C_APHC, null, "Amaravati", N_INT_26, S_INT_26, null],
  ["B. Vasantha Lakshmi", "15+", null, C_APHC, null, "Amaravati", "Advocate (Senior Advocate Applicant, Interaction Oct 2026); woman advocate", S_INT_26, null],
  ["Balaji Yalamanjula", "20+", null, C_APHC, null, "Amaravati", "Chairman, Bar Council of Andhra Pradesh (2026)", S_BCAP_MEM, null],
  ["Venkata Ramana Murty Bandaru", 40, 1986, C_APHC_DC, null, "Visakhapatnam", "Vice-Chairman, Bar Council of Andhra Pradesh (2026)", S_BCAP_MEM, null],
  ["Ajay Kumar Chalasani", "15+", null, C_APHC_DC, null, "Vijayawada", N_BCAP, S_BCAP_MEM, null],
  ["Rami Reddy Aluru", "15+", null, C_APHC_DC, null, "Anantapur", N_BCAP, S_BCAP_MEM, null],
  ["Santha Kumar Gorremuchu", "15+", null, C_APHC_DC, null, "Guntur", N_BCAP, S_BCAP_MEM, null],
  ["Brahma Reddy Vattijonnala", "15+", null, C_APHC_DC, null, "Guntur", N_BCAP, S_BCAP_MEM, null],
  ["B.V. Krishna Reddy", "15+", null, C_APHC_DC, null, "Eluru", N_BCAP, S_BCAP_MEM, null],
  ["Srinivasa Raju Vuppalapati", "15+", null, C_APHC_DC, null, "Vijayawada", N_BCAP, S_BCAP_MEM, null],
  ["Rajendra Prasad Sunkara", "15+", null, C_APHC_DC, null, "Vijayawada", N_BCAP, S_BCAP_MEM, null],
  ["Srinivasula Reddy Kommasani", "15+", null, C_APHC, null, "Amaravati", N_BCAP, S_BCAP_MEM, null],
  ["N.V. Sumanth", "15+", null, C_APHC, null, "Amaravati", N_BCAP, S_BCAP_MEM, null],
  ["Ravi Bellana", "15+", null, C_APHC_DC, null, "Vizianagaram", N_BCAP, S_BCAP_MEM, null],
  ["Rama Rao Ghanta", "20+", null, C_APHC, null, "Amaravati", "Elected Member (former Chairman), Bar Council of Andhra Pradesh", S_BCAP_MEM, null],
  ["Rama Jogeswara Rao Kirti", "20+", null, C_APHC_DC, null, "Visakhapatnam", "Elected Member (former Vice-Chairman), Bar Council of Andhra Pradesh", S_BCAP_MEM, null],
  ["Venkatrami Reddy Kovvuri", "15+", null, C_APHC, null, "Amaravati", N_BCAP, S_BCAP_MEM, null],
  ["Madhavi Rolla", "15+", null, C_APHC, null, "Amaravati", N_BCAP_W, S_BCAP_MEM, null],
  ["S. Krishna Mohan", "15+", null, C_APHC_DC, null, "Visakhapatnam", N_BCAP, S_BCAP_MEM, null],
  ["Ankaiah Sattu", "15+", null, C_APHC_DC, null, "Nellore", N_BCAP, S_BCAP_MEM, null],
  ["Sridevi Jampani", "15+", null, C_APHC, null, "Amaravati", N_BCAP_W, S_BCAP_MEM, null],
  ["Manjulatha Doni", "15+", null, C_APHC_DC, null, "Visakhapatnam", N_BCAP_W, S_BCAP_MEM, null],
  ["K. Durga Nagasree", "15+", null, C_APHC_DC, null, "Visakhapatnam", N_BCAP_W, S_BCAP_MEM, null],
  ["Ganga Bhavani Ragi", "15+", null, C_APHC_DC, null, "Vijayawada", N_BCAP_W, S_BCAP_MEM, null],
  ["Y. Pullamma", "15+", null, C_APHC_DC, null, "Kurnool", N_BCAP_W, S_BCAP_MEM, null],
  ["R. Siva Kumari", "15+", null, C_APHC, null, "Amaravati", N_BCAP_W, S_BCAP_MEM, null],
  ["Y. Gowri Sankar", 33, 1993, C_APHC_DC, "AP/895/1993", "Bhimavaram", N_COP, S_COP_AUG25, null],
  ["A. Padma Sujatha", 20, 2006, C_APHC_DC, "AP/2492/2006", "Guntakal", N_COP_W, S_COP_AUG25, null],
  ["T. Gaja Lakshmi", 18, 2008, C_APHC_DC, "AP/821/2008", "Guntur", N_COP_W, S_COP_AUG25, null],
  ["Guduri Chakradhara Rao", 47, 1979, C_APHC_DC, "AP/511/1979", "Andhra Pradesh", N_COP, S_COP_AUG25, null],
  ["A. Madhu Sudhan", 21, 2005, C_APHC_DC, "AP/569/2005", "Andhra Pradesh", N_COP, S_COP_AUG25, null],
  ["Anne Hima Bindu", 27, 1999, C_APHC_DC, "AP/4472/1999", "Andhra Pradesh", N_COP_W, S_COP_AUG25, null],
  ["Dasari Madhusudhana Rao", 22, 2004, C_APHC_DC, "AP/1336/2004", "Andhra Pradesh", N_COP, S_COP_AUG25, null],
  ["Swarna Kumari Gummala", 20, 2006, C_APHC_DC, "AP/1422/2006", "Andhra Pradesh", N_COP_W, S_COP_AUG25, null],
  ["Pothula Peda Appa Rao", 34, 1992, C_APHC_DC, "AP/1555/1992", "Andhra Pradesh", N_COP, S_COP_AUG25, null],
  ["T.V.A. Padmavathi", 30, 1996, C_APHC_DC, "AP/801/1996", "Andhra Pradesh", N_COP_W, S_COP_AUG25, null],
  ["Tangirala S. Reddy", 18, 2008, C_APHC_DC, "AP/1750/2008", "Andhra Pradesh", N_COP, S_COP_AUG25, null],
  ["Satya Manikanta Bhudeti", 18, 2008, C_APHC_DC, "AP/1547/2008", "Andhra Pradesh", N_COP, S_COP_AUG25, null],
  ["Venu Gopal Reddy Yarraguntla", 33, 1993, C_APHC_DC, "AP/1404/1993", "Andhra Pradesh", N_COP, S_COP_AUG25, null],
  ["B. Srikanth Reddy", 18, 2008, C_APHC_DC, "AP/1002/2008", "Andhra Pradesh", N_COP, S_COP_AUG25, null],
  ["N. Bala Bhaskara Rao", 37, 1989, C_APHC_DC, "AP/1510/1989", "Vijayawada", N_COP, S_COP_AUG25, null],
  ["Kothapalli Hari Krishna", 23, 2003, C_APHC_DC, "AP/306/2003", "Vijayawada", N_COP, S_COP_AUG25, null],
  ["V.S.S. Prakash Sharma", 47, 1979, C_APHC, "AP/324/1979", "Amaravati", N_COP, S_COP_AUG25, null],
  ["T. Poornima", 25, 2001, C_APHC, "AP/3064/2001", "Amaravati", N_COP_W, S_COP_AUG25, null],
  ["V. Annapurna", 31, 1995, C_APHC_DC, "AP/698/1995", "Andhra Pradesh", N_COP_W, S_COP_NOV25, null],
  ["M.V. Seetha Rama Rao", 34, 1992, C_APHC_DC, "AP/602/1992", "Eluru", N_COP, S_COP_NOV25, null],
];
