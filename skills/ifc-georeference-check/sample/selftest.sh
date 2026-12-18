#!/usr/bin/env bash
# Runs every command on the invented Example Creek samples and checks the results. Usage: bash sample/selftest.sh [WORKDIR]
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; G="python3 $HERE/../scripts/georef.py"
W="${1:-$(mktemp -d)}"; mkdir -p "$W"
C="$HERE/control.csv"
$G report "$HERE/example-creek.ifc" --json "$W/r-good.json" > "$W/r-good.txt"
$G report "$HERE/example-creek-foot.ifc" --json "$W/r-foot.json" > "$W/r-foot.txt"
$G report "$HERE/example-creek-local.ifc" --json "$W/r-local.json" > "$W/r-local.txt"
$G check "$HERE/example-creek.ifc" --control "$C" --json "$W/c-good.json" > "$W/c-good.txt"
$G check "$HERE/example-creek-foot.ifc" --control "$C" --json "$W/c-foot.json" > "$W/c-foot.txt"
$G check "$HERE/example-creek-rotation.ifc" --control "$C" --json "$W/c-rot.json" > "$W/c-rot.txt"
$G fit "$HERE/example-creek-rotation.ifc" --control "$C" --write "$W/fixed.ifc" --json "$W/f-rot.json" > "$W/f-rot.txt"
$G check "$W/fixed.ifc" --control "$C" --json "$W/c-fixed.json" > "$W/c-fixed.txt"
$G fit "$HERE/example-creek-local.ifc" --control "$C" --crs EPSG:2228 --map-unit ftUS --write "$W/geo.ifc" --json "$W/f-local.json" > "$W/f-local.txt"
$G check "$W/geo.ifc" --control "$C" --json "$W/c-geo.json" > "$W/c-geo.txt"
$G points "$HERE/example-creek.ifc" --csv "$W/points.csv" > /dev/null
$G check "$HERE/example-creek.ifc" --control "$HERE/control-2.csv" --json "$W/c-two.json" > "$W/c-two.txt"
$G check "$HERE/example-creek-swap.ifc" --control "$C" --json "$W/c-swap.json" > "$W/c-swap.txt"
$G check "$HERE/example-creek-zone.ifc" --control "$C" --json "$W/c-zone.json" > "$W/c-zone.txt"
$G check "$HERE/example-creek-2x3.ifc" --control "$C" --json "$W/c-2x3.json" > "$W/c-2x3.txt"
$G fit "$HERE/example-creek-2x3.ifc" --control "$C" --write "$W/fixed-2x3.ifc" --json "$W/f-2x3.json" > "$W/f-2x3.txt"
$G check "$W/fixed-2x3.ifc" --control "$C" --json "$W/c-fixed-2x3.json" > "$W/c-fixed-2x3.txt"
python3 - "$W" <<'PY'
import json, sys, os, csv
W = sys.argv[1]
J = lambda n: json.load(open(os.path.join(W, n)))
ok = True
def need(cond, msg):
    global ok
    print(("PASS " if cond else "FAIL ") + msg); ok = ok and cond
def errs(d): return [x['text'] for x in d['findings'] if x['level'] == 'error']
def has(d, word, level=None): return any(word in x['text'] and (level is None or x['level'] == level) for x in d['findings'])
need(errs(J('r-good.json')) == [], "correct model: report has no errors")
need(has(J('r-foot.json'), 'US survey foot / international foot', 'error'), "foot model: Scale flagged as the 2 ppm foot mix-up")
need(has(J('r-local.json'), 'No map conversion', 'error'), "local model: no map conversion reported")
cg = J('c-good.json')
need(errs(cg) == [] and has(cg, 'Point CP-3 does not fit', 'warn'), "correct model: planted CP-3 blunder isolated, no errors")
need(has(cg, 'Without CP-3, the model fits the control at RMS 0.01', 'ok'), "correct model: the rest fit at about 0.01 ft")
need(has(J('c-foot.json'), 'converted with the wrong foot', 'error'), "foot model: origin shift diagnosed as the wrong foot")
need(has(J('c-rot.json'), 'XAxisOrdinate has the wrong sign', 'error'), "rotation model: sign of XAxisOrdinate diagnosed")
fr = J('f-rot.json')['fit']
need(abs(fr['rotation_deg'] - 12.5) < 0.1 and abs(fr['scale'] - 3937 / 1200) < 1e-9, "fit recovers 12.5 deg with the scale held at the unit change")
need(errs(J('c-fixed.json')) == [], "fixed model passes check")
need(errs(J('c-geo.json')) == [], "georeference added to the local model passes check")
rows = list(csv.DictReader(open(os.path.join(W, 'points.csv'))))
p = [r for r in rows if r['tag'] == 'P-101']
need(len(rows) == 6 and p and abs(float(p[0]['e']) - 6512373.973) < 0.01, "points: 6 placements, P-101 at its surveyed easting")
ct = J('c-two.json')
need(errs(ct) == [] and has(ct, 'Point CP-3 does not fit', 'warn') and has(ct, 'Point CP-1 does not fit', 'warn'),
     "two planted blunders (CP-3, CP-1) both isolated, no errors")
need(has(J('c-swap.json'), 'Eastings and Northings are swapped', 'error'), "swap model: exchanged Eastings/Northings named")
cz = J('c-zone.json')
if has(cz, 'pyproj not installed'):
    print("SKIP zone model: wrong zone named (needs pyproj)")
else:
    need(has(cz, 'names the wrong zone', 'error') and has(cz, 'EPSG:2228', 'error'), "zone model: wrong zone named, EPSG:2228 found from the site latitude/longitude")
c3 = J('c-2x3.json')
need(has(c3, 'matches the unit change', 'ok') and has(c3, 'XAxisOrdinate has the wrong sign', 'error'),
     "IFC2x3 psets: MapUnit 'ftUS' read, Scale checked, sign of XAxisOrdinate diagnosed")
need(errs(J('c-fixed-2x3.json')) == [], "IFC2x3 fit --write updates ePSet_MapConversion; the fixed copy passes check")
print("SELFTEST", "PASSED" if ok else "FAILED", "->", W)
sys.exit(0 if ok else 1)
PY
