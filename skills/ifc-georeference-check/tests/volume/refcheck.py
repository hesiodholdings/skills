#!/usr/bin/env python3
"""Reference checks of the skill's math against IfcOpenShell and pyproj (test harness; neither is a skill dependency).

    python3 tests/volume/refcheck.py [--seed 1217] [--models 1000] [--fits 800] [--out DIR] [--jobs N]

1. Placements: every product placement matrix from the skill's STEP reader (georef.products) against the
   IfcOpenShell geometry kernel (ifcopenshell.geom.create_shape on the IfcLocalPlacement), on generated models of
   both schemas; and against ifcopenshell.util.placement.get_local_placement, which does not make RefDirection
   perpendicular to Axis (IFC IfcFirstProjAxis does), so the two differ only where an input RefDirection is oblique.
2. Coordinates: the skill's model-origin latitude/longitude and meridian convergence against the generator's truth
   (pyproj forward from a known latitude/longitude), the IfcSite DMS read-back, and every `points --geojson`
   coordinate against an independent pyproj inverse of IfcOpenShell kernel placements through the truth map conversion.
3. Write-back: `fit --write` copies of fault cases opened in IfcOpenShell; the map conversion (IFC4) or
   ePSet_MapConversion (IFC2x3) read there must equal the fitted values.
"""
import argparse, json, math, os, shutil, sys, tempfile
from multiprocessing import Pool

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, '..', '..', 'scripts'))
import gen      # noqa: E402
import georef   # noqa: E402
from run import run_cli  # noqa: E402
from stepio import StepFile  # noqa: E402

import ifcopenshell                    # noqa: E402
import ifcopenshell.geom              # noqa: E402
import ifcopenshell.util.placement    # noqa: E402
import ifcopenshell.util.element      # noqa: E402
import pyproj                          # noqa: E402

R_EARTH = 6371008.8


def nonorthogonal_chain(lp):
    """True if any placement in the chain has a RefDirection not perpendicular to its Axis."""
    while lp is not None:
        a = lp.RelativePlacement
        if a.is_a('IfcAxis2Placement3D') and a.Axis and a.RefDirection:
            z, x = a.Axis.DirectionRatios, a.RefDirection.DirectionRatios
            d = sum(p * q for p, q in zip(z, x)) / (math.sqrt(sum(p * p for p in z)) * math.sqrt(sum(q * q for q in x)))
            if abs(d) > 1e-9:
                return True
        lp = lp.PlacementRelTo
    return False


def placement_and_coords(job):
    seed, i = job
    case = gen.make_case(seed, i, 'clean')
    meta = case['meta']
    d = tempfile.mkdtemp(prefix='gr-')
    mp = os.path.join(d, case['fname'])
    open(mp, 'w').write(case['ifc'])
    out = dict(i=i, schema=meta['schema'])
    # 1. placements
    f = StepFile(mp)
    mine = {eid: M for (eid, typ, guid, name, tag, M) in georef.products(f)}
    m = ifcopenshell.open(mp)
    st = ifcopenshell.geom.settings()
    st.set('convert-back-units', True)
    worst_loc, worst_axis, n = 0.0, 0.0, 0
    util_same, util_diff, util_diff_nonorth = 0, 0, 0
    K = {}
    for eid, M in mine.items():
        lp = m.by_id(eid).ObjectPlacement
        k = ifcopenshell.geom.create_shape(st, lp)
        Kx = [[k.matrix[c * 4 + r] for c in range(4)] for r in range(4)]     # column-major -> rows
        K[eid] = Kx
        for r in range(3):
            worst_loc = max(worst_loc, abs(Kx[r][3] - M[r][3]) / max(1.0, abs(Kx[r][3])))
            for c in range(3):
                worst_axis = max(worst_axis, abs(Kx[r][c] - M[r][c]))
        n += 1
        U = ifcopenshell.util.placement.get_local_placement(lp)
        if max(abs(U[r][c] - M[r][c]) / (max(1.0, abs(U[r][c])) if c == 3 else 1.0) for r in range(3) for c in range(4)) < 1e-9:
            util_same += 1
        else:
            util_diff += 1
            util_diff_nonorth += nonorthogonal_chain(lp)
    out.update(util_same=util_same, util_diff=util_diff, util_diff_nonorth=util_diff_nonorth)
    out.update(products=n, ifc_products=len(m.by_type('IfcProduct')), worst_loc_rel=worst_loc, worst_axis=worst_axis)
    # 2. coordinates
    g = georef.read_georef(f)
    fnd = georef.assess(g)
    georef.pyproj_checks(g, fnd)
    t = meta['truth']
    out['origin_err_m'] = georef.haversine(g['origin_lat'], g['origin_lon'], t['lat'], t['lon'])
    out['conv_err_deg'] = abs(g['convergence_deg'] - t['conv'])
    if meta['site_ll']:
        out['site_dms_err_deg'] = max(abs(g['site_lat'] - t['lat']), abs(g['site_lon'] - t['lon']))
    gj = os.path.join(d, 'p.geojson')
    run_cli(['points', mp, '--geojson', gj])
    feats = {ft['properties']['globalid']: ft['geometry']['coordinates'] for ft in json.load(open(gj))['features']}
    crs = pyproj.CRS.from_epsg(meta['true_epsg'])
    inv = pyproj.Transformer.from_crs(crs, 4326, always_xy=True)
    mc = (t['e'], t['n'], t['h'], t['rot'], t['s'])
    worst_pt, npts = 0.0, 0
    for prod in m.by_type('IfcProduct'):
        if prod.GlobalId not in feats or prod.id() not in K:
            continue
        P = K[prod.id()]
        e, nn, _ = gen.to_map(mc, P[0][3], P[1][3], P[2][3])
        lon, lat = inv.transform(e, nn)
        lon2, lat2 = feats[prod.GlobalId]
        worst_pt = max(worst_pt, georef.haversine(lat, lon, lat2, lon2))
        npts += 1
    out.update(geojson_points=npts, geojson_worst_m=worst_pt)
    shutil.rmtree(d, ignore_errors=True)
    return out


