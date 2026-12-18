#!/usr/bin/env python3
"""IFC georeference check. Standard library only; pyproj is optional (latitude/longitude and GeoJSON).

  georef.py report MODEL.ifc [--json OUT.json]
  georef.py check  MODEL.ifc --control CONTROL.csv [--tol 0.10] [--json OUT.json]
  georef.py fit    MODEL.ifc --control CONTROL.csv [--tol 0.10] [--write FIXED.ifc] [--crs EPSG:NNNN] [--json OUT.json]
  georef.py points MODEL.ifc [--csv OUT.csv] [--geojson OUT.geojson] [--classes IfcPump,IfcValve]

The map conversion follows IFC4 / IFC4.3 (IfcMapConversion):
  E = Eastings  + S * (a*x - b*y)        a, b = XAxisAbscissa, XAxisOrdinate normalised
  N = Northings + S * (b*x + a*y)
  H = OrthogonalHeight + S * z
where (x, y, z) are coordinates in the model's engineering system, in project length units, and E, N, H are in the
map units of the target CRS. Control CSV columns: id, then either x,y,z (model coordinates) or tag (an element Tag,
Name or GlobalId whose placement origin is the point), then e,n and optional elev (map units).
"""
import argparse, csv, json, math, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stepio import StepFile, fmt  # noqa: E402

US_FT = 1200.0 / 3937.0          # US survey foot, metres
INT_FT = 0.3048                  # international foot, metres
FOOT_RATIO = US_FT / INT_FT      # 1.000002000004
SPATIAL = {'IFCSITE', 'IFCBUILDING', 'IFCBUILDINGSTOREY', 'IFCSPACE', 'IFCFACILITY', 'IFCFACILITYPART', 'IFCBRIDGE',
           'IFCROAD', 'IFCRAILWAY', 'IFCMARINEFACILITY', 'IFCEXTERNALSPATIALELEMENT', 'IFCSPATIALZONE'}
SI_PREFIX = {'EXA': 1e18, 'PETA': 1e15, 'TERA': 1e12, 'GIGA': 1e9, 'MEGA': 1e6, 'KILO': 1e3, 'HECTO': 1e2,
             'DECA': 1e1, 'DECI': 1e-1, 'CENTI': 1e-2, 'MILLI': 1e-3, 'MICRO': 1e-6, 'NANO': 1e-9}


# ---------------------------------------------------------------- reading
def unit_metres(f, uid):
    """Length unit entity -> (metres per unit, label)."""
    if uid is None:
        return None, None
    t, a = f.type(uid), f.args(uid)
    if t == 'IFCSIUNIT':
        pre = a[2][1] if a[2] else None
        name = a[3][1] if a[3] else ''
        if name != 'METRE':
            return None, name
        return SI_PREFIX.get(pre, 1.0), ((pre or '') + 'METRE').lower()
    if t in ('IFCCONVERSIONBASEDUNIT', 'IFCCONVERSIONBASEDUNITWITHOFFSET'):
        name = a[2] or ''
        mwu = f.deref(a[3])
        if mwu is None:
            return None, name
        val = f.args(mwu)[0]
        if isinstance(val, tuple) and val[0] == 'typed':
            val = val[2][0]
        base, _ = unit_metres(f, f.deref(f.args(mwu)[1]))
        if base is None or not isinstance(val, (int, float)):
            return None, name
        return float(val) * base, name
    return None, t


def project_length_unit(f):
    for pid in f.ids('IFCPROJECT'):
        ua = f.deref(f.args(pid)[8])
        if ua is None:
            continue
        for u in f.args(ua)[0]:
            uid = f.deref(u)
            if uid is None:
                continue
            a = f.args(uid)
            ut = a[1] if f.type(uid) == 'IFCSIUNIT' else (a[1] if len(a) > 1 else None)
            if isinstance(ut, tuple) and ut[0] == 'enum' and ut[1] == 'LENGTHUNIT':
                return unit_metres(f, uid)
    return None, None


def epsg_of(*texts):
    for t in texts:
        if not t:
            continue
        m = re.search(r'EPSG\s*[:\s]\s*(\d{4,6})', str(t), re.I)
        if m:
            return int(m.group(1))
    return None


def unit_from_crs_name(name):
    """Map unit from a CRS name or a unit label ('EPSG:2228 ... (ftUS)', 'US survey foot', 'FOOT', 'ft', 'METRE')."""
    s = (name or '').lower()
    t = re.sub(r'[^a-z]', '', s)
    if 'ftus' in t or 'ussurvey' in t or 'usfoot' in t or 'usfeet' in t or 'surveyfoot' in t or 'surveyfeet' in t:
        return US_FT, 'US survey foot (from CRS name)'
    if '(ft)' in s or 'international foot' in s or re.search(r'(^|[^a-z])(ft|foot|feet|ftintl)([^a-z]|$)', s):
        return INT_FT, 'international foot (from CRS name)'
    if 'metre' in s or 'meter' in s or '(m)' in s or 'utm' in s or s.strip() == 'm':
        return 1.0, 'metre (from CRS name)'
    return None, None


def mat_identity():
    return [[1.0, 0, 0, 0], [0, 1.0, 0, 0], [0, 0, 1.0, 0], [0, 0, 0, 1.0]]


def mat_mul(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(4)) for j in range(4)] for i in range(4)]


def _norm(v):
    L = math.sqrt(sum(c * c for c in v)) or 1.0
    return [c / L for c in v]


def _cross(a, b):
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]


def axis2placement(f, pid):
    if pid is None:
        return mat_identity()
    t, a = f.type(pid), f.args(pid)
    loc = f.args(f.deref(a[0]))[0] if a[0] else [0.0, 0.0, 0.0]
    loc = [float(c) for c in loc] + [0.0] * (3 - len(loc))
    if t == 'IFCAXIS2PLACEMENT2D':
        rd = _norm((f.args(f.deref(a[1]))[0] + [0.0])[:3]) if a[1] else [1.0, 0, 0]
        z = [0, 0, 1.0]
    else:
        z = _norm([float(c) for c in f.args(f.deref(a[1]))[0]]) if len(a) > 1 and a[1] else [0, 0, 1.0]
        rd = _norm([float(c) for c in f.args(f.deref(a[2]))[0]]) if len(a) > 2 and a[2] else [1.0, 0, 0]
    # x = refdirection projected orthogonal to z
    d = sum(rd[i] * z[i] for i in range(3))
    x = _norm([rd[i] - d * z[i] for i in range(3)])
    y = _cross(z, x)
    return [[x[0], y[0], z[0], loc[0]], [x[1], y[1], z[1], loc[1]], [x[2], y[2], z[2], loc[2]], [0, 0, 0, 1.0]]


def placement_matrix(f, lpid, memo):
    if lpid is None:
        return mat_identity()
    if lpid in memo:
        return memo[lpid]
    if f.type(lpid) != 'IFCLOCALPLACEMENT':
        memo[lpid] = mat_identity()      # grid / linear placements: not resolved here
        return memo[lpid]
    a = f.args(lpid)
    parent = placement_matrix(f, f.deref(a[0]), memo)
    memo[lpid] = mat_mul(parent, axis2placement(f, f.deref(a[1])))
    return memo[lpid]


