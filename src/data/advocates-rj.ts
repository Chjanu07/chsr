import type { Row } from "@/data/build";

/**
 * Source: Rajasthan_Lawyers_Sample_Top73.xlsx (73 advocates: 52 Jaipur Bench + 21 Jodhpur Principal Seat).
 * Compiled from RHCBA Jaipur Designated Senior Advocates list, RHC Notification (24 Jan 2022),
 * and RHC Senior Advocate Designation Rules 2026 Applicants Notice (31 Mar 2026).
 * Rows where only the Senior Advocate roll year is published keep enrolmentYear as null so
 * approximate practice years ("25+", "35+") display accurately.
 */
const C_RHC = "Rajasthan High Court";

const N_SR = "Designated Senior Advocate";
const N_SR_22 = "Senior Advocate (designated 24 Jan 2022)";
const N_APP_26 = "Advocate (Senior Advocate Applicant, Rules 2026)";
const N_APP_26_W = "Advocate (Senior Advocate Applicant, Rules 2026); woman advocate";

const S_RHCBA = "RHCBA Jaipur Official List";
const S_NOTIF_22 = "RHC Notification 24.01.2022";
const S_NOTICE_26 = "RHC Notice 31.03.2026";
const S_RHCBA_NLU = "RHCBA Jaipur / NLU Jodhpur";

