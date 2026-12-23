import type { Row } from "@/data/build";

/**
 * Source: Karnataka_Lawyers_Sample_Top90.xlsx (90 advocates).
 * Compiled from Karnataka State Bar Council (KSBC) Designated Senior Advocates List,
 * High Court of Karnataka public orders & directory, and BCI KSBC Members Directory.
 * "Karnataka" as district = exact city not in the sheet -> UI shows "Available soon".
 */
const C_KHC = "Karnataka High Court";
const C_KHC_DC = "Karnataka High Court / District Courts";
const C_KHC_SC = "Karnataka High Court / Supreme Court";

const N_SR = "Designated Senior Advocate";
const N_SR_AG = "Designated Senior Advocate; former Advocate General of Karnataka";
const N_SR_W = "Designated Senior Advocate; woman advocate";
const N_SR_KSBC = "Designated Senior Advocate; Member, Karnataka State Bar Council";
const N_KSBC = "Elected Member, Karnataka State Bar Council";

const S_KSBC_SR = "KSBC Senior Advocates List";
const S_BCI_KSBC = "BCI KSBC Members List";
const S_KHC_DIR = "KHC Senior Advocates Directory";
const S_KHC_BB = "KHC Order / Bar & Bench";

export const ROWS_KA: Row[] = [
  ["K. Shashi Kiran Shetty", 28, 1998, C_KHC, null, "Bengaluru", "Advocate General of Karnataka; Designated Senior Advocate (2014)", "KSBC Senior Advocates List / NLSIU", null],
  ["Kuloor Arvind Kamath", 33, 1993, C_KHC, "KAR/539/1993", "Bengaluru", "Designated Senior Advocate (Nov 2018); Additional Solicitor General of India (reappointed Sep 2026)", "KHC Order / Supreme Today (2026)", null],
  ["Prabhuling K. Navadgi", "25+", null, C_KHC, null, "Bengaluru", N_SR_AG, S_KSBC_SR, null],
  ["B.V. Acharya", "50+", null, C_KHC, null, "Bengaluru", N_SR_AG, S_KSBC_SR, null],
  ["Udaya Holla", "40+", null, C_KHC, null, "Bengaluru", N_SR_AG, S_KSBC_SR, null],
  ["Ravivarma Kumar", "40+", null, C_KHC, null, "Bengaluru", N_SR_AG, S_KSBC_SR, null],
  ["Ashok Haranahalli", "35+", null, C_KHC, null, "Bengaluru", N_SR_AG, S_KSBC_SR, null],
  ["Madhusudan R. Naik", "35+", null, C_KHC, null, "Bengaluru", N_SR_AG, S_KSBC_SR, null],
  ["K.M. Nataraj", "30+", null, C_KHC_SC, null, "Bengaluru", "Designated Senior Advocate; Additional Solicitor General of India", S_KSBC_SR, "Also New Delhi"],
  ["S.S. Naganand", "40+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["K.G. Raghavan", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["D.N. Nanjunda Reddy", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["D.L.N. Rao", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["Jayakumar S. Patil", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["Basava Prabhu S. Patil", "35+", null, C_KHC_SC, null, "Bengaluru", "Designated Senior Advocate; Advocate General of Sikkim", S_KSBC_SR, "Also New Delhi"],
  ["C.V. Nagesh", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["Sajan Poovayya", "25+", null, C_KHC_SC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["Aditya Sondhi", "25+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["Dhyan Chinnappa", 28, 1998, C_KHC, null, "Bengaluru", N_SR, "KSBC Senior Advocates List / Bar & Bench", null],
  ["Y.R. Sadasiva Reddy", "30+", null, C_KHC, null, "Bengaluru", "Designated Senior Advocate; BCI Member (Bar Council of Karnataka)", "KSBC Senior Advocates List / BCI", null],
  ["Padmaprasad Hegde (P.P. Hegde)", "25+", null, C_KHC, null, "Bengaluru", N_SR_KSBC, S_BCI_KSBC, null],
  ["S. Basavaraju", "25+", null, C_KHC, null, "Bengaluru", N_SR_KSBC, S_BCI_KSBC, null],
  ["Pramila Nesargi", "40+", null, C_KHC, null, "Bengaluru", N_SR_W, S_KSBC_SR, null],
  ["S. Susheela", "30+", null, C_KHC, null, "Bengaluru", N_SR_W, "KHC Directory / Bar & Bench", null],
  ["Jayna Kothari", 27, 1999, C_KHC, "KAR/4196/1999", "Bengaluru", N_SR_W, S_KHC_BB, null],
  ["Gurumath Gangadhar Rudramuni Sharma", 43, 1983, C_KHC, "KAR/281/1983", "Bengaluru", N_SR, S_KHC_BB, null],
  ["Gurudas Shyamrao Kannur", 36, 1990, C_KHC, "KAR/835/1990", "Bengaluru", N_SR, S_KHC_BB, null],
  ["K.N. Phanindra", 33, 1993, C_KHC, "KAR/1059/1993", "Bengaluru", N_SR, S_KHC_BB, null],
  ["A.S. Ponnanna", 28, 1998, C_KHC, "KAR/1285/1998", "Bengaluru", N_SR, S_KHC_BB, null],
  ["Vikram Huilgol", "20+", null, C_KHC, null, "Bengaluru", "Designated Senior Advocate, High Court of Karnataka", "KHC Order (Nov 2026)", null],
  ["S. Vijaya Shankar", "45+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["G. Sarangan", "45+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["T.R. Subbanna", "45+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["H. Subramanya Jois", "45+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["S.S. Ramdas", "45+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["K. Subba Rao", "45+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["M.V. Devaraju", "40+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["A.G. Holla", "40+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["H.N. Narayana", "40+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["K. Kasturi", "40+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["Padmanabha V. Mahale", "40+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["S.P. Shankar", "40+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["K.P. Kumar", "40+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["Srinivas N. Murthy", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["Jaya Vitaal Rao Kolar", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["M.S. Rajendra Prasad", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["N. Devadas", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["S.K.V. Chalapathy", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["B.G. Sridharan", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["E.R. Indrakumar", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["Urval N. Ramanand", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["Tomy Sebastian", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["P.S. Rajagopal", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["M. Sivappa", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["S. Sreevatsa", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["M.T. Nanaiah", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["Anant Mandgi", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["Ravi B. Naik", "35+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["S.M. Chandrashekar", "30+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["C.H. Jadhav", "30+", null, C_KHC, null, "Bengaluru", N_SR, S_KSBC_SR, null],
  ["M.N. Seshadri", "30+", null, C_KHC, null, "Bengaluru", N_SR, S_KHC_DIR, null],
  ["V. Lakshminarayana", "30+", null, C_KHC, null, "Bengaluru", N_SR, S_KHC_DIR, null],
  ["D.L. Jagadeesh", "30+", null, C_KHC, null, "Bengaluru", N_SR, S_KHC_DIR, null],
  ["M.B. Nargund", "30+", null, C_KHC, null, "Bengaluru", "Designated Senior Advocate; former ASG", S_KHC_DIR, "Dharwad"],
  ["G. Krishna Murthy", "30+", null, C_KHC, null, "Bengaluru", N_SR, S_KHC_DIR, null],
  ["M.V. Seshachala", "30+", null, C_KHC, null, "Bengaluru", N_SR, S_KHC_DIR, null],
  ["Vivek Subba Reddy", "25+", null, C_KHC, null, "Bengaluru", N_SR, S_KHC_DIR, null],
  ["R.V. Subramanya Naik (RVS Naik)", "25+", null, C_KHC, null, "Bengaluru", N_SR, S_KHC_DIR, null],
  ["Mittalakod Shidlingappa Shekharappa", "20+", null, C_KHC_DC, null, "Karnataka", "Chairman, Karnataka State Bar Council", S_BCI_KSBC, null],
  ["Mangalekar Vinay Balasaheb", "20+", null, C_KHC_DC, null, "Karnataka", "Vice-Chairman, Karnataka State Bar Council", S_BCI_KSBC, null],
  ["H.L. Vishalaraghu", "15+", null, C_KHC_DC, null, "Karnataka", N_KSBC, S_BCI_KSBC, null],
  ["Kiwad Kalmeshwar Tukaram", "15+", null, C_KHC_DC, null, "Karnataka", N_KSBC, S_BCI_KSBC, null],
  ["M. Devaraja", "15+", null, C_KHC_DC, null, "Karnataka", N_KSBC, S_BCI_KSBC, null],
  ["N. Shiva Kumar", "15+", null, C_KHC_DC, null, "Bengaluru", N_KSBC, S_BCI_KSBC, null],
  ["R. Rajanna", "15+", null, C_KHC_DC, null, "Karnataka", N_KSBC, S_BCI_KSBC, null],
  ["Kamaraddi Venkaraddi Devaraddi", "15+", null, C_KHC_DC, null, "Karnataka", N_KSBC, S_BCI_KSBC, null],
  ["L. Srinivasa Babu", "15+", null, C_KHC_DC, null, "Karnataka", N_KSBC, S_BCI_KSBC, null],
  ["B.V. Srinivasa", "15+", null, C_KHC_DC, null, "Karnataka", N_KSBC, S_BCI_KSBC, null],
  ["Naik Krishnappa Bhimappa", "15+", null, C_KHC_DC, null, "Karnataka", N_KSBC, S_BCI_KSBC, null],
  ["Asif Ali Shaik Hussain", "15+", null, C_KHC_DC, null, "Karnataka", N_KSBC, S_BCI_KSBC, null],
  ["S.F. Goutam Chand", "15+", null, C_KHC_DC, null, "Karnataka", N_KSBC, S_BCI_KSBC, null],
  ["S.L. Bhoje Gowda", "15+", null, C_KHC_DC, null, "Karnataka", N_KSBC, S_BCI_KSBC, null],
  ["B.R. Chandra Mouli", "15+", null, C_KHC_DC, null, "Karnataka", N_KSBC, S_BCI_KSBC, null],
  ["Motakpalli Kashinath", "15+", null, C_KHC_DC, null, "Kalaburagi", N_KSBC, S_BCI_KSBC, null],
  ["Magadum Anandkumar Appu", "15+", null, C_KHC_DC, null, "Dharwad", N_KSBC, S_BCI_KSBC, "Belagavi"],
  ["Muniyappa", "15+", null, C_KHC_DC, null, "Karnataka", N_KSBC, S_BCI_KSBC, null],
  ["J.M. Anil Kumar", "15+", null, C_KHC_DC, null, "Bengaluru", N_KSBC, S_BCI_KSBC, null],
  ["S. Harish", "15+", null, C_KHC_DC, null, "Bengaluru", N_KSBC, S_BCI_KSBC, null],
  ["Kandimalla Koteswar Rao", "15+", null, C_KHC_DC, null, "Karnataka", N_KSBC, S_BCI_KSBC, null],
  ["M.N. Madhusudhan", "15+", null, C_KHC_DC, null, "Karnataka", N_KSBC, S_BCI_KSBC, null],
];
