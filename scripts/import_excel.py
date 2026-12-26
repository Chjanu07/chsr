#!/usr/bin/env python3
"""Convert any lawyers Excel sheet into src/data/advocates-<code>.ts and wire it into advocates.ts."""
import argparse, json, pathlib, re, sys
import pandas as pd

def find_header_row(df_raw):
    for i in range(min(10, len(df_raw))):
        vals = [str(v).strip().lower() for v in df_raw.iloc[i].tolist()]
        if any("lawyer name" in v for v in vals):
            return i
    raise SystemExit("Could not find a header row containing 'Lawyer Name'")

def col_like(cols, *keywords):
    for c in cols:
        low = str(c).lower()
        if any(k in low for k in keywords):
            return c
    return None

def parse_enrol(raw):
    s = str(raw).strip()
    if not s or s.lower() in ("nan", "—", "-"):
        return None, None
    if re.match(r"^[A-Z]{1,6}/[\w-]+/\w+", s):
        m = re.search(r"/(\d{4})$", s)
        yr = int(m.group(1)) if m and "Sr." not in s else None
        return s, yr
    m = re.search(r"enrolled.*?(\d{4})", s, re.I)
    return None, (int(m.group(1)) if m else None)

def parse_loc(raw, state_name):
    s = str(raw).strip()
    if not s or s.lower() in ("nan", "—", "-"):
        return state_name, None
    if "(" in s and s.endswith(")"):
        city, loc = s.split("(", 1)
        return city.strip(), loc[:-1].strip()
    if " / " in s:
        a, b = [x.strip() for x in s.split(" / ", 1)]
        if b.lower() in (state_name.lower(), "region"):
            return a, None
        return a, (f"Also {b}" if b in ("New Delhi", "Delhi", "Indore") else b)
    return s, None

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("excel", help="Path to .xlsx file")
    ap.add_argument("--code", required=True, help="Short lowercase state code, e.g. gj, tn, mp")
    ap.add_argument("--state", required=True, help="Full state name, e.g. 'Gujarat'")
    ap.add_argument("--sheet", default=0, help="Sheet name or 0-based index")
    ap.add_argument("--year", type=int, default=2026, help="Reference year for practice calculation")
    args = ap.parse_args()

    raw = pd.read_excel(args.excel, sheet_name=args.sheet, header=None)
    hdr = find_header_row(raw)
    df = pd.read_excel(args.excel, sheet_name=args.sheet, skiprows=hdr)
    cols = df.columns.tolist()

    c_name = col_like(cols, "lawyer name", "name")
    c_yrs = col_like(cols, "years")
    c_court = col_like(cols, "court")
    c_enrol = col_like(cols, "enrolment", "bar reg")
    c_loc = col_like(cols, "location", "bench", "district")
    c_notes = col_like(cols, "notes", "designation")
    c_src = col_like(cols, "source")

    seen = set()
    rows = []
    for _, r in df.iterrows():
        name = str(r[c_name]).strip() if c_name else ""
        if not name or name.lower() == "nan":
            continue
        key = name.lower()
        if key in seen:
            continue
        seen.add(key)

        enrol_no, enrol_yr = parse_enrol(r[c_enrol]) if c_enrol else (None, None)
        yr_raw = str(r[c_yrs]).strip() if c_yrs else ""
        if yr_raw in ("", "nan", "—", "-"):
            yrs = (args.year - enrol_yr) if enrol_yr else None
        elif yr_raw.isdigit():
            yrs = int(yr_raw)
        else:
            yrs = yr_raw

        court = str(r[c_court]).strip() if c_court else f"{args.state} High Court"
        district, locality = parse_loc(r[c_loc], args.state) if c_loc else (args.state, None)
        notes = str(r[c_notes]).strip() if c_notes and str(r[c_notes]).strip() not in ("", "nan", "—") else None
        src = str(r[c_src]).strip() if c_src and str(r[c_src]).strip() not in ("", "nan") else "Public roll"

        rows.append([name, yrs, enrol_yr, court, enrol_no, district, notes, src, locality])

    const_name = f"ROWS_{args.code.upper()}"
    out_path = pathlib.Path(f"src/data/advocates-{args.code.lower()}.ts")
    body = "\n".join(f"  {json.dumps(row, ensure_ascii=False)}," for row in rows)
    out_path.write_text(
        f'import type {{ Row }} from "@/data/build";\n\n'
        f'/** Auto-imported from {pathlib.Path(args.excel).name} ({len(rows)} unique rows) */\n'
        f"export const {const_name}: Row[] = [\n{body}\n];\n",
        encoding="utf-8",
    )
    print(f"Wrote {out_path} ({len(rows)} rows)")

    adv_path = pathlib.Path("src/data/advocates.ts")
    adv = adv_path.read_text(encoding="utf-8")
    imp_line = f'import {{ {const_name} }} from "@/data/advocates-{args.code.lower()}";'
    spread_line = f'  ...{const_name}.map((r, i) => build(r, `{args.code.lower()}-${{pad(i + 1)}}`, "{args.state}")),'
    if imp_line not in adv:
        adv = re.sub(r'(import \{ ROWS_\w+ \} from "@/data/advocates-[\w-]+";\n)(?!import)', r"\1" + imp_line + "\n", adv, count=1)
        adv = adv.replace("];\n", spread_line + "\n];\n")
        adv_path.write_text(adv, encoding="utf-8")
        print(f"Wired {const_name} into src/data/advocates.ts")
    else:
        print(f"src/data/advocates.ts already includes {const_name}")

if __name__ == "__main__":
    main()
