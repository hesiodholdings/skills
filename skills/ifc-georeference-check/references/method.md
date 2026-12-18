# Method: why models land in the wrong place

The map conversion in IFC4 and IFC4.3 (`IfcMapConversion`) takes a point (x, y, z) in the model's engineering
coordinates, in project length units, to the target CRS:

```
E = Eastings  + S (a x - b y)
N = Northings + S (b x + a y)
H = OrthogonalHeight + S z
```

`a, b` is the model's +X axis expressed in the map (XAxisAbscissa, XAxisOrdinate, normalised), so the rotation is
atan2(b, a), counter-clockwise from grid east. `S` (Scale) converts project units to map units. IFC2x3 carries the
same values in the property sets `ePSet_MapConversion` and `ePSet_ProjectedCRS` (buildingSMART User Guide for
Geo-referencing in IFC).

## What each finding means

| Finding | Looks like | Usual cause | Usual fix |
|---|---|---|---|
| No map conversion | Model at 0,0 in GIS; only site lat/long set | Exported without shared coordinates or a survey point | Set the survey point / shared coordinates in the authoring tool, or `fit --write` from control |
| No EPSG code | CRS name like "State Plane" | Hand-typed CRS name | Name the CRS `EPSG:nnnn` |
| Scale off by 2 ppm | Scale 3.280839895 where 3.280833333 is expected (or the reverse) | US survey foot and international foot mixed up | Use the foot the CRS is defined in; check Eastings/Northings too |
| Constant shift of about E,N x 2 ppm | Every residual the same, 2 ppm of the coordinates (13 ft at 6.5 million ft) | The false origin was converted with the wrong foot | Re-enter Eastings/Northings in the CRS's own unit |
| Scale off by tens to hundreds of ppm | Scale = unit change x 0.99987 | A grid-to-ground (combined) factor folded into Scale | Decide grid or ground. IFC4 Scale is units only; IFC4.3 has IfcMapConversionScaled; or keep the model on grid and document the factor |
| Scale omitted, units differ | Model 3.28 or 1000 times too big or small around the origin | Metres model, feet CRS (or mm), no Scale written | Write Scale = project unit / map unit |
| Fitted rotation is minus the stored one | Residuals grow with distance from the origin | Rotation entered clockwise; XAxisOrdinate sign flipped | Negate XAxisOrdinate (or re-enter the angle in the tool's convention) |
| Rotation off by 90 or 180 degrees | Model turned square to the grid | Abscissa and ordinate swapped, or axes swapped | Swap them |
| TrueNorth disagrees with the rotation | TrueNorth and grid north differ by more than the convergence | TrueNorth left from an earlier setup, or set to grid north with a different sign | Set TrueNorth = grid rotation + meridian convergence, or leave it out |
| Origin outside the CRS area of use | Lat/long in another state or the ocean | Wrong zone, swapped Eastings/Northings, or wrong unit | Fix the zone or the order |
| Eastings and Northings swapped | Every residual the same, equal to (N - E, E - N); or the site lat/long lands on the exchanged pair | Fields entered in the wrong order | Exchange them (`fit --write` does) |
| Site lat/long far from the map origin | Hundreds of metres or more apart | Two georeferences out of step, or the wrong zone | If `check` names an EPSG code in which the site lands on the stored Eastings/Northings, the CRS names the wrong zone: set that code. Otherwise make the site lat/long agree with the map conversion |
| One point does not fit the others | One large residual, the rest within tolerance | A typo in the field book or the control file, a wrong tag, or a model error at that spot | Check that point; never edit it to make the fit pass |
| No vertical datum | Heights on an unstated datum | Not entered | State it (for example NAVD88, or project datum with the benchmark) |

## Tolerances

`--tol` is horizontal, in map units. Survey-grade control and as-built checks are commonly 0.05 to 0.10 ft
(15 to 30 mm). Mapping-grade drone captures are often tested against the ASPRS Positional Accuracy Standards for
Digital Geospatial Data; use the class the capture was flown to. The rotation and scale diagnoses only report a
difference that moves a point at the edge of the control by more than the tolerance, so a small site with noisy
control does not produce false rotation or scale errors.

## Limits

- Placements: local placements are resolved through the full chain; grid and linear placements (IFC4.3 alignments)
  are not, and those elements are skipped by `points` and by `tag` control.
- The fit is 2D (rotation, translation, optional scale) plus a mean height offset. It does not model a tilted
  model or a non-uniform scale.
- Without pyproj there is no latitude/longitude, area-of-use, site or convergence check.