def writeback(job):
    seed, kind, i = job
    case = gen.make_case(seed, i, kind)
    meta = case['meta']
    d = tempfile.mkdtemp(prefix='gw-')
    mp, cp = os.path.join(d, case['fname']), os.path.join(d, 'c.csv')
    open(mp, 'w').write(case['ifc'])
    open(cp, 'w').write(case['control'])
    argv = ['fit', mp, '--control', cp, '--write', os.path.join(d, 'fx.ifc'), '--json', os.path.join(d, 'f.json')]
    if kind == 'missing_mc':
        argv += ['--crs', 'EPSG:%d' % meta['true_epsg'], '--map-unit', meta['map_unit']]
    if kind == 'wrong_zone':
        argv += ['--crs', 'EPSG:%d' % meta['true_epsg']]
    run_cli(argv)
    out = dict(kind=kind, i=i, schema=meta['schema'])
    try:
        fit = json.load(open(os.path.join(d, 'f.json')))['fit']
        m = ifcopenshell.open(os.path.join(d, 'fx.ifc'))
        if meta['schema'] == 'IFC2X3':
            ps = ifcopenshell.util.element.get_psets(m.by_type('IfcSite')[0])
            mc = ps['ePSet_MapConversion']
            crs_name = ps['ePSet_ProjectedCRS']['Name']
            got = (mc['Eastings'], mc['Northings'], mc['XAxisAbscissa'], mc['XAxisOrdinate'], mc['Scale'])
        else:
            mc = m.by_type('IfcMapConversion')[0]
            crs_name = mc.TargetCRS.Name
            got = (mc.Eastings, mc.Northings, mc.XAxisAbscissa, mc.XAxisOrdinate, mc.Scale)
        want = (fit['eastings'], fit['northings'], fit['xa'], fit['xo'], fit['scale'])
        out['max_diff'] = max(abs(a - b) for a, b in zip(got, want))
        out['crs_ok'] = crs_name == 'EPSG:%d' % meta['true_epsg']
        out['ok'] = out['max_diff'] == 0.0 and out['crs_ok']
    except Exception as e:
        out['ok'] = False
        out['error'] = '%s: %s' % (type(e).__name__, e)
    shutil.rmtree(d, ignore_errors=True)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--seed', default='1217')
    ap.add_argument('--models', type=int, default=1000)
    ap.add_argument('--fits', type=int, default=800)
    ap.add_argument('--out', default=os.path.join(tempfile.gettempdir(), 'georef-volume'))
    ap.add_argument('--jobs', type=int, default=max(1, (os.cpu_count() or 2) - 2))
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    # distinct case indices from the volume run (offset), so these are further models
    with Pool(args.jobs) as pool:
        P = pool.map(placement_and_coords, [(args.seed + '-ref', i) for i in range(args.models)], chunksize=4)
        kinds = ['foot', 'ground', 'rot_sign', 'rot90', 'swap', 'wrong_zone', 'missing_mc', 'blunder']
        W = pool.map(writeback, [(args.seed + '-wb', kinds[i % len(kinds)], i) for i in range(args.fits)], chunksize=4)
    S = dict(
        models=len(P), by_schema={s: sum(1 for p in P if p['schema'] == s) for s in ('IFC4', 'IFC2X3')},
        placements_compared=sum(p['products'] for p in P),
        products_in_ifcopenshell=sum(p['ifc_products'] for p in P),
        placement_worst_location_rel=max(p['worst_loc_rel'] for p in P),
        placement_worst_axis=max(p['worst_axis'] for p in P),
        util_placement_same=sum(p['util_same'] for p in P), util_placement_differs=sum(p['util_diff'] for p in P),
        util_placement_differs_nonorthogonal_refdirection=sum(p['util_diff_nonorth'] for p in P),
        origin_latlon_worst_m=max(p['origin_err_m'] for p in P),
        convergence_worst_deg=max(p['conv_err_deg'] for p in P),
        site_dms_checked=sum(1 for p in P if 'site_dms_err_deg' in p),
        site_dms_worst_deg=max(p.get('site_dms_err_deg', 0) for p in P),
        geojson_points_compared=sum(p['geojson_points'] for p in P),
        geojson_worst_m=max(p['geojson_worst_m'] for p in P),
        writeback_files=len(W), writeback_ok=sum(w['ok'] for w in W),
        writeback_by_schema={s: [sum(1 for w in W if w['schema'] == s), sum(w['ok'] for w in W if w['schema'] == s)]
                             for s in ('IFC4', 'IFC2X3')},
        writeback_failures=[w for w in W if not w['ok']][:10],
    )
    json.dump(S, open(os.path.join(args.out, 'refcheck.json'), 'w'), indent=1)
    print(json.dumps(S, indent=1))


if __name__ == '__main__':
    main()