def model_context(f):
    for cid in f.ids('IFCGEOMETRICREPRESENTATIONCONTEXT'):
        a = f.args(cid)
        if (a[1] or '').lower() == 'model' or len(f.ids('IFCGEOMETRICREPRESENTATIONCONTEXT')) == 1:
            return cid
    ids = f.ids('IFCGEOMETRICREPRESENTATIONCONTEXT')
    return ids[0] if ids else None


def products(f):
    """Every entity that looks like an IfcProduct with a local placement: (id, class, guid, name, tag, matrix)."""
    memo, out = {}, []
    for eid, (typ, _) in f.ents.items():
        if typ.endswith('TYPE') or typ.startswith('IFCREL'):
            continue
        body = f.ents[eid][1]
        if not body.startswith("('") or body[24:26] != "',":
            continue
        try:
            a = f.args(eid)
        except Exception:
            continue
        if len(a) < 7 or not isinstance(a[0], str) or len(a[0]) != 22:
            continue
        lp = f.deref(a[5])
        if lp is None or f.type(lp) not in ('IFCLOCALPLACEMENT',):
            continue
        tag = a[7] if len(a) > 7 and isinstance(a[7], str) and typ not in SPATIAL else None
        out.append((eid, typ, a[0], a[2], tag, placement_matrix(f, lp, memo)))
    return out


def psets_named(f, names, ids=None):
    """IFC2x3 georeference psets (ePSet_MapConversion / ePSet_ProjectedCRS): name -> {prop: value}. With ids={},
    also fills ids[name] = (pset id, {prop: IfcPropertySingleValue id}) for write-back."""
    out = {}
    want = {n.lower() for n in names}
    for pid in f.ids('IFCPROPERTYSET'):
        a = f.args(pid)
        if (a[2] or '').lower() not in want:
            continue
        name = next(n for n in names if n.lower() == a[2].lower())
        if name in out:
            continue
        props, pids = {}, {}
        for r in a[4]:
            sid = f.deref(r)
            if sid is None or f.type(sid) != 'IFCPROPERTYSINGLEVALUE':
                continue
            pa = f.args(sid)
            v = pa[2]
            if isinstance(v, tuple) and v[0] == 'typed':
                v = v[2][0] if v[2] else None
            props[pa[0]] = v
            pids[pa[0]] = sid
        out[name] = props
        if ids is not None:
            ids[name] = (pid, pids)
    return out


def dms(v):
    if not v:
        return None
    v = list(v) + [0, 0, 0, 0]
    sgn = -1 if any(c < 0 for c in v[:4] if isinstance(c, (int, float))) else 1
    d, m, s, ms = (abs(c) for c in v[:4])
    return sgn * (d + m / 60.0 + (s + ms / 1e6) / 3600.0)


def read_georef(f):
    g = {'schema': f.schema, 'source': None, 'issues': []}
    g['project_unit_m'], g['project_unit'] = project_length_unit(f)
    cid = model_context(f)
    g['context_id'] = cid
    g['wcs'] = axis2placement(f, f.deref(f.args(cid)[4])) if cid else mat_identity()
    tn = f.args(cid)[5] if cid and len(f.args(cid)) > 5 else None
    g['true_north'] = [float(c) for c in f.args(f.deref(tn))[0]][:2] if f.deref(tn) else None
    mcs = f.ids('IFCMAPCONVERSION', 'IFCMAPCONVERSIONSCALED')
    if mcs:
        mid = mcs[0]
        a = f.args(mid)
        g.update(source='IfcMapConversion', map_conversion_id=mid, eastings=float(a[2]), northings=float(a[3]),
                 height=float(a[4]), xa=float(a[5]) if a[5] is not None else 1.0,
                 xo=float(a[6]) if a[6] is not None else 0.0, scale=float(a[7]) if a[7] is not None else None)
        if len(mcs) > 1:
            g['issues'].append(('warn', 'more than one IfcMapConversion; the first (#%d) is used' % mid))
        if f.type(mid) == 'IFCMAPCONVERSIONSCALED':
            g['factors'] = [float(c) for c in a[8:11]]
        crs = f.deref(a[1])
        if crs:
            ca = f.args(crs)
            g['crs_id'] = crs
            g['crs_name'] = ca[0]
            g['crs_desc'] = ca[1]
            g['geodetic_datum'] = ca[2]
            g['vertical_datum'] = ca[3] if len(ca) > 3 else None
            g['map_projection'] = ca[4] if len(ca) > 4 else None
            g['map_zone'] = ca[5] if len(ca) > 5 else None
            mu = f.deref(ca[6]) if len(ca) > 6 else None
            g['map_unit_m'], g['map_unit'] = unit_metres(f, mu)
            g['map_unit_stated'] = mu is not None
    else:
        pset_ids = {}
        ps = psets_named(f, ['ePSet_MapConversion', 'ePSet_ProjectedCRS'], pset_ids)
        mc = ps.get('ePSet_MapConversion')
        if mc:
            g['pset_ids'] = pset_ids
            g.update(source='ePSet_MapConversion (IFC2x3)', eastings=float(mc.get('Eastings') or 0),
                     northings=float(mc.get('Northings') or 0), height=float(mc.get('OrthogonalHeight') or 0),
                     xa=float(mc.get('XAxisAbscissa') if mc.get('XAxisAbscissa') is not None else 1.0),
                     xo=float(mc.get('XAxisOrdinate') or 0.0),
                     scale=float(mc['Scale']) if mc.get('Scale') is not None else None)
            pc = ps.get('ePSet_ProjectedCRS', {})
            g['crs_name'] = pc.get('Name')
            g['crs_desc'] = pc.get('Description')
            g['geodetic_datum'] = pc.get('GeodeticDatum')
            g['vertical_datum'] = pc.get('VerticalDatum')
            g['map_zone'] = pc.get('MapZone')
            g['map_unit_m'], g['map_unit'] = (None, pc.get('MapUnit'))
            g['map_unit_stated'] = bool(pc.get('MapUnit'))
            if pc.get('MapUnit'):
                m, _ = unit_from_crs_name(pc.get('MapUnit'))
                g['map_unit_m'] = m
    sites = f.ids('IFCSITE')
    if sites:
        a = f.args(sites[0])
        g['site_lat'] = dms(a[9]) if len(a) > 9 else None
        g['site_lon'] = dms(a[10]) if len(a) > 10 else None
        g['site_elev'] = a[11] if len(a) > 11 else None
    g['epsg'] = epsg_of(g.get('crs_name'), g.get('crs_desc'), g.get('geodetic_datum'))
    return g


# ---------------------------------------------------------------- transform
def to_map(g, x, y, z):
    s = g['scale'] if g.get('scale') is not None else 1.0
    L = math.hypot(g['xa'], g['xo']) or 1.0
    a, b = g['xa'] / L, g['xo'] / L
    fx, fy, fz = g.get('factors') or (1.0, 1.0, 1.0)
    x, y, z = x * fx, y * fy, z * fz
    return (g['eastings'] + s * (a * x - b * y), g['northings'] + s * (b * x + a * y), g['height'] + s * z)


def world(g, M):
    """Model-world coordinates of a product placement origin (applies the context's world coordinate system)."""
    W = mat_mul(g['wcs'], M)
    return W[0][3], W[1][3], W[2][3]


def rotation_deg(g):
    return math.degrees(math.atan2(g['xo'], g['xa']))


