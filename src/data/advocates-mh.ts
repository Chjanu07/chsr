import type { Row } from "@/data/build";

/**
 * Source: Maharashtra_Lawyers_Sample_Top40_Updated.xlsx.
 * This is a sample, NOT a ranking of "best" lawyers.
 * - "Maharashtra" as district = city not in the sheet yet -> UI shows "Available soon".
 * - BHC Verified List masks the enrolment year as XXXX in public bulk PDFs.
 * - Senior Advocate notifications and Bar Council member pages do not publish enrolment numbers
 *   (kept as null so enrolment search stays accurate).
 */
const S_NOTIF = "BHC Notification 13.01.2025";
const S_VERIFIED = "BHC Verified List May 2026";
const S_BCMG = "Bar Council Maharashtra & Goa";
const SR_NOTE = "Senior Advocate (designated 13 Jan 2025)";
const SR_WOMAN_NOTE = "Senior Advocate (designated 13 Jan 2025); woman advocate";
const V_NOTE = "Verified Advocate";

export const ROWS_MH: Row[] = [
  ["Rajiolochan Bhalchandra Puranik", "25+", null, "Bombay High Court (Nagpur)", null, "Nagpur", SR_NOTE, S_NOTIF, null],
  ["Prakash D. Shah", "30+", null, "Bombay High Court", null, "Mumbai", SR_NOTE, S_NOTIF, "Nariman Point"],
  ["Vijay Dinkarrao Patil", "25+", null, "Bombay High Court", null, "Mumbai", SR_NOTE, S_NOTIF, "Kala Ghoda"],
  ["Sunip Kumar Sen", "25+", null, "Bombay High Court", null, "Mumbai", SR_NOTE, S_NOTIF, null],
  ["Satish Laxmanrao Maneshinde", "25+", null, "Bombay High Court", null, "Mumbai", SR_NOTE, S_NOTIF, "Worli"],
  ["Nandkumar Bhagwanrao Khandare", "25+", null, "Bombay High Court (Aurangabad)", null, "Aurangabad", SR_NOTE, S_NOTIF, null],
  ["Dinesh Sharad Purandare", "25+", null, "Bombay High Court", null, "Mumbai", SR_NOTE, S_NOTIF, "Fort"],
  ["Sudesh Manohar Usgaonkar", "25+", null, "Bombay High Court", null, "Mumbai", SR_NOTE, S_NOTIF, "Goa related"],
  ["Sanjeev Prataprao Kadam", "25+", null, "Bombay High Court", null, "Maharashtra", SR_NOTE, S_NOTIF, null],
  ["Deepa Prashant Chawan", "20+", null, "Bombay High Court", null, "Mumbai", SR_WOMAN_NOTE, S_NOTIF, null],
  ["Manjari Dhanesh Shah", "20+", null, "Bombay High Court", null, "Mumbai", SR_WOMAN_NOTE, S_NOTIF, "Fort"],
  ["Pranav Pradyumna Badheka", "20+", null, "Bombay High Court", null, "Mumbai", SR_NOTE, S_NOTIF, "Nariman Point"],
  ["Kirtidev Girish Munshi", "20+", null, "Bombay High Court", null, "Mumbai", SR_NOTE, S_NOTIF, null],
  ["Abhishek Mookherjee", null, null, "Bombay High Court", "MAH/3948/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Abhyankar Chitrasen Jagannath", null, null, "Bombay High Court", "MAH/1313/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Acharya Nitesh Sanjeeva", null, null, "Bombay High Court", "MAH/5248/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Bafna Pankaj Bhanwarlal", null, null, "Bombay High Court", null, "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Bajaj Subhashchandra Pritamchand", null, null, "Bombay High Court", "MAH/1923/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Barge Parshuram Manikrao", null, null, "Bombay High Court", "MAH/42/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Bhagwat Rameshwar Maroti", null, null, "Bombay High Court", "MAH/1467/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Bhamburkar Vasantrao Govindrao", null, null, "Bombay High Court", "MAH/1555/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Bhatia Kishor Narayandas", null, null, "Bombay High Court", null, "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Bhatt Atul Mohanlal", null, null, "Bombay High Court", "MAH/465/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Bhojwani Sanjay Laxmikant", null, null, "Bombay High Court", "MAH/290/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Patil Bhalchandra Ramrao", null, null, "Bombay High Court", "MAH/324/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Patil Hindurao Dadu", null, null, "Bombay High Court", "MAH/1381/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Mhatre Kishorekumar Ganpatrao", null, null, "Bombay High Court", "MAH/1499/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Mirchandani Manoj Mohan", null, null, "Bombay High Court", "MAH/728/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Pathak Shailesh Sharad", null, null, "Bombay High Court", "MAH/2711/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Rode Vijay Khandu", null, null, "Bombay High Court", "MAH/4508/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Sahu Rajendra Gulab", null, null, "Bombay High Court", "MAH/3183/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Sardal Vijay Sitaram", null, null, "Bombay High Court", "MAH/1398/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Sharma Tarun Subhash", null, null, "Bombay High Court", "MAH/5000/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Uday Prakash Warunjikar", "30+", null, "Bombay High Court / Bar Council", null, "Mumbai", "Bar Council of Maharashtra & Goa member (ex Vice-Chairman)", S_BCMG, "Fort"],
  ["Jayant Dattatray Jaibhave", null, null, "District / High Court", null, "Nashik", "Bar Council member", S_BCMG, null],
  ["Gajanan Babaji Chavan", null, null, "District / High Court", null, "Thane", "Bar Council member (ex-Chairman)", S_BCMG, null],
  ["Milind Shivshankar Thobde", null, null, "District / High Court", null, "Solapur", "Bar Council member (ex-Chairman)", S_BCMG, null],
  ["Abhyankar Shriganesh Dhananjay", null, null, "Bombay High Court", "MAH/1531/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Acharya Vinsha Satish", null, null, "Bombay High Court", "MAH/1711/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
  ["Bafna Chandrakumar Gulabchandji", null, null, "Bombay High Court", "MAH/1187/XXXX", "Maharashtra", V_NOTE, S_VERIFIED, null],
];