export const ROWS_RJ: Row[] = [
  ["G.S. Bapna", "55+", 1971, C_RHC, "R/89/1971", "Jaipur", N_SR, S_RHCBA, null],
  ["Sudhanshu Kasliwal", 54, 1972, C_RHC, "R/177/1972", "Jaipur", N_SR, S_RHCBA, null],
  ["Arvind Kumar Gupta", 54, 1972, C_RHC, "R/81/1972", "Jaipur", N_SR, S_RHCBA, null],
  ["Nirmal Kumar Maloo", 51, 1975, C_RHC, "R/85/1975", "Jaipur", N_SR, S_RHCBA, null],
  ["Ajeet Kumar Sharma", 51, 1975, C_RHC, "R/221A/1975", "Jaipur", N_SR, S_RHCBA, null],
  ["Ajeet Kumar Bhandari", 51, 1975, C_RHC, "R/307/1975", "Jaipur", N_SR, S_RHCBA, null],
  ["M.M. Ranjan", 51, 1975, C_RHC, "R/361/1975 (R/14/2011 Sr.)", "Jaipur", N_SR, S_RHCBA, null],
  ["Kamlakar Sharma", 51, 1975, C_RHC, "R/370/1975", "Jaipur", N_SR, S_RHCBA, null],
  ["Suresh Pareek", 50, 1976, C_RHC, "R/85/1976", "Jaipur", N_SR, S_RHCBA, null],
  ["G.K. Garg", 50, 1976, C_RHC, "R/327/1976", "Jaipur", N_SR, S_RHCBA, null],
  ["Ratan Kumar Agarwal", 49, 1977, C_RHC, "R/103A/1977", "Jaipur", N_SR, S_RHCBA, null],
  ["Jagdish Prasad Goyal", 45, 1981, C_RHC, "R/48/1981", "Jaipur", N_SR, S_RHCBA, null],
  ["Rajendra Narain Mathur", 44, 1982, C_RHC, "R/834/1982", "Jaipur", N_SR, S_RHCBA, null],
  ["Biri Singh Sinsinwar", 42, 1984, C_RHC, "R/141/1984", "Jaipur", N_SR, S_RHCBA, null],
  ["R.D. Rastogi (Raj Deepak Rastogi)", 42, 1984, C_RHC, "R/386/1984", "Jaipur", "Designated Senior Advocate; Additional Solicitor General of India", S_RHCBA_NLU, null],
  ["Sudhir Gupta", 41, 1985, C_RHC, "R/127/1985", "Jaipur", N_SR, S_RHCBA, null],
  ["Rajendra Prasad", 41, 1985, C_RHC, "R/254/1985", "Jaipur", "Designated Senior Advocate; Advocate General of Rajasthan", S_RHCBA_NLU, null],
  ["Abhay Kumar Bhandari", "35+", null, C_RHC, "R/3/2000 Sr.", "Jaipur", N_SR, S_RHCBA, null],
  ["Raghunandan Khandelwal", "25+", null, C_RHC, "R/4/2011 Sr.", "Jaipur", N_SR, S_RHCBA, null],
  ["Ravi Kiran Mathur", "25+", null, C_RHC, "R/20 Sr./2011", "Jaipur", N_SR, S_RHCBA, null],
  ["J.K. Singhi", "25+", null, C_RHC, "R/40/2011 (Sr.)", "Jaipur", N_SR, S_RHCBA, null],
  ["Virendra Dangi", "25+", null, C_RHC, "R/44/2011 (Sr.)", "Jaipur", N_SR, S_RHCBA, null],
  ["Ashok Mehta", "25+", null, C_RHC, "R/46/2011 (Sr.)", "Jaipur", N_SR, S_RHCBA, null],
  ["N.A. Naquvi", "25+", null, C_RHC, "R/48/2011 (Sr.)", "Jaipur", N_SR, S_RHCBA, null],
  ["Virendra Lodha", "25+", null, C_RHC, "R/49/2011 (Sr.)", "Jaipur", N_SR, S_RHCBA, null],
  ["R.P. Singh", "25+", null, C_RHC, "R/50/2011 (Sr.)", "Jaipur", N_SR, S_RHCBA, null],
  ["Satyendra Kumar Gupta", 47, 1979, C_RHC, "R/192/1979", "Jaipur", N_SR_22, S_NOTIF_22, null],
  ["Ajay Kumar Bajpai", 43, 1983, C_RHC, "R/382/1983", "Jaipur", N_SR_22, S_NOTIF_22, null],
  ["Raghuvendra Bihari Mathur", 42, 1984, C_RHC, "R/241/1984", "Jaipur", N_SR_22, S_NOTIF_22, null],
  ["Madhav Mitra Sharma", 38, 1988, C_RHC, "R/403/1988", "Jaipur", N_SR_22, S_NOTIF_22, null],
  ["Anil Mehta", 38, 1988, C_RHC, "R/406/1988", "Jaipur", N_SR_22, S_NOTIF_22, null],
  ["Vikas Balia", 27, 1999, C_RHC, "R/1136/1999", "Jodhpur", "Designated Senior Advocate (Principal Seat, Jodhpur)", "RHC Notice / NLU Jodhpur", null],
  ["Ramindra Singh Saluja", 42, 1984, C_RHC, "R/323/1984", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Hem Raj Soni", 41, 1985, C_RHC, "R/124/1985", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Pankaj Mehta", 36, 1990, C_RHC, "R/60/1990", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Sandeep Bhandawat", 36, 1990, C_RHC, "R/352/1990", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Sanjay Mathur", 34, 1992, C_RHC, "R/517/1992", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Bhanu Prakash Mathur", 34, 1992, C_RHC, "R/659/1992", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Vinay Jain", 33, 1993, C_RHC, "R/298/1993", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["C.S. Kotwani", 33, 1993, C_RHC, "R/317/1993", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Mansoor Ahmed Siddiqui", 33, 1993, C_RHC, "R/662/1993", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Sandeep Saruparia", 29, 1997, C_RHC, "R/1047/1997", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Deen Dayal Purohit", 26, 2000, C_RHC, "R/954/2000", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Satya Prakash Sharma", 26, 2000, C_RHC, "R/1794/2000", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Rakesh Arora", 25, 2001, C_RHC, "R/584/2001", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Dr. Javed Khan Moyal", 25, 2001, C_RHC, "R/1131/2001", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Pankaj Sharma", 25, 2001, C_RHC, "R/2049/2001", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Sheetal Kumbhat", 24, 2002, C_RHC, "R/803/2002", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Manish Kumar", 24, 2002, C_RHC, "R/2169/2002", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Vinay Kothari", 19, 2007, C_RHC, "R/1231/2007", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Lokesh Mathur", 19, 2007, C_RHC, "R/1817/2007", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Sharad Kothari", 18, 2008, C_RHC, "R/703/2008", "Jodhpur", N_APP_26, S_NOTICE_26, null],
  ["Santosh Kumar Jain", 54, 1972, C_RHC, "R/158/1972", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Rajendra Prasad Garg", 51, 1975, C_RHC, "R/399/1975", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Shiv Charan Gupta", 50, 1976, C_RHC, "R/594/1976", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Hanuman Choudhary", 48, 1978, C_RHC, "R/151/1978", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Mohd. Ashfaq Khan", 44, 1982, C_RHC, "R/116/1982", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Prahlad Singh", 43, 1983, C_RHC, "R/191/1983", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Amod Kasliwal", 42, 1984, C_RHC, "R/469/1984", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Virendra Kumar Agarwal", 42, 1984, C_RHC, "R/481/1984", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Dharmveer Tholiya", 39, 1987, C_RHC, "R/140/1987", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Dr. Yogesh Kumar Gupta", 39, 1987, C_RHC, "R/154/1987", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Manu Bhargava", 37, 1989, C_RHC, "R/93/1989", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Naina Saraf", 37, 1989, C_RHC, "R/594/1989", "Jaipur", N_APP_26_W, S_NOTICE_26, null],
  ["Brahmanand Sandu", 37, 1989, C_RHC, "R/600/1989", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Rajesh Kumar Sharma", 37, 1989, C_RHC, "R/605/1989", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Azad Ahmed", 36, 1990, C_RHC, "R/249/1990", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Lakhan Lal Gupta", 36, 1990, C_RHC, "R/358/1990", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Rinesh Kumar Gupta", 35, 1991, C_RHC, "R/196/1991", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Chiranji Lal Saini", 35, 1991, C_RHC, "R/545/1991", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Anurag Sharma", 34, 1992, C_RHC, "R/139/1992", "Jaipur", N_APP_26, S_NOTICE_26, null],
  ["Susan Mathew", 26, 2000, C_RHC, "R/512A/2000", "Jaipur", N_APP_26_W, S_NOTICE_26, null],
  ["Anita Aggarwal", 21, 2005, C_RHC, "R/1781/2005", "Jaipur", N_APP_26_W, S_NOTICE_26, null],
];