# ---------------------------------------------------------------- checks
def assess(g):
    """Findings about the georeference itself: list of (level, text)."""
    out = list(g['issues'])
    if not g.get('source'):
        if g.get('site_lat') is not None:
            out.append(('error', 'No map conversion. Only IfcSite RefLatitude/RefLongitude is set, which places the site '
                                 'but cannot carry a projected CRS, rotation or scale. GIS and civil tools will not land '
                                 'the model on the grid.'))
        else:
            out.append(('error', 'No georeference at all: no IfcMapConversion, no ePSet_MapConversion, no site '
                                 'latitude/longitude. The model is in local coordinates only.'))
        return out
    if g['schema'].startswith('IFC2X3') and g['source'].startswith('ePSet'):
        out.append(('info', 'IFC2x3 georeference through ePSet_MapConversion (the buildingSMART user guide for '
                            'georeferencing). Many tools ignore these psets; IFC4 IfcMapConversion is the durable form.'))
    if not g.get('crs_name'):
        out.append(('error', 'The map conversion has no target CRS name. A receiver cannot tell which grid E/N are on.'))
    elif not g.get('epsg'):
        out.append(('warn', 'CRS name "%s" carries no EPSG code. Use "EPSG:nnnn" as the Name so software can resolve '
                            'it without guessing.' % g['crs_name']))
    if g.get('vertical_datum') in (None, ''):
        out.append(('warn', 'No vertical datum on the CRS. Heights are on an unstated datum (for example NAVD88 vs '
                            'project datum); say which.'))
    L = math.hypot(g['xa'], g['xo'])
    if abs(L - 1.0) > 1e-6:
        out.append(('info', 'XAxisAbscissa/XAxisOrdinate are not a unit vector (length %.9f). IFC normalises them, '
                            'but some importers do not; write the unit vector.' % L))
    # units and scale
    pu, mu = g.get('project_unit_m'), g.get('map_unit_m')
    if mu is None:
        mu2, lab = unit_from_crs_name(g.get('crs_name'))
        if mu2:
            mu = mu2
            g['map_unit'] = lab
            out.append(('warn', 'The CRS has no MapUnit; taken from the CRS name as %s. State MapUnit explicitly: '
                                'IFC4 otherwise assumes the project unit, and many tools do.' % lab))
            g['map_unit_m'] = mu
        elif not g.get('map_unit_stated'):
            mu = pu
            out.append(('warn', 'The CRS has no MapUnit; by the IFC4 rule the project length unit is assumed.'))
            g['map_unit_m'] = mu
    if pu and mu:
        expected = pu / mu
        s = g['scale'] if g.get('scale') is not None else 1.0
        g['expected_scale'] = expected
        r = s / expected
        g['scale_ratio'] = r
        def dist_at_origin(ratio):
            return math.hypot(g['eastings'], g['northings']) * abs(ratio - 1)
        if abs(r - 1) < 2e-9:
            out.append(('ok', 'Scale %.12g matches the unit change (%s to %s).' % (s, g.get('project_unit'), g.get('map_unit'))))
        elif abs(r - 1 / FOOT_RATIO) < 2e-9 or abs(r - FOOT_RATIO) < 2e-9:
            out.append(('error', 'Scale %.12g is off by exactly the US survey foot / international foot ratio '
                                 '(2 ppm). One side of the conversion used the wrong foot. Within a site that is small, '
                                 'but the same mix-up in Eastings/Northings moves the model about %.2f map units at '
                                 'these coordinates. Check the false origin too.' % (s, dist_at_origin(FOOT_RATIO))))
        elif s == 1.0 and g.get('scale') is None and abs(r - 1) > 1e-3:
            out.append(('error', 'Scale is omitted (1.0) but the project unit (%s) and map unit (%s) differ by a factor '
                                 'of %.9g. Every distance from the origin is off by that factor.' % (
                                     g.get('project_unit'), g.get('map_unit'), expected)))
        elif 1e-7 < abs(r - 1) < 2e-3:
            ppm = (r - 1) * 1e6
            out.append(('warn', 'Scale %.12g is the unit change times %.9f (%+.1f ppm). That is the size of a '
                                'grid-to-ground (combined) scale factor. IFC4 defines Scale as the unit change only, so '
                                'receivers will read the model as being on the grid. Document the factor, or use '
                                'IfcMapConversionScaled (IFC4.3) / keep the model on grid.' % (s, r, ppm)))
        else:
            out.append(('error', 'Scale %.12g does not match the unit change %.12g (%s to %s); ratio %.9g. Distances '
                                 'from the origin are wrong by that ratio.' % (s, expected, g.get('project_unit'),
                                                                               g.get('map_unit'), r)))
    elif not pu:
        out.append(('warn', 'Could not read the project length unit.'))
    # true north vs grid north
    if g.get('true_north'):
        tn = g['true_north']
        tn_deg = math.degrees(math.atan2(-tn[0], tn[1]))     # angle of true north from model +Y, ccw positive
        grid_deg = -rotation_deg(g)                          # grid north direction in model terms
        g['true_north_deg'] = tn_deg
        diff = (tn_deg - grid_deg + 180) % 360 - 180
        g['tn_grid_diff'] = diff
        if abs(diff) > 5:
            out.append(('warn', 'TrueNorth in the model context and the map conversion rotation disagree by %.2f '
                                'degrees. True and grid north differ only by the meridian convergence (a few degrees '
                                'at most); one of them is wrong or stale.' % diff))
    if g.get('site_lat') is not None:
        out.append(('info', 'IfcSite RefLatitude/RefLongitude: %.6f, %.6f. Cross-checked against the map conversion '
                            'when pyproj is installed.' % (g['site_lat'], g['site_lon'])))
    return out


def pyproj_checks(g, out):
    try:
        import pyproj
    except ImportError:
        out.append(('info', 'pyproj not installed: latitude/longitude, CRS area-of-use and site cross-checks skipped '
                            '(pip install pyproj).'))
        return
    if not g.get('epsg') or not g.get('source'):
        return
    try:
        crs = pyproj.CRS.from_epsg(g['epsg'])
    except Exception as e:
        out.append(('error', 'EPSG:%s is not a known CRS (%s).' % (g['epsg'], e)))
        return
    g['crs_resolved'] = crs.name
    au = crs.area_of_use
    tr = pyproj.Transformer.from_crs(crs, 4326, always_xy=True)
    # map coordinates are in the CRS's own unit; convert if MapUnit differs
    cu = crs.axis_info[0].unit_conversion_factor if crs.axis_info else 1.0
    k = (g.get('map_unit_m') or cu) / cu
    lon, lat = tr.transform(g['eastings'] * k, g['northings'] * k)
    g['origin_lat'], g['origin_lon'] = lat, lon
    out.append(('info', 'Model origin falls at %.7f, %.7f (EPSG:%d %s).' % (lat, lon, g['epsg'], crs.name)))
    if abs(k - 1) > 1e-9:
        out.append(('warn' if abs(k - 1) > 1e-5 else 'error',
                    'MapUnit (%s) differs from the unit EPSG:%d is defined in (%s, %.10g m).' % (
                        g.get('map_unit'), g['epsg'], crs.axis_info[0].unit_name, cu)))
    def inside(lo, la):
        return not au or (au.west - 0.05 <= lo <= au.east + 0.05 and au.south - 0.05 <= la <= au.north + 0.05)
    if not inside(lon, lat):
        out.append(('error', 'The model origin is outside the area of use of EPSG:%d (%s). Wrong zone, wrong unit or '
                             'swapped Eastings/Northings.' % (g['epsg'], au.name)))
    d = None
    if g.get('site_lat') is not None:
        d = haversine(lat, lon, g['site_lat'], g['site_lon'])
        g['site_offset_m'] = d
        lvl = 'ok' if d < 50 else ('warn' if d < 1000 else 'error')
        out.append((lvl, 'IfcSite latitude/longitude is %.0f m from the map-conversion origin.' % d))
    if not inside(lon, lat) or (d is not None and d >= 1000):
        lon2, lat2 = tr.transform(g['northings'] * k, g['eastings'] * k)
        if d is not None:
            d2 = haversine(lat2, lon2, g['site_lat'], g['site_lon'])
            if d2 < 50:
                out.append(('error', 'Eastings and Northings are swapped in the map conversion: exchanged, the origin '
                                     'lands %.0f m from the IfcSite latitude/longitude.' % d2))
                return
        elif inside(lon2, lat2):
            out.append(('warn', 'With Eastings and Northings exchanged the origin falls inside the area of use: they '
                                'look swapped. Confirm against the survey control.'))
            return
    if d is not None and d >= 1000:
        zone_from_site(g, crs, cu, pyproj, out)
    try:
        fac = pyproj.Proj(crs).get_factors(lon, lat)
        conv = fac.meridian_convergence
        g['convergence_deg'] = conv
        if g.get('true_north_deg') is not None:
            expect = -rotation_deg(g) + conv
            diff = (g['true_north_deg'] - expect + 180) % 360 - 180
            lvl = 'ok' if abs(diff) < 0.05 else ('warn' if abs(diff) < 1 else 'error')
            out.append((lvl, 'TrueNorth vs grid rotation + meridian convergence (%.4f deg): off by %.4f deg.' % (conv, diff)))
    except Exception:
        pass


