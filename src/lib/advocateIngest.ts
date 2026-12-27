import { STATE_CONFIGS, STATE_MAP, STATE_NAMES } from "@/data/states";
import { buildLawyerRecord, type NormalizedAdvocateInput } from "@/lib/lawyerFactory";
import type { CourtTier, Lawyer, StateName } from "@/types/lawyer";

export interface RawAdvocateRow {
  rowIndex: number;
  sheetName: string;
  lawyerName: string;
  enrolmentNumber: string;
  court: string;
  state: string;
  district: string;
  yearOrExp: string;
  designation: string;
  source: string;
  phone?: string;
  email?: string;
}

export interface ValidatedRow {
  rowIndex: number;
  sheetName: string;
  valid: boolean;
  errors: string[];
  fixes: string[];
  raw: RawAdvocateRow;
  lawyer: Lawyer | null;
  normalized?: NormalizedAdvocateInput;
}

export interface DetectedColumnMap {
  sheetName: string;
  headerRowIndex: number;
  inferredWithoutHeaders: boolean;
  mapping: Partial<Record<keyof RawAdvocateRow, string>>;
}

export interface WorkbookIngestReport {
  fileName: string;
  totalRowsScanned: number;
  validRows: ValidatedRow[];
  invalidRows: ValidatedRow[];
  columnsDetected: DetectedColumnMap[];
}

const CURRENT_YEAR = new Date().getFullYear();

const PREFIX_TO_STATE: Record<string, StateName> = {
  UP: "Uttar Pradesh",
  MAH: "Maharashtra",
  MH: "Maharashtra",
  WB: "West Bengal",
  F: "West Bengal",
  BR: "Bihar",
  BIH: "Bihar",
  B: "Bihar",
  RJ: "Rajasthan",
  RAJ: "Rajasthan",
  R: "Rajasthan",
  AP: "Andhra Pradesh",
  KAR: "Karnataka",
  KA: "Karnataka",
  MP: "Madhya Pradesh",
  TN: "Tamil Nadu",
  MS: "Tamil Nadu",
  KL: "Kerala",
  K: "Kerala",
  GJ: "Gujarat",
  G: "Gujarat",
  TS: "Telangana",
  DL: "Delhi",
  D: "Delhi",
  PB: "Punjab",
  PH: "Punjab",
  HR: "Haryana",
  UK: "Uttarakhand",
  UA: "Uttarakhand",
  HP: "Himachal Pradesh",
  OR: "Odisha",
  OD: "Odisha",
  JH: "Jharkhand",
  CG: "Chhattisgarh",
  AS: "Assam",
  JK: "Jammu & Kashmir",
  GA: "Goa",
  TR: "Tripura",
  MN: "Manipur",
  ML: "Meghalaya",
  SK: "Sikkim",
};

const STATE_ALIASES: Record<string, StateName> = {
  "uttar pradesh": "Uttar Pradesh",
  up: "Uttar Pradesh",
  "u.p.": "Uttar Pradesh",
  "u.p": "Uttar Pradesh",
  maharashtra: "Maharashtra",
  mh: "Maharashtra",
  mah: "Maharashtra",
  "west bengal": "West Bengal",
  wb: "West Bengal",
  "w.b.": "West Bengal",
  bihar: "Bihar",
  br: "Bihar",
  bih: "Bihar",
  rajasthan: "Rajasthan",
  rj: "Rajasthan",
  raj: "Rajasthan",
  "andhra pradesh": "Andhra Pradesh",
  ap: "Andhra Pradesh",
  "a.p.": "Andhra Pradesh",
  karnataka: "Karnataka",
  ka: "Karnataka",
  kar: "Karnataka",
  "madhya pradesh": "Madhya Pradesh",
  mp: "Madhya Pradesh",
  "m.p.": "Madhya Pradesh",
};

const COURT_TO_STATE: [RegExp, StateName][] = [
  [/allahabad|lucknow|prayagraj/i, "Uttar Pradesh"],
  [/bombay|mumbai|nagpur|aurangabad/i, "Maharashtra"],
  [/calcutta|kolkata|jalpaiguri/i, "West Bengal"],
  [/patna/i, "Bihar"],
  [/jodhpur|jaipur|rajasthan/i, "Rajasthan"],
  [/amaravati|andhra|aphc/i, "Andhra Pradesh"],
  [/bengaluru|bangalore|dharwad|kalaburagi|karnataka/i, "Karnataka"],
  [/jabalpur|indore|gwalior|madhya pradesh/i, "Madhya Pradesh"],
];

