#!/usr/bin/env bash
# Runs the whole chain on the invented sample and checks the result. Usage: bash sample/selftest.sh [WORKDIR]
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; S="$HERE/../scripts"
W="${1:-$(mktemp -d)}"
python3 "$S/extract_pages.py" "$HERE/bidset" --out "$W/pages"
python3 "$S/scan.py" "$W"
cp "$HERE/findings.json" "$W/findings.json"
python3 "$S/verify.py" "$W/findings.json" --work "$W"
python3 "$S/build_workbook.py" "$W"
python3 - "$W" <<'PY'
import json, sys, zipfile, csv, os
W = sys.argv[1]
v = json.load(open(os.path.join(W, "verified.json")))
r = v["report"]
ok = True
def need(cond, msg):
    global ok
    print(("PASS " if cond else "FAIL ") + msg); ok = ok and cond
need(r["verified"] == 4, f"4 planted findings verified (got {r['verified']})")
need(r["unverified"] == 1 and v["unverified"][0]["id"] == "X1", "the planted wrong-page cite is on Unverified")
need(r["unverified_quotes_in_findings"] == 0, "0 unverified quotes among findings")
mm = list(csv.DictReader(open(os.path.join(W, "scan", "mismatches.csv"))))
need(any("PMP-2104" in m["extra_flagged_future"] and "PMP-2106" in m["extra_flagged_future"] for m in mm), "scan flags PMP-2104/2106 as future positions")
ex = list(csv.DictReader(open(os.path.join(W, "scan", "existing.csv"))))
need(any(e["structure"] == "Lift Station 1" and "LSP-2502" in e["existing_evidence"] for e in ex), "scan ties LSP-2502 to existing Lift Station 1")
ad = list(csv.DictReader(open(os.path.join(W, "scan", "addenda.csv"))))
need(any("allowance" in a["cost_flags"] and "11380" == a["section"] for a in ad), "scan finds the addendum allowance on Section 11380")
pk = list(csv.DictReader(open(os.path.join(W, "scan", "packages.csv"))))
need(any(p["section"] == "11555" for p in pk), "scan finds the Early Works split in Section 11555")
z = zipfile.ZipFile(os.path.join(W, "bid-set-check.xlsx"))
need(sum(1 for n in z.namelist() if n.startswith("xl/worksheets/")) == 9, "workbook has 9 tabs")
print("SELFTEST", "PASSED" if ok else "FAILED", "->", W)
sys.exit(0 if ok else 1)
PY
