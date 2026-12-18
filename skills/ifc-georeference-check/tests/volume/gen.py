"""Seeded generator of synthetic georeferenced IFC models, survey control and planted faults.

Test harness only (needs pyproj to place sites on real grids; the skill itself does not). Every case is fully
determined by (seed, case index), so a run can be repeated exactly.

    make_case(seed, i, kind) -> dict(ifc=TEXT, control=CSV TEXT, meta={...})

kind is 'clean' or one of FAULTS. The model is built in the model's engineering system; the truth map conversion
places it on the grid; the control is the truth plus survey noise. A fault changes only what the IFC stores (or, for
'blunder', the control), so the control always describes where the model really is.
"""
import math, random

import pyproj

US_FT = 1200.0 / 3937.0
INT_FT = 0.3048
TOL = 0.10                      # the skill's default horizontal tolerance, map units
DETECT = 5 * TOL                # planted faults move at least one control point this far (or are caught by the header)

# EPSG code -> neighbour group for the wrong-zone fault (same datum and unit, adjacent zones)
GROUPS = [
    [2227, 2228, 2229], [2276, 2277, 2278], [2285, 2286], [2231, 2232, 2233], [2246, 2247], [2283, 2284],
    [2222, 2223, 2224], [2269, 2270], [2252, 2253], [2280, 2281, 2282],
    [26910, 26911, 26912, 26913, 26914, 26915, 26916, 26917, 26918, 26919], [26943, 26944, 26945],
    [32610, 32611], [25832, 25833], [28355, 28356],
    [2236], [2263], [2272], [2249], [2256], [2273], [2265], [2240], [2241], [27700], [2056],
]
CODES = [c for g in GROUPS for c in g]
NEIGHBOURS = {c: [d for d in g if d != c] for g in GROUPS for c in g}
PROJECT_UNITS = [('m', 1.0), ('mm', 0.001), ('ft', INT_FT), ('ftUS', US_FT)]
FAULTS = ['foot', 'ground', 'rot_sign', 'rot90', 'swap', 'wrong_zone', 'missing_mc', 'blunder', 'vdatum', 'truenorth']
B64 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$'

_CRS = {}


def crs_info(code):
    if code not in _CRS:
        c = pyproj.CRS.from_epsg(code)
        _CRS[code] = dict(crs=c, name=c.name, unit_m=c.axis_info[0].unit_conversion_factor,
                          unit=c.axis_info[0].unit_name, bounds=c.area_of_use.bounds,
                          fwd=pyproj.Transformer.from_crs(4326, c, always_xy=True),
                          proj=pyproj.Proj(c), datum=c.geodetic_crs.name)
    return _CRS[code]


def map_unit_key(unit_m):
    if abs(unit_m - 1.0) < 1e-12:
        return 'm'
    return 'ftUS' if abs(unit_m - US_FT) < 1e-12 else 'ft'


def guid(r):
    return r.choice('0123') + ''.join(r.choice(B64) for _ in range(21))


def unit_vec(v):
    L = math.sqrt(sum(c * c for c in v))
    return [c / L for c in v]


def cross(a, b):
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]


def place_matrix(loc, axis, refdir):
    """Placement axes per IFC: z = Axis, x = RefDirection made orthogonal to z, y = z cross x."""
    z = unit_vec(axis) if axis else [0.0, 0.0, 1.0]
    r = refdir if refdir else [1.0, 0.0, 0.0]
    d = sum(r[i] * z[i] for i in range(3))
    x = unit_vec([r[i] - d * z[i] for i in range(3)])
    y = cross(z, x)
    return [[x[0], y[0], z[0], loc[0]], [x[1], y[1], z[1], loc[1]], [x[2], y[2], z[2], loc[2]], [0, 0, 0, 1.0]]


def mmul(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(4)) for j in range(4)] for i in range(4)]


def to_map(mc, x, y, z):
    e0, n0, h0, rot, s = mc
    t = math.radians(rot)
    return (e0 + s * (math.cos(t) * x - math.sin(t) * y), n0 + s * (math.sin(t) * x + math.cos(t) * y), h0 + s * z)