def zone_from_site(g, crs, cu, pyproj, out):
    """The site latitude/longitude does not land on the stored Eastings/Northings in the stated CRS. Look for the
    projected CRS (EPSG) in which it does: that names the zone the coordinates were really computed in."""
    try:
        from pyproj.aoi import AreaOfInterest
        from pyproj.database import query_crs_info
        from pyproj.enums import PJType
        la, lo = g['site_lat'], g['site_lon']
        infos = query_crs_info(auth_name='EPSG', pj_types=PJType.PROJECTED_CRS,
                               area_of_interest=AreaOfInterest(lo, la, lo, la))
    except Exception:
        return
    mu = g.get('map_unit_m') or cu
    datum = crs.geodetic_crs.name if crs.geodetic_crs else None
    hits = []
    for info in infos:
        code = int(info.code)
        if code == g['epsg']:
            continue
        try:
            c = pyproj.CRS.from_epsg(code)
            cu2 = c.axis_info[0].unit_conversion_factor
            e, n = pyproj.Transformer.from_crs(4326, c, always_xy=True).transform(lo, la)
        except Exception:
            continue
        dist = math.hypot(e * cu2 - g['eastings'] * mu, n * cu2 - g['northings'] * mu)
        if dist < 50:
            same_unit = abs(cu2 - mu) < 1e-12
            same_datum = datum is not None and c.geodetic_crs is not None and c.geodetic_crs.name == datum
            hits.append((not same_unit, not same_datum, dist, code, c.name))
    if not hits:
        return
    hits.sort()
    best = hits[0]
    also = [h for h in hits[1:] if h[:2] == best[:2]]
    out.append(('error', 'The IfcSite latitude/longitude lands on the stored Eastings/Northings (within %.1f m) in '
                         'EPSG:%d (%s), not in the stated EPSG:%d: the CRS names the wrong zone. Set the CRS Name to '
                         'EPSG:%d%s.' % (best[2], best[3], best[4], g['epsg'], best[3],
                                         (' (also consistent: %s)' % ', '.join('EPSG:%d' % h[3] for h in also[:4])) if also else '')))


def haversine(la1, lo1, la2, lo2):
    R = 6371008.8
    p1, p2 = math.radians(la1), math.radians(la2)
    dp, dl = p2 - p1, math.radians(lo2 - lo1)
    h = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * R * math.asin(math.sqrt(h))


# ---------------------------------------------------------------- control
def read_control(path, f, g):
    rows = list(csv.DictReader(open(path, newline='', encoding='utf-8-sig')))
    if not rows:
        sys.exit('control file is empty: ' + path)
    cols = {c.lower().strip(): c for c in rows[0].keys()}
    need = [c for c in ('e', 'n') if c not in cols]
    if need:
        sys.exit('control file needs columns e and n (map units); missing: ' + ', '.join(need))
    by = None
    pts = []
    for r in rows:
        rr = {k.lower().strip(): (v or '').strip() for k, v in r.items()}
        pid = rr.get('id') or rr.get('name') or rr.get('tag') or str(len(pts) + 1)
        if rr.get('x', '') != '' and rr.get('y', '') != '':
            x, y, z = float(rr['x']), float(rr['y']), float(rr.get('z') or 0)
            how = 'model x,y,z'
        elif rr.get('tag'):
            if by is None:
                by = {}
                for (eid, typ, guid, name, tag, M) in products(f):
                    for key in (tag, name, guid):
                        if key:
                            by.setdefault(key, []).append((eid, typ, M))
            hits = by.get(rr['tag'], [])
            if len(hits) != 1:
                pts.append({'id': pid, 'error': '%d elements match tag "%s"' % (len(hits), rr['tag'])})
                continue
            x, y, z = world(g, hits[0][2])
            how = 'placement of %s #%d' % (hits[0][1], hits[0][0])
        else:
            pts.append({'id': pid, 'error': 'no x,y or tag'})
            continue
        e, n = float(rr['e']), float(rr['n'])
        h = float(rr['elev']) if rr.get('elev', '') != '' else None
        pts.append({'id': pid, 'x': x, 'y': y, 'z': z, 'e': e, 'n': n, 'h': h, 'how': how})
    return pts


def residuals(g, pts):
    for p in pts:
        if 'error' in p:
            continue
        E, N, H = to_map(g, p['x'], p['y'], p['z'])
        p['E'], p['N'], p['H'] = E, N, H
        p['dE'], p['dN'] = p['e'] - E, p['n'] - N
        p['dH'] = (p['h'] - H) if p['h'] is not None else None
        p['dHz'] = math.hypot(p['dE'], p['dN'])
    good = [p for p in pts if 'dHz' in p]
    rms = math.sqrt(sum(p['dHz'] ** 2 for p in good) / len(good)) if good else None
    hs = [p['dH'] for p in good if p['dH'] is not None]
    rmsv = math.sqrt(sum(d * d for d in hs) / len(hs)) if hs else None
    return good, rms, rmsv


