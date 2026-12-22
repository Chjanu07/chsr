import type { Row } from "@/data/build";

/**
 * Source: West_Bengal_Lawyers_Sample.xlsx (40 advocates).
 * Public sample focusing on Calcutta High Court Senior Advocates (Nov 2024),
 * CHC panel members, and West Bengal advocates appearing in the Supreme Court.
 * Enrolment numbers not published in public notifications/extracts are kept as null.
 */
const C_SR = "Calcutta High Court (Senior Advocate)";
const C_SC_CHC = "Supreme Court of India + Calcutta High Court";

const N_NOV24 = "Senior Advocate designated 26 Nov 2024";
const N_NOV24_W = "Senior Advocate designated 26 Nov 2024; woman advocate";
const N_PANEL = "Senior Advocate; on CHC panel";
const N_LAW_OFF = "Senior Advocate; named West Bengal law officer (2026)";

const S_NOV24_APP = "CHC Notification 26.11.2024 + Applicant list";
const S_NOV24 = "CHC Notification 26.11.2024";
const S_PANEL = "CHC Panel list";

export const ROWS_WB: Row[] = [
  ["Jaideep Gupta", "40+", null, C_SC_CHC, null, "Kolkata", "Senior Advocate (designated 2002); regularly appears in SC; represents Calcutta HC panel before SC", "Public profiles + CHC panel", "Also New Delhi"],
  ["Sanjib Sen", null, null, C_SC_CHC, null, "Kolkata", "Senior Advocate; on Calcutta HC panel for Supreme Court", "CHC SC Panel", "Also New Delhi"],
  ["Rana Mukherjee", null, null, C_SC_CHC, null, "Kolkata", "Senior Advocate; appears in Supreme Court", "Public reports", "Also New Delhi"],
  ["Kunal Mimani", null, null, "Supreme Court of India", null, "Kolkata", "Standing Counsel for State of West Bengal in Supreme Court (appointed 2025)", "Bar & Bench Jan 2025", "New Delhi / Kolkata"],
  ["Deep Chaim Kabir", 19, 2007, C_SR, "WB/451/2007", "Kolkata", N_NOV24, S_NOV24_APP, null],
  ["Amitabha Ghosh", 31, 1995, C_SR, "WB/1756/1995", "Kolkata", N_NOV24, S_NOV24_APP, null],
  ["Rudraman Bhattacharyya", 25, 2001, C_SR, "WB/1741/2001", "Kolkata", N_NOV24, S_NOV24_APP, null],
  ["Sayantan Basu", 27, 1999, C_SR, "WB/633/1999", "Kolkata", N_NOV24, S_NOV24_APP, null],
  ["Pradyumna Sinha", 35, 1991, C_SR, "WB/756/1991", "Kolkata", N_NOV24, S_NOV24_APP, null],
  ["Rabindra Nath Bag", 46, 1980, C_SR, "WB/510/1980", "Kolkata", N_NOV24, S_NOV24_APP, null],
  ["Sutapa Roy (nee Sutapa Roy Choudhury)", 31, 1995, C_SR, "WB/1922/1995", "Kolkata", N_NOV24_W, S_NOV24_APP, null],
  ["Jishnu Chowdhury", 24, 2002, C_SR, "WB/1507/2002", "Kolkata", N_NOV24, S_NOV24_APP, null],
  ["Vineeta Meharia", 28, 1998, C_SR, "WB/632/1998", "Kolkata", N_NOV24_W, S_NOV24_APP, null],
  ["Soumya Majumder", 31, 1995, C_SR, "WB/1938/1995", "Kolkata", N_NOV24, S_NOV24_APP, null],
  ["Mainak Bose", 25, 2001, C_SR, "WB/896/2001", "Kolkata", N_NOV24, S_NOV24_APP, null],
  ["Buddhadev Ghoshal", null, null, C_SR, null, "Kolkata", N_NOV24, S_NOV24, null],
  ["Swarnendu Ghosh", null, null, C_SR, null, "Kolkata", N_NOV24, S_NOV24, null],
  ["Debnath Ghosh", null, null, C_SR, null, "Kolkata", N_NOV24, S_NOV24, null],
  ["Nayan Chand Bihani", null, null, C_SR, null, "Kolkata", N_NOV24, S_NOV24, null],
  ["Sabyasachi Chaudhury", null, null, C_SR, null, "Kolkata", N_NOV24, S_NOV24, null],
  ["Sakya Sen", null, null, C_SR, null, "Kolkata", N_NOV24, S_NOV24, null],
  ["Dibyendra Narayan Ray", null, null, C_SR, null, "Kolkata", "Senior Advocate designated 26 Nov 2024; also named WB law officer", "CHC Notification + Bar & Bench", null],
  ["Sudhir Kumar Mehta", null, null, C_SR, null, "Kolkata", N_NOV24, S_NOV24, null],
  ["Dhirendranath Sharma", null, null, C_SR, null, "Kolkata", N_NOV24, S_NOV24, null],
  ["Debabrata Saha Roy", null, null, C_SR, null, "Kolkata", N_NOV24, S_NOV24, null],
  ["Debajyoti Datta", null, null, C_SR, null, "Kolkata", N_NOV24, S_NOV24, null],
  ["Aniruddha Mitra", null, null, C_SR, null, "Kolkata", N_NOV24, S_NOV24, null],
  ["Phiroze Edulji", null, null, C_SR, null, "Kolkata", N_NOV24, S_NOV24, null],
  ["Reetobroto Kumar Mitra", null, null, C_SR, null, "Kolkata", N_NOV24, S_NOV24, null],
  ["Shatadru Chakraborty", null, null, C_SR, null, "Kolkata", N_NOV24, S_NOV24, null],
  ["Anirban Ray", null, null, C_SR, null, "Kolkata", N_NOV24, S_NOV24, null],
  ["Manju Bhuteria", null, null, C_SR, null, "Kolkata", N_NOV24_W, S_NOV24, null],
  ["Lakshmi Kumar Gupta", null, null, C_SR, null, "Kolkata", N_PANEL, S_PANEL, null],
  ["Saptansu Basu", null, null, C_SR, null, "Kolkata", N_PANEL, S_PANEL, null],
  ["Jaydip Kar", null, null, C_SR, null, "Kolkata", N_PANEL, S_PANEL, null],
  ["Utpal Bose", null, null, C_SR, null, "Kolkata", N_PANEL, S_PANEL, null],
  ["Sandipan Ganguly", null, null, C_SR, null, "Kolkata", N_PANEL, S_PANEL, null],
  ["Rajdeep Mazumder", null, null, C_SR, null, "Kolkata", N_LAW_OFF, "Bar & Bench", null],
  ["Nilanjan Bhattacharyya", null, null, C_SR, null, "Kolkata", N_LAW_OFF, "Bar & Bench", null],
  ["Kishore Datta", null, null, C_SR, null, "Kolkata", "Senior Advocate; Member, Bar Council of West Bengal", "Bar Council WB", null],
];
