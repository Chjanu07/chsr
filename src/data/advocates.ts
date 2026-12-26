import type { Lawyer } from "@/types/lawyer";
import { build, type Row } from "@/data/build";
import { ROWS_UP_2 } from "@/data/advocates-up-2";
import { ROWS_MH } from "@/data/advocates-mh";
import { ROWS_WB } from "@/data/advocates-wb";
import { ROWS_BR } from "@/data/advocates-br";
import { ROWS_RJ } from "@/data/advocates-rj";
import { ROWS_AP } from "@/data/advocates-ap";
import { ROWS_KA } from "@/data/advocates-ka";
import { ROWS_MP } from "@/data/advocates-mp";

/**
 * Sources: UP_Lawyers_Directory_Sample.xlsx (41), UP_Lawyers_Directory_Sample-2.xlsx (+50),
 * Maharashtra_Lawyers_Sample_Top40.xlsx (40).
 * null = not in the sheet -> the UI shows "Available soon".
 */
const S_SENIOR = "AHC Senior List May 2025";
const S_NOV25 = "AHC Notification 05.11.2025";
const S_ROLL_A = "AHC Roll of Advocates Part-A";
const S_ROLL_B = "AHC Lucknow Bench Roll Part-B";

const ROWS_UP_1: Row[] = [
  ["S. C. Maheshwari", "40+", null, "High Court (Allahabad)", null, "Prayagraj", "Senior Advocate", S_SENIOR],
  ["Sudhir Chand Agarwal", 62, 1964, "High Court (Allahabad)", "9827/1964", "Prayagraj", "Senior Advocate (designated 1987)", S_SENIOR],
  ["Rakesh Dwivedi", 51, 1975, "High Court (Allahabad)", "1746/1975", "Prayagraj", "Senior Advocate", S_SENIOR],
  ["G. S. Chaturvedi", 54, 1972, "High Court (Allahabad)", "923/1972", "Prayagraj", "Senior Advocate", S_SENIOR],
  ["N. C. Rajvanshi", 64, 1962, "High Court (Allahabad)", "6268/1962", "Prayagraj", "Senior Advocate", S_SENIOR],
  ["T. P. Singh", 58, 1968, "High Court (Allahabad)", "292/1968", "Prayagraj", "Senior Advocate", S_SENIOR],
  ["Dinesh Dwivedi", 47, 1979, "High Court (Allahabad)", "1145/1979", "Prayagraj", "Senior Advocate", S_SENIOR],
  ["Ashok Khare", 47, 1979, "High Court (Allahabad)", "878/1979", "Prayagraj", "Senior Advocate", S_SENIOR],
  ["Vijay Bahadur Singh", 64, 1962, "High Court (Allahabad)", "6702/1962", "Prayagraj", "Senior Advocate", S_SENIOR],
  ["Satish Trivedi", 57, 1969, "High Court (Allahabad)", "864/1969", "Prayagraj", "Senior Advocate", S_SENIOR],
  ["Navin Sinha", 51, 1975, "High Court (Allahabad)", "569/1975", "Prayagraj", "Senior Advocate", S_SENIOR],
  ["Ashok Kumar Srivastava", 57, 1969, "High Court / Supreme Court", "D/208/1969", "Noida / Delhi", "Senior Advocate; also SC practice", S_SENIOR],
  ["Amarendra Nath Singh", 41, 1985, "High Court (Allahabad)", "03318/1985", "Prayagraj", "Senior Advocate; Bar Council member", "AHC Senior List + UP Bar Council"],
  ["Ajay Kumar Mishra", "40+", null, "High Court (Lucknow) / AG", null, "Lucknow", "Advocate General of Uttar Pradesh", "UP Bar Council members list"],
  ["Shreenath Tripathi", 41, 1985, "High Court", "UP4138/85", "Varanasi", "Member, Bar Council of India", "UP Bar Council"],
  ["Ajay Kumar Singh", 36, 1990, "High Court (Allahabad)", "3649/1990", "Prayagraj", "Senior Advocate (designated Nov 2025)", S_NOV25],
  ["Akhilesh Kumar Srivastava", 41, 1985, "High Court (Allahabad)", "1018/1985", "Prayagraj", "Senior Advocate (designated Nov 2025)", S_NOV25],
  ["Akhilesh Singh", 32, 1994, "High Court (Allahabad)", "5168/1994", "Prayagraj", "Senior Advocate (designated Nov 2025)", S_NOV25],
  ["Alka Verma", 38, 1988, "High Court (Lucknow)", "2392/1988", "Lucknow", "Senior Advocate (designated Nov 2025)", S_NOV25],
  ["Alok Kumar Yadav", 27, 1999, "High Court (Allahabad)", "13823/1999", "Prayagraj", "Senior Advocate (designated Nov 2025)", S_NOV25],
  ["Amit Daga", 27, 1999, "High Court (Allahabad)", "3493/1999", "Prayagraj", "Senior Advocate (designated Nov 2025)", S_NOV25],
  ["Amit Krishan", 31, 1995, "High Court (Allahabad)", "4710/1995", "Prayagraj", "Senior Advocate (designated Nov 2025)", S_NOV25],
  ["Anand Mani Tripathi", 36, 1990, "High Court (Lucknow)", "3483/1990", "Lucknow", "Senior Advocate (designated Nov 2025)", S_NOV25],
  ["Anil Kumar Mehrotra", 39, 1987, "High Court (Allahabad)", "4604/1987", "Prayagraj", "Senior Advocate (designated Nov 2025)", S_NOV25],
  ["Anita Tripathi", "30+", null, "High Court (Allahabad)", null, "Prayagraj", "Senior Advocate (designated Nov 2025)", S_NOV25],
  ["Archana Singh", "30+", null, "High Court (Allahabad)", null, "Prayagraj", "Senior Advocate (designated Nov 2025)", S_NOV25],
  ["Arti Raje", "30+", null, "High Court (Allahabad)", null, "Prayagraj", "Senior Advocate (designated Nov 2025)", S_NOV25],
  ["Bushra Maryam", "25+", null, "High Court", null, "Uttar Pradesh", "Senior Advocate (designated Nov 2025)", S_NOV25],
  ["Tarun Agrawal", "25+", null, "High Court", null, "Uttar Pradesh", "Senior Advocate (designated Nov 2025)", S_NOV25],
  ["Vikrant Rana", "25+", null, "High Court", null, "Uttar Pradesh", "Senior Advocate (designated Nov 2025)", S_NOV25],
  ["Shad Azam", 8, 2018, "High Court (Allahabad)", "3812/2018", "Prayagraj", "Chamber in High Court", S_ROLL_A],
  ["Saurabh Yadav", 5, 2021, "High Court (Allahabad)", "13234/2021", "Prayagraj", "Chamber: Tribhuvan Upadhyay Hall", S_ROLL_A],
  ["Akash Tripathi", 11, 2015, "High Court (Allahabad)", "4515A/2015", "Prayagraj", "Chamber: New Building", S_ROLL_A],
  ["Akhilesh Pratap Singh", 6, 2020, "High Court (Allahabad)", "3568/2020", "Prayagraj", null, S_ROLL_A],
  ["Alok Ranjan Mishra", 7, 2019, "High Court (Allahabad)", "08163/2019", "Prayagraj", null, S_ROLL_A],
  ["Vipul Agarwal", 6, 2020, "High Court (Allahabad)", "03009/2020", "Prayagraj", "Chamber No-173, Old Building", S_ROLL_A],
  ["Vinod Kumar Maurya", 19, 2007, "High Court (Lucknow)", "UP 922/2007", "Lucknow", null, S_ROLL_B],
  ["Fariya Fatima Jeelani", 7, 2019, "High Court (Lucknow)", "UP 13295/2019", "Lucknow", null, S_ROLL_B],
  ["Rajesh Kumar Tripathi", 33, 1993, "High Court (Lucknow)", "UP 937/1993", "Lucknow", "High Court Bar Association", S_ROLL_B],
  ["Anand Prakash Sen", 40, 1986, "District / High Court related", "UP2518/1986", "Lucknow", "Empanelled for district courts", "Public empanelment list (Lucknow Division)"],
  ["Adarsh Mahendra", 17, 2009, "District Court (Lucknow area)", "UP B06204/09", "Lucknow", "Empanelled advocate", "Public empanelment list"],
];

const pad = (n: number) => String(n).padStart(3, "0");

export const ADVOCATES: Lawyer[] = [
  ...ROWS_UP_1.map((r, i) => build(r, `up-${pad(i + 1)}`, "Uttar Pradesh")),
  ...ROWS_UP_2.map((r, i) => build(r, `up-${pad(ROWS_UP_1.length + i + 1)}`, "Uttar Pradesh")),
  ...ROWS_MH.map((r, i) => build(r, `mh-${pad(i + 1)}`, "Maharashtra")),
  ...ROWS_WB.map((r, i) => build(r, `wb-${pad(i + 1)}`, "West Bengal")),
  ...ROWS_BR.map((r, i) => build(r, `br-${pad(i + 1)}`, "Bihar")),
  ...ROWS_RJ.map((r, i) => build(r, `rj-${pad(i + 1)}`, "Rajasthan")),
  ...ROWS_AP.map((r, i) => build(r, `ap-${pad(i + 1)}`, "Andhra Pradesh")),
  ...ROWS_KA.map((r, i) => build(r, `ka-${pad(i + 1)}`, "Karnataka")),
  ...ROWS_MP.map((r, i) => build(r, `mp-${pad(i + 1)}`, "Madhya Pradesh")),
];