def fit_similarity(pts, fixed_scale=None, fixed_rot=None):
    """Least-squares 2D similarity: E = tx + A*x - B*y ; N = ty + B*x + A*y. With fixed_scale, rotation and
    translation only (the scale is the known unit change)."""
    n = len(pts)
    mx = sum(p['x'] for p in pts) / n
    my = sum(p['y'] for p in pts) / n
    me = sum(p['e'] for p in pts) / n
    mn = sum(p['n'] for p in pts) / n
    sxx = sum((p['x'] - mx) ** 2 + (p['y'] - my) ** 2 for p in pts)
    if sxx == 0:
        return None
    A = sum((p['x'] - mx) * (p['e'] - me) + (p['y'] - my) * (p['n'] - mn) for p in pts) / sxx
    B = sum((p['x'] - mx) * (p['n'] - mn) - (p['y'] - my) * (p['e'] - me) for p in pts) / sxx
    if fixed_rot is not None or fixed_scale:
        th = math.radians(fixed_rot) if fixed_rot is not None else math.atan2(B, A)
        if fixed_scale:
            sc = fixed_scale
        else:   # least-squares scale for a given rotation
            sc = (A * math.cos(th) + B * math.sin(th))
        A, B = sc * math.cos(th), sc * math.sin(th)
    tx = me - (A * mx - B * my)
    ty = mn - (B * mx + A * my)
    S = math.hypot(A, B)
    zs = [p for p in pts if p['h'] is not None]
    oh = (sum(p['h'] - S * p['z'] for p in zs) / len(zs)) if zs else None
    return {'eastings': tx, 'northings': ty, 'xa': A / S, 'xo': B / S, 'scale': S, 'height': oh,
            'rotation_deg': math.degrees(math.atan2(B, A))}


def _fit_res(fp, p):
    g2 = dict(fp, factors=None)
    if g2['height'] is None:
        g2['height'] = 0.0
    E, N, _ = to_map(g2, p['x'], p['y'], p['z'])
    return math.hypot(p['e'] - E, p['n'] - N)


def _rms(fp, pts):
    return math.sqrt(sum(_fit_res(fp, p) ** 2 for p in pts) / len(pts))


def _needs_screen(fp, pts, tol):
    """A fit misses when its RMS is over tolerance or any single point is more than twice the tolerance off."""
    return _rms(fp, pts) > tol or max(_fit_res(fp, p) for p in pts) > 2 * tol