def dms(v):
    """Decimal degrees -> IfcCompoundPlaneAngleMeasure (deg, min, sec, millionths of a second), sign on every part."""
    sg = -1 if v < 0 else 1
    us = int(round(abs(v) * 3600e6))
    d, rem = divmod(us, 3600 * 10 ** 6)
    m, rem = divmod(rem, 60 * 10 ** 6)
    s, ms = divmod(rem, 10 ** 6)
    return tuple(sg * c for c in (d, m, s, ms))


# ---------------------------------------------------------------- model
def base_model(r, code=None, schema=None):
    """Random model parameters and the truth georeference."""
    m = {}
    m['schema'] = schema or ('IFC2X3' if r.random() < 0.3 else 'IFC4')
    m['epsg'] = code or r.choice(CODES)
    ci = crs_info(m['epsg'])
    m['map_unit_m'] = ci['unit_m']
    m['pu_name'], m['pu_m'] = r.choice(PROJECT_UNITS)
    w, s_, e, n = ci['bounds']
    lon = w + (e - w) * (0.2 + 0.6 * r.random())
    lat = s_ + (n - s_) * (0.2 + 0.6 * r.random())
    if m['epsg'] == 27700:                                  # keep British National Grid on land-ish
        lon, lat = -2.0 + r.uniform(-1, 1), 52.5 + r.uniform(-1, 1)
    if m['epsg'] == 2056:
        lon, lat = 7.4 + r.uniform(-0.8, 0.8), 46.8 + r.uniform(-0.3, 0.3)
    E0, N0 = ci['fwd'].transform(lon, lat)
    m['lon'], m['lat'] = lon, lat
    m['site_dms'] = (dms(lat), dms(lon))
    # IfcSite stores the lat/lon of its own origin; the truth E/N are that point projected
    m['site_ll'] = r.random() < 0.85
    H0 = r.uniform(0, 1500) / ci['unit_m']
    m['rot'] = r.uniform(-180, 180)
    m['S'] = m['pu_m'] / ci['unit_m']
    m['truth'] = (E0, N0, H0, m['rot'], m['S'])
    m['conv'] = ci['proj'].get_factors(lon, lat).meridian_convergence
    m['true_north'] = r.random() < 0.8
    m['tn_deg'] = -m['rot'] + m['conv']                    # true north from model +Y, ccw positive
    m['vdatum'] = r.choice(['NAVD88', 'NAVD88 (GEOID18)', 'NGVD29', 'Project datum', 'AHD', 'ODN', 'LN02'])
    m['extent_m'] = math.exp(r.uniform(math.log(10), math.log(300)))
    m['n_products'] = int(round(math.exp(r.uniform(math.log(5), math.log(500)))))
    m['n_control'] = r.randint(3, 20)
    m['sigma_h'] = (r.uniform(0.003, 0.009) if ci['unit_m'] == 1.0 else r.uniform(0.01, 0.03))
    m['sigma_v'] = m['sigma_h'] * 1.5
    m['mapunit_label'] = r.choice(['METRE', 'metre', 'm']) if ci['unit_m'] == 1.0 else (
        r.choice(['US survey foot', 'USSURVEYFOOT', 'ftUS', 'US Survey Feet']) if abs(ci['unit_m'] - US_FT) < 1e-12
        else r.choice(['FOOT', 'foot', 'ft', 'International Foot']))
    return m