const BANNED_NAME_WORDS = new Set([
  "name", "advocate", "advocate name", "lawyer", "lawyer name", "counsel",
  "full name", "total", "grand total", "s.no", "sl no", "sr no", "test",
  "demo", "sample", "unknown", "null", "undefined", "n/a", "na", "nil", "none", "page",
]);

const STD_ENROL_RE = /^([A-Z]{1,4})\/([0-9]{1,7}(?:-[A-Z0-9]{1,3})?)\/(19[5-9]\d|20[0-2]\d)$/;
const FLIPPED_ENROL_RE = /^([A-Z]{1,4})\/(19[5-9]\d|20[0-2]\d)\/([0-9]{1,7}(?:-[A-Z0-9]{1,3})?)$/;
const AOR_ENROL_RE = /^AOR[-/\s]?([0-9]{2,5})$/;
const EMBEDDED_ENROL_RE =
  /\b([A-Z]{1,4}[/\-](?:[0-9]{1,7}(?:-[A-Z0-9]{1,3})?[/\-](?:19[5-9]\d|20[0-2]\d)|(?:19[5-9]\d|20[0-2]\d)[/\-][0-9]{1,7})|AOR[-/\s]?[0-9]{2,5})\b/i;

function normalizeSpaces(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}

function smartTitleCase(name: string): string {
  const letters = name.replace(/[^a-zA-Z]/g, "");
  const isAllUpper = letters.length > 3 && letters === letters.toUpperCase();
  const isAllLower = letters.length > 3 && letters === letters.toLowerCase();
  if (!isAllUpper && !isAllLower) return name;

  return name
    .split(" ")
    .map((token) => {
      if (/^([A-Za-z]\.){1,5}[A-Za-z]?$/.test(token)) return token.toUpperCase();
      if (token.length === 1) return token.toUpperCase();
      return token
        .split("-")
        .map((part) => (part ? part[0].toUpperCase() + part.slice(1).toLowerCase() : ""))
        .join("-");
    })
    .join(" ");
}