def robust_fit(pts, tol, fixed_scale=None, fixed_rot=None):
    """Fit a similarity. If it misses (RMS over tolerance, or one point over twice the tolerance) and 4+ points
    remain, leave points out one at a time, each time the one whose removal lets the others fit best, keeping a
    majority and at least 3. The drops are kept only if the rest then fit within tolerance and every left-out point
    sits well clear of that fit; otherwise nothing is dropped. Returns (fit, kept points, [(id, distance from the
    fit of the kept points)])."""
    use = [p for p in pts if 'error' not in p]
    fp = fit_similarity(use, fixed_scale, fixed_rot)
    if fp is None or len(use) < 4 or not _needs_screen(fp, use, tol):
        return fp, use, []
    cur, drops, fit = list(use), [], fp
    keep_min = max(3, len(use) // 2 + 1)
    while _needs_screen(fit, cur, tol) and len(cur) > keep_min:
        best = None
        for p in cur:
            rest = [q for q in cur if q is not p]
            f2 = fit_similarity(rest, fixed_scale, fixed_rot)
            if f2 is None:
                continue
            r = _rms(f2, rest)
            if best is None or r < best[0]:
                best = (r, p, f2)
        if best is None:
            break
        drops.append(best[1])
        cur = [q for q in cur if q is not best[1]]
        fit = best[2]
    if drops:
        fit = fit_similarity(cur, fixed_scale, fixed_rot)
        r = _rms(fit, cur)
        if not _needs_screen(fit, cur, tol) and all(_fit_res(fit, p) > max(tol, 3 * r) for p in drops):
            return fit, cur, [(p['id'], _fit_res(fit, p)) for p in drops]
    return fp, use, []


def _shift_explains(good, pe, pn, tol):
    """RMS of the residuals once a constant shift (pe, pn) is taken out, and whether that is within tolerance."""
    r = math.sqrt(sum((p['dE'] - pe) ** 2 + (p['dN'] - pn) ** 2 for p in good) / len(good))
    return r, r <= tol


def diagnose(g, good, rms, tol):
    """Explain a systematic misfit."""
    out = []
    if not good or rms is None or rms <= tol:
        return out
    n = len(good)
    mdE = sum(p['dE'] for p in good) / n
    mdN = sum(p['dN'] for p in good) / n
    spread = math.sqrt(sum((p['dE'] - mdE) ** 2 + (p['dN'] - mdN) ** 2 for p in good) / n)
    me = sum(p['e'] for p in good) / n
    mn = sum(p['n'] for p in good) / n
    # Eastings and Northings exchanged: the misfit is the shift (N - E, E - N) and nothing else
    pe, pn = g['northings'] - g['eastings'], g['eastings'] - g['northings']
    r, fits = _shift_explains(good, pe, pn, tol)
    if math.hypot(pe, pn) > tol and fits:
        out.append(('error', 'Eastings and Northings are swapped in the map conversion: with them exchanged '
                             '(Eastings %.3f, Northings %.3f) the control fits at RMS %.3f.' % (
                                 g['northings'], g['eastings'], r)))
        return out
    for k, label in ((FOOT_RATIO - 1, 'the stored origin is in US survey feet but the CRS is in international feet'),
                     (1 / FOOT_RATIO - 1, 'the stored origin is in international feet but the CRS is in US survey feet')):
        pe, pn = g['eastings'] * k, g['northings'] * k
        r, fits = _shift_explains(good, pe, pn, tol)
        if math.hypot(pe, pn) > tol and fits:
            out.append(('error', 'The misfit is a shift of %.3f, %.3f that matches the coordinates scaled by 2 ppm: '
                                 'the false origin (Eastings/Northings) was converted with the wrong foot: %s. '
                                 'With that corrected the control fits at RMS %.3f.' % (mdE, mdN, label, r)))
            return out
    if spread < 0.25 * math.hypot(mdE, mdN):
        out.append(('error', 'The misfit is a near-constant shift (mean dE %.3f, dN %.3f; spread %.3f): the '
                             'Eastings/Northings origin is off. Rotation and scale look right.' % (mdE, mdN, spread)))
    ext = max(math.hypot(p['e'] - me, p['n'] - mn) for p in good)     # how far the control reaches, map units
    if n >= 2:
        fp = fit_similarity(good)
        if fp:
            dr = (fp['rotation_deg'] - rotation_deg(g) + 180) % 360 - 180
            if abs(math.radians(dr)) * ext > tol:
                # how well the control pins the angle: residual RMS over the spread of the points
                r2 = math.sqrt(sum((p['e'] - me) ** 2 + (p['n'] - mn) ** 2 for p in good)) or 1.0
                atol = min(1.0, max(0.05, 5 * math.degrees(_rms(fp, good) / r2)))
                hint = ''
                if abs((fp['rotation_deg'] + rotation_deg(g) + 180) % 360 - 180) < atol and abs(rotation_deg(g)) > atol:
                    hint = ' The fitted angle is the negative of the stored one: XAxisOrdinate has the wrong sign ' \
                           '(rotation taken clockwise instead of counter-clockwise).'
                elif abs(abs(dr) - 90) < atol or abs(abs(dr) - 180) < atol:
                    hint = ' A right-angle error: axes swapped or the abscissa/ordinate pair entered in the wrong order.'
                out.append(('error', 'The control points fit a rotation of %.4f deg; the model stores %.4f deg '
                                     '(difference %.4f deg).%s' % (fp['rotation_deg'], rotation_deg(g), dr, hint)))
            s = g['scale'] if g.get('scale') is not None else 1.0
            if abs(fp['scale'] / s - 1) * ext > tol:
                out.append(('error', 'The control points fit a scale of %.9g; the model stores %.9g (ratio %.7f).' % (
                    fp['scale'], s, fp['scale'] / s)))
    return out


# ---------------------------------------------------------------- write
def _stmt_span(raw, eid):
    """(start, end) of the statement '#eid=...;' in the file text, end just past the ';' (quotes respected)."""
    m = re.compile(r'#%d(?!\d)\s*=\s*[A-Za-z]' % eid).search(raw)
    if not m:
        sys.exit('could not locate #%d in the file text' % eid)
    i, n, q = m.end(), len(raw), False
    while i < n:
        c = raw[i]
        if q:
            if c == "'":
                if i + 1 < n and raw[i + 1] == "'":
                    i += 2
                    continue
                q = False
        elif c == "'":
            q = True
        elif c == ';':
            return m.start(), i + 1
        i += 1
    sys.exit('unterminated statement #%d' % eid)


def _replace(raw, eid, text):
    s, e = _stmt_span(raw, eid)
    return raw[:s] + '#%d=%s;' % (eid, text) + raw[e:]


def _append(raw, lines):
    k = raw.rfind('ENDSEC', 0, raw.rfind('END-ISO'))
    return raw[:k] + lines + raw[k:]


def _new_guid():
    chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$'
    b = os.urandom(22)
    return chars[b[0] % 4] + ''.join(chars[c % 64] for c in b[1:])


MAPCONV_PROPS = [('Eastings', 'IFCLENGTHMEASURE', 'e'), ('Northings', 'IFCLENGTHMEASURE', 'n'),
                 ('OrthogonalHeight', 'IFCLENGTHMEASURE', 'h'), ('XAxisAbscissa', 'IFCREAL', 'a'),
                 ('XAxisOrdinate', 'IFCREAL', 'b'), ('Scale', 'IFCREAL', 's')]
UNIT_LABEL = {'m': 'METRE', 'ftUS': 'US survey foot', 'ft': 'FOOT'}


def _write_psets(f, g, raw, vals, crs_name, map_unit):
    """IFC2x3: update ePSet_MapConversion / ePSet_ProjectedCRS in place, or add them (on IfcSite) if absent."""
    def psv(name, typ, v):
        val = '%s(%s)' % (typ, fmt(v) if isinstance(v, str) else fmt(float(v)))
        return "IFCPROPERTYSINGLEVALUE(%s,$,%s,$)" % (fmt(name), val)
    nid = [f.max_id + 1]
    extra = []

    def new(text):
        extra.append('#%d=%s;\n' % (nid[0], text))
        nid[0] += 1
        return nid[0] - 1

    def set_props(pset_name, items, ids):
        nonlocal raw
        pid, props = ids.get(pset_name, (None, {}))
        added = []
        for name, typ, v in items:
            if name in props:
                old = f.args(props[name])[2]
                t = old[1] if isinstance(old, tuple) and old[0] == 'typed' else typ
                raw = _replace(raw, props[name], psv(name, t, v))
            else:
                added.append(new(psv(name, typ, v)))
        if pid is not None and added:
            pa = list(f.args(pid))
            pa[4] = list(pa[4]) + [('ref', i) for i in added]
            raw = _replace(raw, pid, 'IFCPROPERTYSET(%s)' % ','.join(fmt(x) for x in pa))
        return pid, added

    ids = g.get('pset_ids') or {}
    mc_items = [(name, typ, vals[k]) for name, typ, k in MAPCONV_PROPS]
    crs_items = ([('Name', 'IFCLABEL', crs_name)] if crs_name else []) + \
                ([('MapUnit', 'IFCLABEL', UNIT_LABEL[map_unit])] if map_unit and not g.get('map_unit_stated') else [])
    if 'ePSet_MapConversion' not in ids:
        if not crs_name:
            sys.exit('--crs EPSG:nnnn is required to add a georeference to a model that has none')
        if map_unit is None:
            sys.exit('--map-unit (m, ftUS or ft) is required to add a georeference')
    host = (f.ids('IFCSITE') or f.ids('IFCPROJECT'))[0]
    for pset_name, items in (('ePSet_MapConversion', mc_items), ('ePSet_ProjectedCRS', crs_items)):
        if not items:
            continue
        pid, added = set_props(pset_name, items, ids)
        if pid is None:
            ps = new('IFCPROPERTYSET(%s,$,%s,$,(%s))' % (fmt(_new_guid()), fmt(pset_name), ','.join('#%d' % i for i in added)))
            new('IFCRELDEFINESBYPROPERTIES(%s,$,$,$,(#%d),#%d)' % (fmt(_new_guid()), host, ps))
    return _append(raw, ''.join(extra)) if extra else raw


def write_fixed(f, g, fp, out_path, crs_name=None, map_unit=None):
    """Write a copy of the IFC with the fitted map conversion. Edits the existing IfcMapConversion (or the IFC2x3
    ePSet_MapConversion) in place, or for a model without one, adds IfcProjectedCRS + IfcMapConversion on the model
    context (IFC4/IFC4X3) or ePSet_MapConversion + ePSet_ProjectedCRS on the site (IFC2x3)."""
    raw = f.raw
    vals = dict(e=fp['eastings'], n=fp['northings'], h=fp['height'] if fp['height'] is not None else g.get('height', 0.0),
                a=fp['xa'], b=fp['xo'], s=fp['scale'])
    if g.get('map_conversion_id'):
        mid = g['map_conversion_id']
        a = f.args(mid)
        if f.type(mid) == 'IFCMAPCONVERSIONSCALED':
            sys.exit('IfcMapConversionScaled: edit by hand (the fitted scale already includes FactorX/Y)')
        new = 'IFCMAPCONVERSION(%s,%s,%s,%s,%s,%s,%s,%s)' % (fmt(a[0]), fmt(a[1]), fmt(float(vals['e'])),
                                                              fmt(float(vals['n'])), fmt(float(vals['h'])),
                                                              fmt(float(vals['a'])), fmt(float(vals['b'])),
                                                              fmt(float(vals['s'])))
        raw = _replace(raw, mid, new)
        if crs_name and g.get('crs_id'):
            cid = g['crs_id']
            ca = list(f.args(cid))
            if ca[0] != crs_name:
                ca[0] = crs_name
                ca[1] = None          # the old description named the old CRS
            raw = _replace(raw, cid, 'IFCPROJECTEDCRS(%s)' % ','.join(fmt(v) for v in ca))
    elif not f.schema.startswith('IFC4'):
        raw = _write_psets(f, g, raw, vals, crs_name, map_unit)
    else:
        if not crs_name:
            sys.exit('--crs EPSG:nnnn is required to add a georeference to a model that has none')
        cid = g.get('context_id')
        if not cid:
            sys.exit('no geometric representation context to attach the map conversion to')
        if map_unit is None:
            sys.exit('--map-unit (m, ftUS or ft) is required to add a georeference: without MapUnit, IFC4 readers '
                     'assume the project unit')
        nid = f.max_id + 1
        if map_unit == 'm':
            unit = "#%d=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);\n" % nid
            uref = nid
            nid += 1
        else:
            m = US_FT if map_unit == 'ftUS' else INT_FT
            nm = 'US survey foot' if map_unit == 'ftUS' else 'foot'
            unit = ("#%d=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);\n#%d=IFCMEASUREWITHUNIT(IFCLENGTHMEASURE(%s),#%d);\n"
                    "#%d=IFCDIMENSIONALEXPONENTS(1,0,0,0,0,0,0);\n#%d=IFCCONVERSIONBASEDUNIT(#%d,.LENGTHUNIT.,%s,#%d);\n" % (
                        nid, nid + 1, fmt(m), nid, nid + 2, nid + 3, nid + 2, fmt(nm), nid + 1))
            uref = nid + 3
            nid += 4
        lines = unit + "#%d=IFCPROJECTEDCRS(%s,$,$,$,$,$,#%d);\n#%d=IFCMAPCONVERSION(#%d,#%d,%s,%s,%s,%s,%s,%s);\n" % (
            nid, fmt(crs_name), uref, nid + 1, cid, nid, fmt(float(vals['e'])), fmt(float(vals['n'])),
            fmt(float(vals['h'])), fmt(float(vals['a'])), fmt(float(vals['b'])), fmt(float(vals['s'])))
        raw = _append(raw, lines)
    open(out_path, 'w', encoding='utf-8').write(raw)


# ---------------------------------------------------------------- output
LEVEL = {'error': 'ERROR', 'warn': 'WARN ', 'ok': 'OK   ', 'info': 'info '}


def summary(g):
    if not g.get('source'):
        return ['Georeference: none']
    s = g['scale'] if g.get('scale') is not None else None
    lines = ['Georeference: %s (%s)' % (g['source'], g['schema']),
             '  CRS:            %s%s' % (g.get('crs_name') or '(none)', ('  [%s]' % g['crs_resolved']) if g.get('crs_resolved') else ''),
             '  Geodetic datum: %s   Vertical datum: %s' % (g.get('geodetic_datum') or '-', g.get('vertical_datum') or '-'),
             '  Project unit:   %s (%s m)' % (g.get('project_unit'), ('%.10g' % g['project_unit_m']) if g.get('project_unit_m') else '?'),
             '  Map unit:       %s (%s m)%s' % (g.get('map_unit') or '-', ('%.10g' % g['map_unit_m']) if g.get('map_unit_m') else '?', '' if g.get('map_unit_stated') else ' [not stated in file]'),
             '  Eastings:       %.4f' % g['eastings'],
             '  Northings:      %.4f' % g['northings'],
             '  Height:         %.4f' % g['height'],
             '  Rotation:       %.6f deg (model +X from grid east, counter-clockwise)' % rotation_deg(g),
             '  Scale:          %s%s' % ('%.12g' % s if s is not None else '(omitted = 1.0)',
                                         ('   expected from units: %.12g' % g['expected_scale']) if g.get('expected_scale') else '')]
    if g.get('factors'):
        lines.append('  FactorX/Y/Z:    %s' % g['factors'])
    return lines


def emit(findings, args, data):
    for lvl, txt in findings:
        print('%s %s' % (LEVEL[lvl], txt))
    if args.json:
        data['findings'] = [{'level': l, 'text': t} for l, t in findings]
        json.dump(data, open(args.json, 'w'), indent=1, default=str)
        print('\nwrote', args.json)
    errs = sum(1 for l, _ in findings if l == 'error')
    warns = sum(1 for l, _ in findings if l == 'warn')
    print('\nRESULT: %d error(s), %d warning(s)' % (errs, warns))
    return 1 if errs else 0


def cmd_report(args):
    f = StepFile(args.model)
    g = read_georef(f)
    fnd = assess(g)
    if g.get('source'):
        pyproj_checks(g, fnd)
    print('\n'.join(summary(g)) + '\n')
    keep = {k: v for k, v in g.items() if k not in ('wcs',)}
    return emit(fnd, args, {'model': args.model, 'georef': keep})


def print_points(good, bad, unit):
    print('%-14s %14s %14s %10s %10s %10s %10s' % ('point', 'E', 'N', 'dE', 'dN', 'dHoriz', 'dElev'))
    for p in good:
        print('%-14s %14.3f %14.3f %10.3f %10.3f %10.3f %10s' % (
            p['id'][:14], p['e'], p['n'], p['dE'], p['dN'], p['dHz'], ('%.3f' % p['dH']) if p['dH'] is not None else '-'))
    for p in bad:
        print('%-14s %s' % (p['id'][:14], p['error']))
    print('(residual = surveyed minus model, in %s)\n' % unit)


def cmd_check(args):
    f = StepFile(args.model)
    g = read_georef(f)
    fnd = assess(g)
    print('\n'.join(summary(g)) + '\n')
    if not g.get('source'):
        return emit(fnd, args, {'model': args.model})
    pyproj_checks(g, fnd)
    pts = read_control(args.control, f, g)
    good, rms, rmsv = residuals(g, pts)
    bad = [p for p in pts if 'error' in p]
    unit = g.get('map_unit') or 'map units'
    print_points(good, bad, unit)
    if not good:
        fnd.append(('error', 'No usable control points.'))
        return emit(fnd, args, {'model': args.model})
    lvl = 'ok' if rms <= args.tol else 'error'
    first = len(fnd)
    fnd.append((lvl, 'Horizontal RMS %.3f over %d points (tolerance %.3f %s); worst %s at %.3f.' % (
        rms, len(good), args.tol, unit, max(good, key=lambda p: p['dHz'])['id'], max(p['dHz'] for p in good))))
    if rmsv is not None:
        fnd.append(('ok' if rmsv <= args.tol * 1.5 else 'warn', 'Vertical RMS %.3f %s.' % (rmsv, unit)))
    clean = good
    worst = max(p['dHz'] for p in good)
    if (rms > args.tol or worst > 2 * args.tol) and len(good) >= 4:
        fp, clean, dropped = robust_fit(good, args.tol)
        for pid, r in dropped:
            fnd.append(('warn', 'Point %s does not fit the others: %.3f %s off a best fit of the rest, which agree '
                                'within tolerance. A likely blunder in the control or the model; check it before '
                                'trusting it. The diagnosis below leaves it out.' % (pid, r, unit)))
        if dropped:
            _, rms_c, _ = residuals(g, clean)
            fnd.append(('ok' if rms_c <= args.tol else 'error', 'Without %s, the model fits the control at RMS %.3f %s.' % (
                ', '.join(d[0] for d in dropped), rms_c, unit)))
            if rms_c <= args.tol:
                fnd[first] = ('warn', fnd[first][1])
            rms = rms_c
    fnd += diagnose(g, clean, rms, args.tol)
    return emit(fnd, args, {'model': args.model, 'rms_h': rms, 'rms_v': rmsv,
                            'points': [{k: v for k, v in p.items()} for p in pts]})


def cmd_fit(args):
    f = StepFile(args.model)
    g = read_georef(f)
    if not g.get('project_unit_m'):
        g['project_unit_m'], g['project_unit'] = project_length_unit(f)
    if not g.get('source'):
        g.update(eastings=0.0, northings=0.0, height=0.0, xa=1.0, xo=0.0, scale=1.0)
    pts = read_control(args.control, f, g)
    use = [p for p in pts if 'error' not in p]
    if len(use) < 2:
        sys.exit('fit needs at least 2 usable control points (3+ to see residuals, 4+ to catch a blunder)')
    exp = None
    if g.get('project_unit_m'):
        mu = g.get('map_unit_m') or {'m': 1.0, 'ftUS': US_FT, 'ft': INT_FT}.get(args.map_unit) \
            or unit_from_crs_name(args.crs or g.get('crs_name'))[0]
        if mu:
            exp = g['project_unit_m'] / mu
    if not exp and not args.free_scale:
        sys.exit('cannot tell the map unit, so the scale cannot be held at the unit change: pass --map-unit, or '
                 '--free-scale to estimate it from the control')
    fs = None if args.free_scale else exp
    fp, kept, dropped = robust_fit(use, args.tol, fs)
    held_rot = None
    if g.get('source') and not args.free_rotation:
        # keep the stored rotation unless the control shows a difference that matters at its extent
        me = sum(p['e'] for p in kept) / len(kept)
        mn = sum(p['n'] for p in kept) / len(kept)
        ext = max(math.hypot(p['e'] - me, p['n'] - mn) for p in kept)
        dr = (fp['rotation_deg'] - rotation_deg(g) + 180) % 360 - 180
        if abs(math.radians(dr)) * ext <= args.tol:
            held_rot = rotation_deg(g)
            fp, kept, dropped = robust_fit(use, args.tol, fs, held_rot)
    g2 = dict(g)
    g2.update(fp)
    if fp['height'] is None:
        g2['height'] = g.get('height', 0.0)
    good, rms, rmsv = residuals(g2, kept)
    print('Fitted map conversion from %d control points%s:' % (len(kept), (' (dropped %s)' % ', '.join(d[0] for d in dropped)) if dropped else ''))
    print('  Eastings        %.4f' % fp['eastings'])
    print('  Northings       %.4f' % fp['northings'])
    print('  OrthogonalHeight %s' % ('%.4f' % fp['height'] if fp['height'] is not None else '(no elevations given; kept)'))
    print('  XAxisAbscissa   %.12f' % fp['xa'])
    print('  XAxisOrdinate   %.12f' % fp['xo'])
    print('  Scale           %.12g' % fp['scale'])
    print('  Rotation        %.6f deg\n' % fp['rotation_deg'])
    print_points(good, [p for p in pts if 'error' in p], g.get('map_unit') or 'map units')
    fnd = []
    for pid, r in dropped:
        fnd.append(('warn', 'Left out %s: %.3f off the fit of the others.' % (pid, r)))
    fnd.append(('ok' if rms <= args.tol else 'warn', 'Fit RMS %.3f over %d points.' % (rms, len(kept))))
    if held_rot is not None:
        fnd.append(('ok', 'Rotation kept at the stored %.6f deg: the control does not show a difference larger than '
                          'the tolerance across its extent. Use --free-rotation to fit it anyway.' % held_rot))
    if len(kept) < 3:
        fnd.append(('warn', 'Two points fit exactly by construction: no redundancy, no check. Use 3 or more.'))
    if not args.free_scale:
        fnd.append(('ok', 'Scale held at the unit change (%.12g): the model is placed on the grid. Use --free-scale '
                          'to estimate a scale from the control.' % exp))
    elif exp:
        r = fp['scale'] / exp
        if abs(r - 1) > 1e-7:
            fnd.append(('warn', 'The fitted scale is the unit change times %.9f (%+.1f ppm). If the control is ground '
                                '(surface) coordinates, that is the combined factor; IFC4 Scale is meant for units '
                                'only, so say which the model is on.' % (r, (r - 1) * 1e6)))
        else:
            fnd.append(('ok', 'Fitted scale matches the unit change; the model is on the grid.'))
    if args.write:
        write_fixed(f, g, fp, args.write, args.crs, args.map_unit)
        f2 = StepFile(args.write)
        g3 = read_georef(f2)
        good3, rms3, _ = residuals(g3, read_control(args.control, f2, g3))
        fnd.append(('ok' if rms3 <= args.tol or dropped else 'warn',
                    'Wrote %s; re-read RMS %.3f over all %d points.' % (args.write, rms3, len(good3))))
    return emit(fnd, args, {'model': args.model, 'fit': fp, 'dropped': dropped, 'rms_h': rms})


def cmd_points(args):
    f = StepFile(args.model)
    g = read_georef(f)
    if not g.get('source'):
        sys.exit('no map conversion in this model: nothing to place. Run `fit` with control points first.')
    want = {c.strip().upper() for c in args.classes.split(',')} if args.classes else None
    rows = []
    for (eid, typ, guid, name, tag, M) in products(f):
        if want and typ not in want:
            continue
        if typ in ('IFCPROJECT',):
            continue
        x, y, z = world(g, M)
        E, N, H = to_map(g, x, y, z)
        rows.append({'globalid': guid, 'class': typ, 'name': name, 'tag': tag, 'x': x, 'y': y, 'z': z,
                     'e': E, 'n': N, 'h': H})
    if args.csv:
        with open(args.csv, 'w', newline='') as fh:
            w = csv.DictWriter(fh, fieldnames=list(rows[0].keys()) if rows else ['globalid'])
            w.writeheader()
            w.writerows(rows)
        print('wrote %d placements to %s' % (len(rows), args.csv))
    if args.geojson:
        try:
            import pyproj
        except ImportError:
            sys.exit('GeoJSON needs pyproj (pip install pyproj); the CSV output works without it')
        if not g.get('epsg'):
            sys.exit('GeoJSON needs an EPSG code on the CRS')
        crs = pyproj.CRS.from_epsg(g['epsg'])
        cu = crs.axis_info[0].unit_conversion_factor
        k = (g.get('map_unit_m') or cu) / cu
        tr = pyproj.Transformer.from_crs(crs, 4326, always_xy=True)
        feats = []
        for r in rows:
            lon, lat = tr.transform(r['e'] * k, r['n'] * k)
            feats.append({'type': 'Feature', 'geometry': {'type': 'Point', 'coordinates': [round(lon, 8), round(lat, 8)]},
                          'properties': {k2: r[k2] for k2 in ('globalid', 'class', 'name', 'tag', 'e', 'n', 'h')}})
        json.dump({'type': 'FeatureCollection', 'features': feats}, open(args.geojson, 'w'))
        print('wrote %d features to %s (WGS84 longitude, latitude)' % (len(feats), args.geojson))
    if not args.csv and not args.geojson:
        for r in rows[:40]:
            print('%-26s %-22s %-18s %14.3f %14.3f %10.3f' % (r['class'][:26], (r['tag'] or r['name'] or '')[:22],
                                                            r['globalid'], r['e'], r['n'], r['h']))
        if len(rows) > 40:
            print('... %d more (use --csv)' % (len(rows) - 40))
    return 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest='cmd', required=True)
    for name in ('report', 'check', 'fit', 'points'):
        p = sp.add_parser(name)
        p.add_argument('model')
        if name in ('check', 'fit'):
            p.add_argument('--control', required=True)
            p.add_argument('--tol', type=float, default=0.10, help='horizontal tolerance in map units (default 0.10)')
        if name == 'fit':
            p.add_argument('--write', help='write a copy of the IFC with the fitted map conversion')
            p.add_argument('--crs', help='CRS name to set, for example EPSG:2228')
            p.add_argument('--free-rotation', action='store_true', help='fit the rotation even when the stored one agrees with the control')
            p.add_argument('--free-scale', action='store_true', help='estimate the scale from the control (ground coordinates, combined factor)')
            p.add_argument('--map-unit', choices=['m', 'ftUS', 'ft'], help='unit of the control E/N; needed when adding a georeference')
        if name == 'points':
            p.add_argument('--csv')
            p.add_argument('--geojson')
            p.add_argument('--classes', help='comma-separated IFC classes, for example IfcPump,IfcValve')
        if name != 'points':
            p.add_argument('--json', help='also write the result as JSON')
    args = ap.parse_args()
    sys.exit({'report': cmd_report, 'check': cmd_check, 'fit': cmd_fit, 'points': cmd_points}[args.cmd](args))


if __name__ == '__main__':
    main()