def build_placements(r, m):
    """A placement tree: site -> building -> storeys -> products, with nested products, tilted axes and 2D
    placements. Returns list of dicts and the world matrices (truth, computed here)."""
    k = 1.0 / m['pu_m']                        # metres -> project units
    L = m['extent_m'] * k
    pl = []

    def add(parent, loc, axis=None, refdir=None, two_d=False):
        pl.append(dict(parent=parent, loc=loc, axis=axis, refdir=refdir, two_d=two_d))
        return len(pl) - 1

    site = add(None, [0.0, 0.0, 0.0])
    a = r.uniform(-math.pi, math.pi)
    bld = add(site, [r.uniform(-0.3, 0.3) * L, r.uniform(-0.3, 0.3) * L, 0.0], [0.0, 0.0, 1.0], [math.cos(a), math.sin(a), 0.0])
    storeys = []
    for j in range(r.randint(1, 4)):
        storeys.append(add(bld, [0.0, 0.0, j * 4.0 * k - 3.0 * k]))
    prods = []
    for i in range(m['n_products']):
        if prods and r.random() < 0.25:
            parent = r.choice(prods)
            span = 0.05 * L
        else:
            parent = r.choice(storeys)
            span = 0.5 * L
        loc = [r.uniform(-span, span), r.uniform(-span, span), r.uniform(-2, 6) * k]
        u = r.random()
        if u < 0.05:
            p = add(parent, loc[:2], None, [math.cos(r.uniform(0, 6.3)), math.sin(r.uniform(0, 6.3))], two_d=True)
        elif u < 0.15:                         # tilted, RefDirection not orthogonal to Axis (IFC projects it)
            ax = unit_vec([r.uniform(-1, 1), r.uniform(-1, 1), r.uniform(0.2, 1)])
            rd = unit_vec([r.uniform(-1, 1), r.uniform(-1, 1), r.uniform(-1, 1)])
            if abs(sum(ax[q] * rd[q] for q in range(3))) > 0.95:
                rd = [ax[1], -ax[0], 0.0] if abs(ax[2]) < 0.99 else [1.0, 0.0, 0.0]
            p = add(parent, loc, ax, rd)
        elif u < 0.25:
            p = add(parent, loc)                # Axis and RefDirection omitted
        else:
            t = r.uniform(-math.pi, math.pi)
            p = add(parent, loc, [0.0, 0.0, 1.0], [math.cos(t), math.sin(t), 0.0])
        prods.append(p)
    W = []
    for q in pl:
        M = place_matrix(q['loc'] + ([0.0] if q['two_d'] else []), None if q['two_d'] else q['axis'],
                         (q['refdir'] + [0.0]) if (q['two_d'] and q['refdir']) else q['refdir'])
        W.append(M if q['parent'] is None else mmul(W[q['parent']], M))
    return pl, W, site, bld, storeys, prods