export function cleanAndValidateName(raw: string): {
  cleaned: string;
  errors: string[];
  fixes: string[];
} {
  const errors: string[] = [];
  const fixes: string[] = [];
  let s = normalizeSpaces(raw);

  if (!s) return { cleaned: "", errors: ["Advocate name is required."], fixes };

  if (/^\b(late|sh\.?\s*late)\b/i.test(s)) {
    errors.push("Entry marked as 'Late' (deceased advocates cannot be listed as active).");
  }

  const stripped = s.replace(
    /^(?:adv\.?|advocate|shri\.?|sri\.?|smt\.?|mr\.?|mrs\.?|ms\.?|miss|dr\.?|prof\.?|hon'?ble)\s+/i,
    "",
  );
  if (stripped !== s) {
    fixes.push(`Removed title prefix ("${s}" → "${stripped}").`);
    s = normalizeSpaces(stripped);
  }

  const parenMatch = s.match(/^(.+?)\s*\((senior advocate|aor|advocate[^)]*)\)$/i);
  if (parenMatch) {
    s = normalizeSpaces(parenMatch[1]);
    fixes.push(`Separated designation "(${parenMatch[2]})" from name.`);
  }

  if (/\d/.test(s)) errors.push(`Name cannot contain numbers ("${s}").`);
  if (/[^a-zA-Z\s.'\-\u0900-\u0D7F]/.test(s)) {
    errors.push(`Name contains disallowed symbols ("${s}").`);
  }

  const alphaCount = (s.match(/[a-zA-Z\u0900-\u0D7F]/g) ?? []).length;
  if (alphaCount < 3) errors.push("Name must contain at least 3 letters.");

  if (BANNED_NAME_WORDS.has(s.toLowerCase())) {
    errors.push(`"${s}" looks like a header or placeholder rather than an advocate's name.`);
  }

  const cased = smartTitleCase(s);
  if (cased !== s) {
    fixes.push(`Normalized casing ("${s}" → "${cased}").`);
    s = cased;
  }

  return { cleaned: s, errors, fixes };
}

export function cleanAndValidateEnrolment(raw: string): {
  normalized: string;
  prefix: string | null;
  year: number | null;
  isAor: boolean;
  errors: string[];
  fixes: string[];
} {
  const errors: string[] = [];
  const fixes: string[] = [];
  let s = normalizeSpaces(raw).toUpperCase();

  if (!s) {
    return {
      normalized: "",
      prefix: null,
      year: null,
      isAor: false,
      errors: ["Bar Council enrolment / practice number is required (e.g. AP/279/1974 or UP/4521/2018)."],
      fixes,
    };
  }

  const labelStripped = s.replace(
    /^(?:ENROL(?:LMENT)?|REG(?:ISTRATION)?|BAR|COP|SANAD)\s*(?:NO\.?|#|:|-)?\s*/i,
    "",
  );
  if (labelStripped !== s) {
    s = labelStripped.trim();
    fixes.push(`Cleaned enrolment label → "${s}".`);
  }

  const embedded = s.match(EMBEDDED_ENROL_RE);
  if (embedded && embedded[1].toUpperCase() !== s) {
    fixes.push(`Extracted enrolment "${embedded[1].toUpperCase()}" from "${s}".`);
    s = embedded[1].toUpperCase();
  }

  if (!s.includes("/") && /^[A-Z]{1,4}[-\s][0-9]{1,7}(?:-[A-Z0-9]{1,2})?[-\s](?:19|20)\d{2}$/.test(s)) {
    const parts = s.split(/\s+/);
    const converted =
      parts.length === 3 ? parts.join("/") : s.replace(/^([A-Z]{1,4})-(.+)-((?:19|20)\d{2})$/, "$1/$2/$3");
    fixes.push(`Standardized separator ("${s}" → "${converted}").`);
    s = converted;
  } else {
    s = s.replace(/\\/g, "/").replace(/\s*\/\s*/g, "/");
  }

  const aor = s.match(AOR_ENROL_RE);
  if (aor) {
    const norm = `AOR/${aor[1]}`;
    if (norm !== raw.trim().toUpperCase()) fixes.push(`Standardized AOR code → "${norm}".`);
    return { normalized: norm, prefix: "AOR", year: null, isAor: true, errors, fixes };
  }

  const std = s.match(STD_ENROL_RE);
  if (std) {
    const year = Number(std[3]);
    if (year < 1950 || year > CURRENT_YEAR) {
      errors.push(`Enrolment year ${year} is outside valid range (1950–${CURRENT_YEAR}).`);
    }
    return { normalized: `${std[1]}/${std[2]}/${std[3]}`, prefix: std[1], year, isAor: false, errors, fixes };
  }

  const flipped = s.match(FLIPPED_ENROL_RE);
  if (flipped) {
    const year = Number(flipped[2]);
    const norm = `${flipped[1]}/${flipped[3]}/${flipped[2]}`;
    if (year < 1950 || year > CURRENT_YEAR) {
      errors.push(`Enrolment year ${year} is outside valid range (1950–${CURRENT_YEAR}).`);
    } else {
      fixes.push(`Converted year-first roll ("${s}" → "${norm}").`);
    }
    return { normalized: norm, prefix: flipped[1], year, isAor: false, errors, fixes };
  }

  errors.push(
    `Invalid Bar Council enrolment structure ("${raw.trim()}"). Expected STATE/NO/YEAR (e.g. AP/279/1974, UP/4521/2018) or AOR/1234.`,
  );
  return { normalized: s, prefix: null, year: null, isAor: false, errors, fixes };
}

function inferState(
  rawState: string,
  enrolPrefix: string | null,
  court: string,
  district: string,
): { state: StateName | null; fix?: string } {
  const s = normalizeSpaces(rawState).toLowerCase();
  if (s) {
    if (STATE_ALIASES[s]) return { state: STATE_ALIASES[s] };
    const exact = STATE_NAMES.find((st) => st.toLowerCase() === s);
    if (exact) return { state: exact };
    const partial = STATE_NAMES.find((st) => s.includes(st.toLowerCase()));
    if (partial) return { state: partial };
  }

  if (enrolPrefix && PREFIX_TO_STATE[enrolPrefix]) {
    return {
      state: PREFIX_TO_STATE[enrolPrefix],
      fix: `Auto-inferred state "${PREFIX_TO_STATE[enrolPrefix]}" from "${enrolPrefix}/".`,
    };
  }

  for (const [re, st] of COURT_TO_STATE) {
    if (re.test(court)) return { state: st, fix: `Auto-inferred state "${st}" from court name.` };
  }

  const distLower = normalizeSpaces(district).toLowerCase();
  if (distLower) {
    for (const cfg of STATE_CONFIGS) {
      for (const [city, label] of Object.entries(cfg.cityLabels ?? {})) {
        if (city.toLowerCase() === distLower || label.toLowerCase() === distLower || distLower.includes(city.toLowerCase())) {
          return { state: cfg.name, fix: `Auto-inferred state "${cfg.name}" from city "${district}".` };
        }
      }
      for (const city of Object.keys(cfg.cities)) {
        if (city.toLowerCase() === distLower || distLower.includes(city.toLowerCase())) {
          return { state: cfg.name, fix: `Auto-inferred state "${cfg.name}" from district "${district}".` };
        }
      }
    }
  }

  return { state: null };
}

function resolveCourt(rawCourt: string, state: StateName | null, isAor: boolean): {
  courtTier: CourtTier;
  courtName: string;
} {
  const s = normalizeSpaces(rawCourt);
  if (isAor || /supreme|\bsc\b|sci\b|aor\b/i.test(s)) {
    return { courtTier: "Supreme Court", courtName: s && !/^(sc|sci)$/i.test(s) ? s : "Supreme Court of India" };
  }
  if (/district|sessions|civil judge|magistrate|family court|trial|\bdc\b/i.test(s)) {
    return { courtTier: "District Court", courtName: s && !/^dc$/i.test(s) ? s : "District & Sessions Court" };
  }
  const hcDefault = state ? STATE_MAP[state]?.courtsInfo?.highCourtName : "High Court";
  return { courtTier: "High Court", courtName: s && !/^(hc|high court)$/i.test(s) ? s : hcDefault || "High Court" };
}

function parseYearOrExp(raw: string): number | null {
  const s = normalizeSpaces(raw);
  if (!s) return null;
  const yMatch = s.match(/\b(19[5-9]\d|20[0-2]\d)\b/);
  if (yMatch) {
    const yr = Number(yMatch[1]);
    if (yr >= 1950 && yr <= CURRENT_YEAR) return yr;
  }
  const expMatch = s.match(/^(\d{1,2})\s*(?:yrs?|years?)?$/i);
  if (expMatch) {
    const yrs = Number(expMatch[1]);
    if (yrs >= 0 && yrs <= 75) return CURRENT_YEAR - yrs;
  }
  return null;
}

export function validateAdvocateRow(
  raw: RawAdvocateRow,
  existingEnrolments: Set<string>,
  existingNameState: Set<string>,
): ValidatedRow {
  const errors: string[] = [];
  const fixes: string[] = [];

  const nameRes = cleanAndValidateName(raw.lawyerName);
  errors.push(...nameRes.errors);
  fixes.push(...nameRes.fixes);

  const enrolRes = cleanAndValidateEnrolment(raw.enrolmentNumber);
  errors.push(...enrolRes.errors);
  fixes.push(...enrolRes.fixes);

  const stateRes = inferState(raw.state, enrolRes.prefix, raw.court, raw.district);
  if (stateRes.fix) fixes.push(stateRes.fix);
  if (!stateRes.state) {
    errors.push(
      raw.state
        ? `State "${raw.state}" is not one of the ${STATE_NAMES.length} configured states (${STATE_NAMES.join(", ")}).`
        : "State could not be determined from row, enrolment prefix, or district.",
    );
  }

  const parsedYear = parseYearOrExp(raw.yearOrExp);
  let enrolmentYear = enrolRes.year ?? parsedYear ?? CURRENT_YEAR;
  if (enrolRes.year && parsedYear && Math.abs(enrolRes.year - parsedYear) > 2) {
    fixes.push(`Used enrolment year ${enrolRes.year} over conflicting year column (${raw.yearOrExp}).`);
    enrolmentYear = enrolRes.year;
  } else if (!enrolRes.year && !parsedYear) {
    fixes.push(`Defaulted start year to ${CURRENT_YEAR}.`);
  }

  if (enrolmentYear < 1950 || enrolmentYear > CURRENT_YEAR) {
    errors.push(`Practice start year ${enrolmentYear} is invalid.`);
  }

  let district = normalizeSpaces(raw.district);
  if (district && /^\d+$/.test(district)) {
    errors.push(`District/city cannot be purely numeric ("${district}").`);
  }
  if (!district && stateRes.state) {
    district = STATE_MAP[stateRes.state]?.courtsInfo?.principalSeat ?? stateRes.state;
    fixes.push(`Defaulted district to "${district}".`);
  } else if (district) {
    const casedDist = smartTitleCase(district);
    if (casedDist !== district) district = casedDist;
  }

  const { courtTier, courtName } = resolveCourt(raw.court, stateRes.state, enrolRes.isAor);

  const compactEnrol = enrolRes.normalized.replace(/\s/g, "").toLowerCase();
  if (compactEnrol && existingEnrolments.has(compactEnrol)) {
    errors.push(`Duplicate enrolment number "${enrolRes.normalized}" already exists.`);
  }
  const nameKey =
    nameRes.cleaned && stateRes.state
      ? `${nameRes.cleaned.toLowerCase()}::${stateRes.state.toLowerCase()}`
      : "";
  if (nameKey && existingNameState.has(nameKey)) {
    errors.push(`Duplicate advocate "${nameRes.cleaned}" in ${stateRes.state} already exists.`);
  }

  if (errors.length > 0 || !stateRes.state) {
    return { rowIndex: raw.rowIndex, sheetName: raw.sheetName, valid: false, errors, fixes, raw, lawyer: null };
  }

  const slug = nameRes.cleaned.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 28);
  const id = `adm-${slug}-${Date.now().toString(36)}-${raw.rowIndex}`;

  const normalized: NormalizedAdvocateInput = {
    id,
    lawyerName: nameRes.cleaned,
    enrolmentNumber: enrolRes.normalized,
    enrolmentYear,
    courtTier,
    courtName,
    state: stateRes.state,
    locationDistrict: district,
    locationDetail: district,
    designation: normalizeSpaces(raw.designation) || `Verified Practising Advocate (${courtTier})`,
    source: normalizeSpaces(raw.source) || "Admin Verified Import",
    phone: raw.phone ? normalizeSpaces(raw.phone) : undefined,
    email: raw.email ? normalizeSpaces(raw.email) : undefined,
  };

  existingEnrolments.add(compactEnrol);
  existingNameState.add(nameKey);

  return {
    rowIndex: raw.rowIndex,
    sheetName: raw.sheetName,
    valid: true,
    errors: [],
    fixes,
    raw,
    normalized,
    lawyer: buildLawyerRecord(normalized),
  };
}

const HEADER_PATTERNS = {
  lawyerName: /\b(name|advocate|lawyer|counsel|member|practitioner)\b/i,
  enrolmentNumber: /\b(enrol|enroll|bar\s*no|bar\s*council|sanad|cop|reg(?:istration)?\s*no|roll\s*no|aor|practice\s*no|license)\b/i,
  court: /\b(court|bench|tribunal|forum|tier|level)\b/i,
  state: /\b(state|jurisdiction|province)\b/i,
  district: /\b(district|city|town|place|location|taluka|station|hq|address)\b/i,
  yearOrExp: /\b(year|date|dob|since|exp|experience|standing|practice\s*yrs|yrs)\b/i,
  designation: /\b(desig|title|role|category|status|rank|senior|specialty|specialisation|practice\s*area)\b/i,
  source: /\b(source|notification|gazette|roll|reference|remarks)\b/i,
  phone: /\b(phone|mobile|contact|tel|whatsapp)\b/i,
  email: /\b(email|e-mail|mail)\b/i,
} as const;

type MappedField = keyof typeof HEADER_PATTERNS;

function cellToString(val: unknown): string {
  if (val === null || val === undefined) return "";
  if (val instanceof Date) return String(val.getFullYear());
  return String(val).trim();
}

function detectHeaderRow(rows: string[][]): { headerIdx: number; colMap: Partial<Record<MappedField, number>> } {
  let bestIdx = -1;
  let bestScore = 0;
  let bestMap: Partial<Record<MappedField, number>> = {};

  for (let r = 0; r < Math.min(rows.length, 15); r++) {
    const row = rows[r];
    if (!row || row.filter(Boolean).length < 2) continue;

    const map: Partial<Record<MappedField, number>> = {};
    let score = 0;

    for (let c = 0; c < row.length; c++) {
      const cell = row[c];
      if (!cell || cell.length > 60) continue;
      if (/^(s\.?\s*no\.?|sr\.?\s*no\.?|sl\.?\s*no\.?|#|id)$/i.test(cell)) continue;

      for (const [field, re] of Object.entries(HEADER_PATTERNS) as [MappedField, RegExp][]) {
        if (map[field] !== undefined) continue;
        if (field === "enrolmentNumber" && /\bdate\b/i.test(cell)) continue;
        if (re.test(cell)) {
          map[field] = c;
          score += field === "lawyerName" || field === "enrolmentNumber" ? 2 : 1;
          break;
        }
      }
    }

    if (score > bestScore && score >= 2) {
      bestScore = score;
      bestIdx = r;
      bestMap = map;
    }
  }

  return { headerIdx: bestIdx, colMap: bestMap };
}

function inferColumnsFromContent(
  dataRows: string[][],
  existing: Partial<Record<MappedField, number>>,
): Partial<Record<MappedField, number>> {
  const colMap: Partial<Record<MappedField, number>> = { ...existing };
  const sample = dataRows.slice(0, 30);
  const maxCols = sample.reduce((m, r) => Math.max(m, r.length), 0);
  const usedCols = new Set(Object.values(colMap).filter((v): v is number => v !== undefined));
  const colValues = (c: number) => sample.map((r) => r[c] ?? "").filter(Boolean);

  if (colMap.enrolmentNumber === undefined) {
    let bestC = -1;
    let bestHits = 0;
    for (let c = 0; c < maxCols; c++) {
      if (usedCols.has(c)) continue;
      const vals = colValues(c);
      if (!vals.length) continue;
      const hits = vals.filter((v) => EMBEDDED_ENROL_RE.test(v)).length;
      if (hits / vals.length >= 0.35 && hits > bestHits) {
        bestHits = hits;
        bestC = c;
      }
    }
    if (bestC !== -1) { colMap.enrolmentNumber = bestC; usedCols.add(bestC); }
  }

  if (colMap.state === undefined) {
    for (let c = 0; c < maxCols; c++) {
      if (usedCols.has(c)) continue;
      const vals = colValues(c);
      if (!vals.length) continue;
      if (vals.filter((v) => Boolean(STATE_ALIASES[v.toLowerCase()])).length / vals.length >= 0.4) {
        colMap.state = c; usedCols.add(c); break;
      }
    }
  }

  if (colMap.court === undefined) {
    for (let c = 0; c < maxCols; c++) {
      if (usedCols.has(c)) continue;
      const vals = colValues(c);
      if (!vals.length) continue;
      if (vals.filter((v) => /high court|district|supreme|sessions|bench|\bhc\b|\bsc\b/i.test(v)).length / vals.length >= 0.35) {
        colMap.court = c; usedCols.add(c); break;
      }
    }
  }

  if (colMap.yearOrExp === undefined) {
    for (let c = 0; c < maxCols; c++) {
      if (usedCols.has(c)) continue;
      const vals = colValues(c);
      if (!vals.length) continue;
      if (vals.filter((v) => /\b(19[5-9]\d|20[0-2]\d)\b/.test(v) && v.length <= 16).length / vals.length >= 0.4) {
        colMap.yearOrExp = c; usedCols.add(c); break;
      }
    }
  }

  if (colMap.district === undefined) {
    const allKnownCities = new Set<string>();
    for (const cfg of STATE_CONFIGS) {
      for (const city of Object.keys(cfg.cities)) allKnownCities.add(city.toLowerCase());
    }
    for (let c = 0; c < maxCols; c++) {
      if (usedCols.has(c)) continue;
      const vals = colValues(c);
      if (!vals.length) continue;
      if (vals.filter((v) => allKnownCities.has(v.toLowerCase())).length / vals.length >= 0.3) {
        colMap.district = c; usedCols.add(c); break;
      }
    }
  }

  if (colMap.lawyerName === undefined) {
    let bestC = -1;
    let bestScore = 0;
    for (let c = 0; c < maxCols; c++) {
      if (usedCols.has(c)) continue;
      const vals = colValues(c);
      if (!vals.length) continue;
      const hits = vals.filter(
        (v) => v.length >= 4 && v.length <= 65 && !/\d/.test(v) && !/[@/]/.test(v) && /[a-zA-Z]{2,}/.test(v),
      ).length;
      if (hits / vals.length >= 0.45 && hits > bestScore) {
        bestScore = hits;
        bestC = c;
      }
    }
    if (bestC !== -1) { colMap.lawyerName = bestC; usedCols.add(bestC); }
  }

  return colMap;
}

export async function parseArbitraryWorkbook(
  file: File,
  existingAdvocates: Lawyer[],
): Promise<WorkbookIngestReport> {
  const XLSX = await import("xlsx");
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array", cellDates: true });

  const existingEnrolments = new Set<string>();
  const existingNameState = new Set<string>();
  for (const l of existingAdvocates) {
    if (l.enrolmentNumber) existingEnrolments.add(l.enrolmentNumber.replace(/\s/g, "").toLowerCase());
    existingNameState.add(`${l.lawyerName.toLowerCase()}::${l.state.toLowerCase()}`);
  }

  const validRows: ValidatedRow[] = [];
  const invalidRows: ValidatedRow[] = [];
  const columnsDetected: DetectedColumnMap[] = [];
  let totalRowsScanned = 0;

  for (const sheetName of wb.SheetNames) {
    const sheet = wb.Sheets[sheetName];
    if (!sheet) continue;

    const rawMatrix = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, defval: "" });
    const rows = rawMatrix
      .map((r) => (Array.isArray(r) ? r.map(cellToString) : []))
      .filter((r) => r.some((cell) => cell.length > 0));

    if (rows.length === 0) continue;

    const { headerIdx, colMap: headerMap } = detectHeaderRow(rows);
    const dataStart = headerIdx >= 0 ? headerIdx + 1 : 0;
    const dataRows = rows.slice(dataStart);
    if (dataRows.length === 0) continue;

    const finalMap = inferColumnsFromContent(dataRows, headerMap);
    const headerRow = headerIdx >= 0 ? rows[headerIdx] : [];

    const humanMap: Partial<Record<keyof RawAdvocateRow, string>> = {};
    for (const [field, colIdx] of Object.entries(finalMap) as [MappedField, number][]) {
      const colLetter = XLSX.utils.encode_col(colIdx);
      humanMap[field] = headerRow[colIdx]
        ? `${colLetter} ("${headerRow[colIdx]}")`
        : `Column ${colLetter} (auto-inferred)`;
    }

    columnsDetected.push({
      sheetName,
      headerRowIndex: headerIdx >= 0 ? headerIdx + 1 : 0,
      inferredWithoutHeaders: headerIdx < 0,
      mapping: humanMap,
    });

    dataRows.forEach((row, idx) => {
      const joined = row.filter(Boolean).join(" ");
      if (!joined || row.every((c) => /^\d+$/.test(c) || !c)) return;

      totalRowsScanned += 1;

      let lawyerName = finalMap.lawyerName !== undefined ? row[finalMap.lawyerName] ?? "" : "";
      let enrolmentNumber =
        finalMap.enrolmentNumber !== undefined ? row[finalMap.enrolmentNumber] ?? "" : "";

      if (!enrolmentNumber) {
        const hit = joined.match(EMBEDDED_ENROL_RE);
        if (hit) enrolmentNumber = hit[1];
      }

      if (lawyerName && enrolmentNumber && lawyerName.includes(enrolmentNumber)) {
        lawyerName = normalizeSpaces(lawyerName.replace(enrolmentNumber, "").replace(/[-–—,()]+$/g, ""));
      }

      const rawItem: RawAdvocateRow = {
        rowIndex: dataStart + idx + 1,
        sheetName,
        lawyerName,
        enrolmentNumber,
        court: finalMap.court !== undefined ? row[finalMap.court] ?? "" : "",
        state: finalMap.state !== undefined ? row[finalMap.state] ?? "" : "",
        district: finalMap.district !== undefined ? row[finalMap.district] ?? "" : "",
        yearOrExp: finalMap.yearOrExp !== undefined ? row[finalMap.yearOrExp] ?? "" : "",
        designation: finalMap.designation !== undefined ? row[finalMap.designation] ?? "" : "",
        source:
          (finalMap.source !== undefined ? row[finalMap.source] : "") || `Excel Import (${file.name})`,
        phone: finalMap.phone !== undefined ? row[finalMap.phone] : undefined,
        email: finalMap.email !== undefined ? row[finalMap.email] : undefined,
      };

      const verdict = validateAdvocateRow(rawItem, existingEnrolments, existingNameState);
      if (verdict.valid) validRows.push(verdict);
      else invalidRows.push(verdict);
    });
  }

  return { fileName: file.name, totalRowsScanned, validRows, invalidRows, columnsDetected };
}
