export type CourtType =
  | "District Court"
  | "High Court"
  | "Supreme Court"
  | "High Court / Supreme Court";

export type CourtTier = "District Court" | "High Court" | "Supreme Court";
export type CourtFilter = "All" | CourtTier;

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Lawyer {
  id: string;
  lawyerName: string;
  yearsOfPractice: number | string | null; // 41, "40+" or null (unknown)
  enrolmentYear: number | null;
  courtType: CourtType;
  courtBenchDetail: string;
  enrolmentNumber: string | null;
  locationDistrict: string;
  coordinates: Coordinates | null; // null = district not known yet
  designationNotes: string | null;
  source: string;
  officialSource: boolean; // true when the source is an official public roll / bar list
}

export interface LawyerWithDistance extends Lawyer {
  distanceKm: number | null;
}