def ifc_text(r, m, pl, site, bld, storeys, prods, georef, fname):
    """Serialise to STEP. georef = dict(e, n, h, xa, xo, s, crs_name, crs_desc, vdatum, map_unit) or None;
    tn_deg = TrueNorth angle or None."""
    x2 = m['schema'] == 'IFC2X3'
    L = []
    a = L.append
    nid = [100]

    def new(txt):
        i = nid[0]
        nid[0] += 1
        a('#%d=%s;' % (i, txt))
        return i

    def unit(key):
        if key == 'm':
            return new("IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)")
        if key == 'mm':
            return new("IFCSIUNIT(*,.LENGTHUNIT.,.MILLI.,.METRE.)")
        si = new("IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)")
        mwu = new("IFCMEASUREWITHUNIT(IFCLENGTHMEASURE(%r),#%d)" % (US_FT if key == 'ftUS' else INT_FT, si))
        de = new("IFCDIMENSIONALEXPONENTS(1,0,0,0,0,0,0)")
        return new("IFCCONVERSIONBASEDUNIT(#%d,.LENGTHUNIT.,'%s',#%d)" % (de, 'US survey foot' if key == 'ftUS' else 'FOOT', mwu))

    pu = unit(m['pu_name'])
    ang = new("IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.)")
    ua = new("IFCUNITASSIGNMENT((#%d,#%d))" % (pu, ang))
    o = new("IFCCARTESIANPOINT((0.,0.,0.))")
    wcs = new("IFCAXIS2PLACEMENT3D(#%d,$,$)" % o)
    tn = m.get('tn_store')
    tnid = new("IFCDIRECTION((%r,%r))" % (-math.sin(math.radians(tn)), math.cos(math.radians(tn)))) if tn is not None else None
    ctx = new("IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#%d,%s)" % (wcs, ('#%d' % tnid) if tnid else '$'))
    proj = new("IFCPROJECT('%s',$,'Generated model',$,$,$,$,(#%d),#%d)" % (guid(r), ctx, ua))
    if georef and not x2:
        mu = unit(georef['map_unit'])
        crs = new("IFCPROJECTEDCRS('%s','%s','%s',%s,$,$,#%d)" % (
            georef['crs_name'], georef['crs_desc'], georef['datum'], ("'%s'" % georef['vdatum']) if georef['vdatum'] else '$', mu))
        new("IFCMAPCONVERSION(#%d,#%d,%r,%r,%r,%r,%r,%r)" % (ctx, crs, georef['e'], georef['n'], georef['h'],
                                                           georef['xa'], georef['xo'], georef['s']))
    pids = []
    for q in pl:
        if q['two_d']:
            pt = new("IFCCARTESIANPOINT((%r,%r))" % tuple(q['loc']))
            rd = new("IFCDIRECTION((%r,%r))" % tuple(q['refdir'])) if q['refdir'] else None
            ap = new("IFCAXIS2PLACEMENT2D(#%d,%s)" % (pt, ('#%d' % rd) if rd else '$'))
        else:
            pt = new("IFCCARTESIANPOINT((%r,%r,%r))" % tuple(q['loc']))
            ax = new("IFCDIRECTION((%r,%r,%r))" % tuple(q['axis'])) if q['axis'] else None
            rd = new("IFCDIRECTION((%r,%r,%r))" % tuple(q['refdir'])) if q['refdir'] else None
            ap = new("IFCAXIS2PLACEMENT3D(#%d,%s,%s)" % (pt, ('#%d' % ax) if ax else '$', ('#%d' % rd) if rd else '$'))
        pids.append(new("IFCLOCALPLACEMENT(%s,#%d)" % (('#%d' % pids[q['parent']]) if q['parent'] is not None else '$', ap)))
    lat, lon = m['site_dms']
    ll = ('(%d,%d,%d,%d)' % lat, '(%d,%d,%d,%d)' % lon) if m['site_ll'] else ('$', '$')
    sid = new("IFCSITE('%s',$,'Site',$,$,#%d,$,$,.ELEMENT.,%s,%s,%r,$,$)" % (guid(r), pids[site], ll[0], ll[1], 0.0))
    bid = new("IFCBUILDING('%s',$,'Building',$,$,#%d,$,$,.ELEMENT.,$,$,$)" % (guid(r), pids[bld]))
    sts = [new("IFCBUILDINGSTOREY('%s',$,'Level %d',$,$,#%d,$,$,.ELEMENT.,%r)" % (guid(r), j, pids[s], 0.0))
           for j, s in enumerate(storeys)]
    new("IFCRELAGGREGATES('%s',$,$,$,#%d,(#%d))" % (guid(r), proj, sid))
    new("IFCRELAGGREGATES('%s',$,$,$,#%d,(#%d))" % (guid(r), sid, bid))
    new("IFCRELAGGREGATES('%s',$,$,$,#%d,(%s))" % (guid(r), bid, ','.join('#%d' % s for s in sts)))
    classes = (['IFCBUILDINGELEMENTPROXY', 'IFCCOLUMN', 'IFCFLOWTERMINAL'] if x2 else
               ['IFCBUILDINGELEMENTPROXY', 'IFCPUMP', 'IFCVALVE', 'IFCCOLUMN'])
    els = []
    for i, p in enumerate(prods):
        c = r.choice(classes)
        tail = {'IFCBUILDINGELEMENTPROXY': ',$', 'IFCCOLUMN': '' if x2 else ',.NOTDEFINED.',
                'IFCFLOWTERMINAL': '', 'IFCPUMP': ',.NOTDEFINED.', 'IFCVALVE': ',.NOTDEFINED.'}[c]
        els.append(new("%s('%s',$,'Element %d',$,$,#%d,$,'T-%d'%s)" % (c, guid(r), i, pids[p], i, tail)))
    new("IFCRELCONTAINEDINSPATIALSTRUCTURE('%s',$,$,$,(%s),#%d)" % (guid(r), ','.join('#%d' % e for e in els), sts[0]))
    if georef and x2:
        def sv(name, typ, v):
            if v is None:
                return None
            val = ("%s('%s')" % (typ, v)) if typ == 'IFCLABEL' else ('%s(%r)' % (typ, float(v)))
            return new("IFCPROPERTYSINGLEVALUE('%s',$,%s,$)" % (name, val))
        mc = [sv('Eastings', 'IFCLENGTHMEASURE', georef['e']), sv('Northings', 'IFCLENGTHMEASURE', georef['n']),
              sv('OrthogonalHeight', 'IFCLENGTHMEASURE', georef['h']), sv('XAxisAbscissa', 'IFCREAL', georef['xa']),
              sv('XAxisOrdinate', 'IFCREAL', georef['xo']), sv('Scale', 'IFCREAL', georef['s'])]
        ps1 = new("IFCPROPERTYSET('%s',$,'ePSet_MapConversion',$,(%s))" % (guid(r), ','.join('#%d' % i for i in mc if i)))
        pc = [sv('Name', 'IFCLABEL', georef['crs_name']), sv('Description', 'IFCLABEL', georef['crs_desc']),
              sv('GeodeticDatum', 'IFCLABEL', georef['datum']), sv('VerticalDatum', 'IFCLABEL', georef['vdatum']),
              sv('MapUnit', 'IFCLABEL', georef['map_unit_label'])]
        ps2 = new("IFCPROPERTYSET('%s',$,'ePSet_ProjectedCRS',$,(%s))" % (guid(r), ','.join('#%d' % i for i in pc if i)))
        new("IFCRELDEFINESBYPROPERTIES('%s',$,$,$,(#%d),#%d)" % (guid(r), sid, ps1))
        new("IFCRELDEFINESBYPROPERTIES('%s',$,$,$,(#%d),#%d)" % (guid(r), sid, ps2))
    head = ("ISO-10303-21;\nHEADER;\nFILE_DESCRIPTION(('ViewDefinition [ReferenceView]'),'2;1');\n"
            "FILE_NAME('%s','2026-12-17T00:00:00',('generated'),('generated'),'','','');\n"
            "FILE_SCHEMA(('%s'));\nENDSEC;\nDATA;\n") % (fname, 'IFC2X3' if x2 else 'IFC4')
    return head + '\n'.join(L) + "\nENDSEC;\nEND-ISO-10303-21;\n", els


