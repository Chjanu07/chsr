export type StateName =
  | "Uttar Pradesh"
  | "Maharashtra"
  | "West Bengal"
  | "Bihar"
  | "Rajasthan"
  | "Andhra Pradesh"
  | "Karnataka";

export type CourtType =
  | "District Court"
  | "High Court"
  | "Supreme Court"
  | "High Court / Supreme Court"
  | "District Court / High Court";

export type CourtTier = "District Court" | "High Court" | "Supreme Court";
export type CourtFilter = "All" | CourtTier;

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Lawyer {
  id: string;
  state: StateName;
  lawyerName: string;
  yearsOfPractice: number | string | null;
  enrolmentYear: number | null;
  courtType: CourtType;
  courtBenchDetail: string;
  enrolmentNumber: string | null;
  locationDistrict: string;
  locality: string | null;
  coordinates: Coordinates | null;
  designationNotes: string | null;
  source: string;
  officialSource: boolean;
}

export interface LawyerWithDistance extends Lawyer {
  distanceKm: number | null;
}
