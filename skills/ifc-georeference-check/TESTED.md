# Tested

**Self-test:** `sample/selftest.sh` runs every command on the invented Example Creek pump station (seven IFC
versions and two control files with planted blunders) and checks 16 results, plus a 17th (wrong zone named) when
pyproj is installed. It passes on Python 3.8 (python:3.8-slim, standard library only) and on Python 3.12 with and without pyproj.

| Planted | Found |
|---|---|
| False origin and Scale converted with the international foot (CRS in US survey feet) | Scale flagged as the 2 ppm foot ratio; the 13.7 ft shift diagnosed as the wrong foot on the false origin |
| XAxisOrdinate with the wrong sign (rotation -12.5 deg instead of +12.5 deg) | Diagnosed as a sign error; TrueNorth disagreement flagged |
| No georeference | Reported; `fit --crs --map-unit --write` adds one that passes `check` |
| CP-3 northing off by 2.00 ft | Isolated by leave-one-out; the other five fit at 0.01 ft |
| Correct model | No errors; `fit` recovers the origin within 0.003 ft and keeps the stored rotation |

**Placements:** element placement origins match IfcOpenShell 0.9 (`get_local_placement`) to floating-point precision
on three models: a 500-element IFC4 plant package, a 186-element IFC4 treatment model and the sample (692 elements).
On 1,000 generated models (113,478 placements, nested up to five deep, tilted axes, 2D placements) every matrix
matches the IfcOpenShell geometry kernel (`ifcopenshell.geom.create_shape` on the IfcLocalPlacement) to 1.7e-12
relative. `ifcopenshell.util.placement.get_local_placement` differs on 13,100 of them, every one under a RefDirection
that is not perpendicular to its Axis: that helper uses the RefDirection as given, where IFC (IfcFirstProjAxis) and
the kernel project it onto the plane normal to Axis, as this skill does.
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

## Volume test (generated models)

`tests/volume/run.py` (seed 1217) generates 12,000 IFC models: 8,303 IFC4 and 3,697 IFC2x3 with
ePSet_MapConversion; 55 EPSG codes (state plane in US survey feet, international feet and metres, UTM, ETRS89,
GDA, British and Swiss grids); project units m, mm, ft and US survey ft; rotations from -180 to 180 degrees;
TrueNorth set from the meridian convergence; 5 to 500 products in nested placements (1,287,098 in all); 3 to 20
control points each (138,644) with survey noise. 2,000 are clean; 10,000 carry one planted fault, 1,000 of each kind.
Each is run through `check`; where `fit` applies, `fit --write` and `check` on the written copy. Needs pyproj.

| Planted (1,000 each) | Named correctly | `fit --write` re-checks clean |
|---|---|---|
| US survey foot vs international foot (origin, Scale, or both) | 1,000 | 1,000 of 1,000 |
| Grid-to-ground factor in Scale (30 to 1,000 ppm) | 1,000 | 529 of 529 (the 471 ground-coordinate models are left as they are) |
| XAxisOrdinate sign flipped | 1,000 | 1,000 of 1,000 |
| Rotation off by 90 or 180 degrees | 999 | 1,000 of 1,000 |
| Eastings and Northings swapped | 1,000 | 1,000 of 1,000 |
| Wrong zone (adjacent zone's EPSG code) | 857: every model that has an IfcSite latitude/longitude. Of the 143 without one, 58 are flagged outside the area of use and 85 are not detectable from the file | 1,000 of 1,000 (with `--crs`) |
| No map conversion | 1,000 | 1,000 of 1,000 (with `--crs --map-unit`) |
| Blunders in the control (1 to 3 per file, 1,627 in all) | 992 files; 1,619 blunders flagged, no good point flagged. The 8 missed were 0.20 to 0.26 map units (2 to 2.6 times the tolerance) | 998 of 1,000 |
| No vertical datum | 1,000 | n/a |
| TrueNorth out of step with the rotation | 1,000 | n/a |

Clean models: 0 of 2,000 have an error or a warning. No fault was named as a different kind. "Re-checks clean" means
no errors, and the residual RMS of the true control points is within 1.5 times the planted noise (+0.002).
`tests/volume/refcheck.py` adds the IfcOpenShell placement comparison above, pyproj on 1,000 models (origin
latitude/longitude within 1.3 mm of the truth, convergence within 1e-8 degrees, 113,478 GeoJSON points within
0.75 mm) and 800 written files re-read in IfcOpenShell with the fitted values exact. Before the fixes in this
version, the same 12,000 cases scored 7,320 named and 4,883 of 7,529 fixes clean.