def control_points(r, m, W, prods, mc_truth):
    """n control points: product origins (by tag or by model x,y,z) and free model points, truth + noise."""
    k = 1.0 / m['pu_m']
    L = m['extent_m'] * k
    n = m['n_control']
    pick = r.sample(range(len(prods)), min(n, len(prods)))
    pts = []
    for j in range(n):
        if j < len(pick) and r.random() < 0.7:
            i = pick[j]
            M = W[prods[i]]
            x, y, z = M[0][3], M[1][3], M[2][3]
            pts.append(dict(id='CP-%d' % (j + 1), tag='T-%d' % i if r.random() < 0.5 else '', x=x, y=y, z=z))
        else:
            pts.append(dict(id='CP-%d' % (j + 1), tag='', x=r.uniform(-0.5, 0.5) * L, y=r.uniform(-0.5, 0.5) * L,
                            z=r.uniform(-1, 4) * k))
    for p in pts:
        e, n_, h = to_map(mc_truth, p['x'], p['y'], p['z'])
        p['ne'], p['nn'], p['nh'] = r.gauss(0, m['sigma_h']), r.gauss(0, m['sigma_h']), r.gauss(0, m['sigma_v'])
        p['e'], p['n'], p['h'] = e + p['ne'], n_ + p['nn'], h + p['nh']
    return pts


