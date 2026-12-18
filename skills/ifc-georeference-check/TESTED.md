# Tested

**Self-test:** `sample/selftest.sh` runs every command on the invented Example Creek pump station (four IFC4
versions and a six-point control file with one planted 2.00 ft blunder) and checks 11 results. It passes on
Python 3.8 (python:3.8-slim, standard library only) and Python 3.12.

| Planted | Found |
|---|---|
| False origin and Scale converted with the international foot (CRS in US survey feet) | Scale flagged as the 2 ppm foot ratio; the 13.7 ft shift diagnosed as the wrong foot on the false origin |
| XAxisOrdinate with the wrong sign (rotation -12.5 deg instead of +12.5 deg) | Diagnosed as a sign error; TrueNorth disagreement flagged |
| No georeference | Reported; `fit --crs --map-unit --write` adds one that passes `check` |
| CP-3 northing off by 2.00 ft | Isolated by leave-one-out; the other five fit at 0.01 ft |
| Correct model | No errors; `fit` recovers the origin within 0.003 ft and keeps the stored rotation |

**Placements:** element placement origins match IfcOpenShell 0.9 (`get_local_placement`) to floating-point precision
on three models: a 500-element IFC4 plant package, a 186-element IFC4 treatment model and the sample (692 elements).
An IFC2x3 file with `ePSet_MapConversion` / `ePSet_ProjectedCRS` reads correctly. A 15,000-entity model reports in
under 0.1 s.

**With pyproj (3.8.0):** the sample origin lands at 36.80133 N, 119.16848 W, 0 m from the IfcSite latitude/longitude,
and TrueNorth matches the grid rotation plus the meridian convergence (-0.1005 deg). With Eastings and Northings
swapped, all three checks fail as they should (outside the area of use of EPSG:2228, 1,855 km from the site, 10 deg
off true north).

**Agent runs:** a fresh `claude -p` session (Sonnet) with only this skill installed, in a folder holding a renamed
sample model and the control file, asked in plain words. The sample folder was removed from the skill copy, so the
planted answers were not visible.

| Ask | Result | Time, cost |
|---|---|---|
| "Our pump station model doesn't line up with the survey in Civil 3D. What's wrong and how do we fix it?" (foot model) | Named the international-foot false origin, the 13.7 ft offset, the Scale fix and the CP-3 blunder; did not edit the control | 18 s, $0.15 |
| "The lift station IFC is turned wrong over the drone survey. Find the problem and give me a corrected IFC." (rotation model) | Named the sign error, wrote a corrected copy (schema-valid in IfcOpenShell, original untouched), fit 0.006 ft without CP-3, flagged CP-3 for the surveyor | 15 s, $0.15 |

Not tested: IFC4.3 alignment-based (linear) placements, which the script skips and says so.