def control_csv(pts):
    rows = ['id,tag,x,y,z,e,n,elev']
    for p in pts:
        if p['tag']:
            rows.append('%s,%s,,,,%.4f,%.4f,%.4f' % (p['id'], p['tag'], p['e'], p['n'], p['h']))
        else:
            rows.append('%s,,%.6f,%.6f,%.6f,%.4f,%.4f,%.4f' % (p['id'], p['x'], p['y'], p['z'], p['e'], p['n'], p['h']))
    return '\n'.join(rows) + '\n'


def max_move(pts, mc_a, mc_b):
    return max(math.hypot(*(u - v for u, v in zip(to_map(mc_a, p['x'], p['y'], p['z'])[:2],
                                                      to_map(mc_b, p['x'], p['y'], p['z'])[:2]))) for p in pts)


# ---------------------------------------------------------------- faults
def angdiff(a, b):
    return (a - b + 180) % 360 - 180


def make_case(seed, i, kind):
    r = random.Random('%s-%d-%s' % (seed, i, kind))
    code = None
    if kind == 'foot':
        code = r.choice([c for c in CODES if crs_info(c)['unit_m'] != 1.0])
    elif kind == 'wrong_zone':
        code = r.choice([c for c in CODES if NEIGHBOURS[c]])
    m = base_model(r, code)
    meta = dict(kind=kind, variant='', schema=m['schema'], epsg=m['epsg'], project_unit=m['pu_name'],
                n_products=m['n_products'], n_control=m['n_control'], site_ll=m['site_ll'], rot=m['rot'],
                sigma_h=m['sigma_h'])
    E0, N0, H0, rot, S = m['truth']
    store = dict(e=E0, n=N0, h=H0, rot=rot, s=S, epsg=m['epsg'], vdatum=m['vdatum'], georef=True)
    m['tn_store'] = m['tn_deg'] if m['true_north'] else None
    um = m['map_unit_m']
    blunders = {}
    if kind == 'blunder':
        m['n_control'] = max(m['n_control'], 5)
        meta['n_control'] = m['n_control']
    pl, W, site, bld, storeys, prods = build_placements(r, m)
    pts = control_points(r, m, W, prods, m['truth'])
    for _ in range(200):          # resample until the planted fault is unambiguous and large enough to matter
        ok = True
        if kind == 'foot':
            k = (US_FT / INT_FT) if abs(um - US_FT) < 1e-12 else (INT_FT / US_FT)
            v = r.choice(['both', 'origin', 'scale'])
            meta['variant'] = v
            if v in ('both', 'origin'):
                store['e'], store['n'] = E0 * k, N0 * k
                ok = math.hypot(E0, N0) * abs(k - 1) > DETECT
            if v in ('both', 'scale'):
                store['s'] = m['pu_m'] / (INT_FT if abs(um - US_FT) < 1e-12 else US_FT)
        elif kind == 'ground':
            v = r.choice(['spurious', 'folded'])
            meta['variant'] = v
            ppm = r.choice([-1, 1]) * r.uniform(30, 1000)
            meta['ppm'] = ppm
            store['s'] = S * (1 + ppm * 1e-6)
            if v == 'folded':      # model drawn at ground distances; the factor in Scale brings it to grid
                pts = control_points(random.Random(r.random()), m, W, prods, (E0, N0, H0, rot, store['s']))
        elif kind == 'rot_sign':
            store['rot'] = -rot
            d = abs(angdiff(store['rot'], rot)) % 90
            ok = min(d, 90 - d) > 2 and max_move(pts, m['truth'], (E0, N0, H0, store['rot'], S)) > DETECT
        elif kind == 'rot90':
            off = r.choice([90, -90, 90, -90, 180])
            meta['variant'] = str(off)
            store['rot'] = angdiff(rot + off, 0)
            ok = abs(angdiff(store['rot'], -rot)) > 2 and max_move(pts, m['truth'], (E0, N0, H0, store['rot'], S)) > DETECT
        elif kind == 'swap':
            store['e'], store['n'] = N0, E0
            ok = abs(E0 - N0) > 100 * TOL
        elif kind == 'wrong_zone':
            store['epsg'] = r.choice(NEIGHBOURS[m['epsg']])
            meta['stated_epsg'] = store['epsg']
        elif kind == 'missing_mc':
            store['georef'] = False
        elif kind == 'blunder':
            n = len(pts)
            nb = r.randint(1, 1 if n < 8 else (2 if n < 12 else 3))
            big = 1.0 if um == 1.0 else 3.0
            blunders = {}
            for p in r.sample(pts, nb):
                mag = r.uniform(0.2, 3.0) * big
                t = r.choice([0, 90, 180, 270, r.uniform(0, 360)])
                blunders[p['id']] = (mag * math.cos(math.radians(t)), mag * math.sin(math.radians(t)))
            meta['blunders'] = sorted(blunders)
            meta['blunder_sizes'] = {k: math.hypot(*v) for k, v in blunders.items()}
        elif kind == 'vdatum':
            store['vdatum'] = None
        elif kind == 'truenorth':
            v = r.choice(['random', 'sign', 'no_convergence'])
            if v == 'sign' and abs(angdiff(rot + m['conv'], -rot + m['conv'])) < 2:
                v = 'random'
            if v == 'no_convergence' and abs(m['conv']) < 0.1:
                v = 'random'
            meta['variant'] = v
            m['tn_store'] = {'random': m['tn_deg'] + r.choice([-1, 1]) * r.uniform(2, 180),
                             'sign': rot + m['conv'], 'no_convergence': -rot}[v]
        if ok:
            break
        # resample the rotation (and placement of the site within its zone) and try again
        m2 = base_model(random.Random(r.random()), m['epsg'], m['schema'])
        for key in ('rot', 'truth', 'S', 'lon', 'lat', 'site_dms', 'conv', 'tn_deg'):
            if key in ('S',):
                continue
            m[key] = m2[key]
        E0, N0, H0, rot, _ = m['truth'] = (m2['truth'][0], m2['truth'][1], m2['truth'][2], m2['rot'], S)
        store = dict(e=E0, n=N0, h=H0, rot=rot, s=S, epsg=m['epsg'], vdatum=m['vdatum'], georef=True)
        m['tn_store'] = m['tn_deg'] if m['true_north'] else None
        meta['rot'] = rot
        pts = control_points(r, m, W, prods, m['truth'])
    else:
        raise RuntimeError('could not plant %s' % kind)
    for p in pts:
        if p['id'] in blunders:
            p['e'] += blunders[p['id']][0]
            p['n'] += blunders[p['id']][1]
    georef = None
    if store['georef']:
        ci = crs_info(store['epsg'])
        t = math.radians(store['rot'])
        georef = dict(e=store['e'], n=store['n'], h=store['h'], xa=math.cos(t), xo=math.sin(t), s=store['s'],
                      crs_name='EPSG:%d' % store['epsg'], crs_desc=ci['name'], datum=ci['datum'], vdatum=store['vdatum'],
                      map_unit=map_unit_key(ci['unit_m']), map_unit_label=m['mapunit_label'])
    fname = 'case-%s-%05d.ifc' % (kind, i)
    txt, els = ifc_text(r, m, pl, site, bld, storeys, prods, georef, fname)
    meta['true_epsg'] = m['epsg']
    meta['map_unit'] = map_unit_key(m['map_unit_m'])
    meta['noise_rms_h'] = math.sqrt(sum(p['ne'] ** 2 + p['nn'] ** 2 for p in pts if p['id'] not in blunders) /
                                    max(1, sum(1 for p in pts if p['id'] not in blunders)))
    meta['truth'] = dict(lat=m['lat'], lon=m['lon'], e=E0, n=N0, h=H0, rot=rot, s=S, conv=m['conv'])
    return dict(ifc=txt, control=control_csv(pts), meta=meta, fname=fname)
