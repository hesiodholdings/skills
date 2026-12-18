"""Builds the invented Example Creek pump station samples. Standard library only. Usage: python3 make_samples.py

example-creek.ifc           correct IFC4 georeference (EPSG:2228, US survey feet, rotation 12.5 deg, TrueNorth set)
example-creek-foot.ifc      planted: false origin and Scale converted with the international foot (about 13 ft shift)
example-creek-rotation.ifc  planted: XAxisOrdinate with the wrong sign (rotation -12.5 instead of +12.5)
example-creek-local.ifc     no georeference at all (local coordinates only)
example-creek-swap.ifc      planted: Eastings and Northings exchanged
example-creek-zone.ifc      planted: correct zone 4 coordinates under the CRS name of zone 5 (EPSG:2229)
example-creek-2x3.ifc       IFC2x3 with ePSet_MapConversion / ePSet_ProjectedCRS (MapUnit 'ftUS'), XAxisOrdinate sign
control.csv                 6 surveyed points (4 corners, 2 tagged elements), one with a planted 2.00 ft blunder
control-2.csv               the same points with two planted blunders (CP-3 north 2.00 ft, CP-1 east -1.50 ft)

The site, the coordinates and the survey are invented.
"""
import math, os

HERE = os.path.dirname(os.path.abspath(__file__))
US_FT = 1200.0 / 3937.0
INT_FT = 0.3048
E0, N0, H0 = 6512340.25, 2174880.60, 312.50   # ftUS, NAD83 / California zone 4 (ftUS); height on NAVD88 (invented)
ROT = 12.5
CONV = -0.10051258     # PROJ meridian convergence at the origin (deg); true north is 0.1005 deg clockwise of grid north
S = 1.0 / US_FT        # project metres -> map US survey feet


def step(mapconv, fname='model.ifc', crs=('EPSG:2228', 'NAD83 / California zone 4 (ftUS)'), schema='IFC4'):
    th = math.radians(ROT)
    tn = math.radians(-ROT + CONV)
    L = []
    a = L.append
    a("#1=IFCPROJECT('2O2Fr$t4X7Zf8NOew3FLOH',$,'Example Creek Pump Station',$,$,$,$,(#20),#10);")
    a("#2=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);")
    a("#3=IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.);")
    a("#10=IFCUNITASSIGNMENT((#2,#3));")
    a("#11=IFCCARTESIANPOINT((0.,0.,0.));")
    a("#12=IFCDIRECTION((0.,0.,1.));")
    a("#13=IFCDIRECTION((1.,0.,0.));")
    a("#14=IFCAXIS2PLACEMENT3D(#11,#12,#13);")
    a("#15=IFCDIRECTION((%r,%r));" % (-math.sin(tn), math.cos(tn)))
    a("#20=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#14,#15);")
    x2 = schema == 'IFC2X3'
    if mapconv and x2:
        e, n, h, xa, xo, s = mapconv
        props = [('Eastings', 'IFCLENGTHMEASURE', e), ('Northings', 'IFCLENGTHMEASURE', n),
                 ('OrthogonalHeight', 'IFCLENGTHMEASURE', h), ('XAxisAbscissa', 'IFCREAL', xa),
                 ('XAxisOrdinate', 'IFCREAL', xo), ('Scale', 'IFCREAL', s)]
        for j, (pn, ty, v) in enumerate(props):
            a("#%d=IFCPROPERTYSINGLEVALUE('%s',$,%s(%r),$);" % (300 + j, pn, ty, v))
        a("#310=IFCPROPERTYSET('1H3m5aP0n9hO8xXz3Kq1Va',$,'ePSet_MapConversion',$,(%s));" % ','.join('#%d' % (300 + j) for j in range(6)))
        for j, (pn, v) in enumerate([('Name', crs[0]), ('Description', crs[1]), ('GeodeticDatum', 'NAD83'),
                                     ('VerticalDatum', 'NAVD88'), ('MapUnit', 'ftUS')]):
            a("#%d=IFCPROPERTYSINGLEVALUE('%s',$,IFCLABEL('%s'),$);" % (320 + j, pn, v))
        a("#330=IFCPROPERTYSET('1H3m5aP0n9hO8xXz3Kq1Vb',$,'ePSet_ProjectedCRS',$,(#320,#321,#322,#323,#324));")
        a("#331=IFCRELDEFINESBYPROPERTIES('1H3m5aP0n9hO8xXz3Kq1Vc',$,$,$,(#41),#310);")
        a("#332=IFCRELDEFINESBYPROPERTIES('1H3m5aP0n9hO8xXz3Kq1Vd',$,$,$,(#41),#330);")
    elif mapconv:
        e, n, h, xa, xo, s = mapconv
        a("#30=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);")
        a("#31=IFCMEASUREWITHUNIT(IFCLENGTHMEASURE(%r),#30);" % US_FT)
        a("#32=IFCDIMENSIONALEXPONENTS(1,0,0,0,0,0,0);")
        a("#33=IFCCONVERSIONBASEDUNIT(#32,.LENGTHUNIT.,'US survey foot',#31);")
        a("#34=IFCPROJECTEDCRS('%s','%s','NAD83','NAVD88',$,$,#33);" % crs)
        a("#35=IFCMAPCONVERSION(#20,#34,%r,%r,%r,%r,%r,%r);" % (e, n, h, xa, xo, s))
    # site at origin; building offset and turned 30 deg; elements placed in the building
    a("#40=IFCLOCALPLACEMENT($,#14);")
    a("#41=IFCSITE('0YvctVUKr0kugbFTf53O9L',$,'Example Creek site',$,$,#40,$,$,.ELEMENT.,(36,48,4,787900),(-119,-10,-6,522600),$,$,$);")
    a("#42=IFCCARTESIANPOINT((10.,5.,0.));")
    a("#43=IFCDIRECTION((%r,%r,0.));" % (math.cos(math.radians(30)), math.sin(math.radians(30))))
    a("#44=IFCAXIS2PLACEMENT3D(#42,#12,#43);")
    a("#45=IFCLOCALPLACEMENT(#40,#44);")
    a("#46=IFCBUILDING('1kTvXnbbzCWw8lcMd1dR4o',$,'Pump station',$,$,#45,$,$,.ELEMENT.,$,$,$);")
    a("#47=IFCRELAGGREGATES('3x3GxOO5H1yfXo$lT9cC8V',$,$,$,#1,(#41));")
    a("#48=IFCRELAGGREGATES('1t0vbHKfD0nuzYhmpOJMFU',$,$,$,#41,(#46));")
    els = [('IFCBUILDINGELEMENTPROXY', '3vB2YO$MQX8e1H4DRB4v7j', 'Wet well', 'WW-1', (6., 4., -6.)),
           ('IFCPUMP', '0hHsWj$MP0bhTQbx3Rc0VY', 'Submersible pump', 'P-101', (4., 2., -5.5)),
           ('IFCPUMP', '0hHsWj$MP0bhTQbx3Rc0VZ', 'Submersible pump', 'P-102', (4., 5., -5.5)),
           ('IFCVALVE', '2Q0u6vLqz2DPg1Gq4mJ3pT', 'Discharge check valve', 'V-201', (9., 3.5, 0.6))]
    i, rel = 60, []
    for cls, gid, name, tag, (x, y, z) in els:
        a("#%d=IFCCARTESIANPOINT((%r,%r,%r));" % (i, x, y, z))
        a("#%d=IFCAXIS2PLACEMENT3D(#%d,$,$);" % (i + 1, i))
        a("#%d=IFCLOCALPLACEMENT(#45,#%d);" % (i + 2, i + 1))
        pre = '.NOTDEFINED.' if cls != 'IFCBUILDINGELEMENTPROXY' else '$'
        if x2 and cls != 'IFCBUILDINGELEMENTPROXY':      # IFC2x3: no IfcPump / IfcValve, no PredefinedType
            cls = {'IFCPUMP': 'IFCFLOWMOVINGDEVICE', 'IFCVALVE': 'IFCFLOWCONTROLLER'}[cls]
            a("#%d=%s('%s',$,'%s',$,$,#%d,$,'%s');" % (i + 3, cls, gid, name, i + 2, tag))
            rel.append('#%d' % (i + 3))
            i += 4
            continue
        a("#%d=%s('%s',$,'%s',$,$,#%d,$,'%s',%s);" % (i + 3, cls, gid, name, i + 2, tag, pre))
        rel.append('#%d' % (i + 3))
        i += 4
    a("#%d=IFCRELCONTAINEDINSPATIALSTRUCTURE('0Lq2E7tNz1Qwn5bJXyV9Rr',$,$,$,(%s),#46);" % (i, ','.join(rel)))
    head = ("ISO-10303-21;\nHEADER;\nFILE_DESCRIPTION(('ViewDefinition [ReferenceView]'),'2;1');\n"
            "FILE_NAME('%s','2026-12-17T00:00:00',('Hesiod'),('Hesiod'),'','','');\n"
            "FILE_SCHEMA(('%s'));\nENDSEC;\nDATA;\n") % (fname, schema)
    return head + '\n'.join(L) + "\nENDSEC;\nEND-ISO-10303-21;\n"


def world_points():
    """Model coordinates of the survey points: four building corners and two element origins."""
    c, s = math.cos(math.radians(30)), math.sin(math.radians(30))
    def bld(x, y, z):
        return (10 + c * x - s * y, 5 + s * x + c * y, z)
    return [('CP-1', bld(0, 0, 0)), ('CP-2', bld(12, 0, 0)), ('CP-3', bld(12, 8, 0)), ('CP-4', bld(0, 8, 0)),
            ('P-101', bld(4, 2, -5.5)), ('V-201', bld(9, 3.5, 0.6))]


def to_map(x, y, z, e0=E0, n0=N0, h0=H0, rot=ROT, s=S):
    t = math.radians(rot)
    return (e0 + s * (math.cos(t) * x - math.sin(t) * y), n0 + s * (math.sin(t) * x + math.cos(t) * y), h0 + s * z)


def main():
    th = math.radians(ROT)
    good = (E0, N0, H0, math.cos(th), math.sin(th), S)
    k = US_FT / INT_FT
    files = {
        'example-creek.ifc': good,
        'example-creek-foot.ifc': (E0 * k, N0 * k, H0, math.cos(th), math.sin(th), 1.0 / INT_FT),
        'example-creek-rotation.ifc': (E0, N0, H0, math.cos(th), -math.sin(th), S),
        'example-creek-local.ifc': None,
    }
    for name, mc in files.items():
        open(os.path.join(HERE, name), 'w').write(step(mc, name))
    open(os.path.join(HERE, 'example-creek-swap.ifc'), 'w').write(
        step((N0, E0, H0, math.cos(th), math.sin(th), S), 'example-creek-swap.ifc'))
    open(os.path.join(HERE, 'example-creek-zone.ifc'), 'w').write(
        step(good, 'example-creek-zone.ifc', ('EPSG:2229', 'NAD83 / California zone 5 (ftUS)')))
    open(os.path.join(HERE, 'example-creek-2x3.ifc'), 'w').write(
        step((E0, N0, H0, math.cos(th), -math.sin(th), S), 'example-creek-2x3.ifc', schema='IFC2X3'))
    files.update({'example-creek-swap.ifc': 1, 'example-creek-zone.ifc': 1, 'example-creek-2x3.ifc': 1})
    noise = [(0.012, -0.008, 0.01), (-0.015, 0.011, -0.006), (0.006, 0.014, 0.004), (-0.009, -0.013, -0.011),
             (0.004, 0.003, 0.008), (-0.006, 0.009, 0.0)]
    for fname, plant in (('control.csv', {'CP-3': (0.0, 2.00)}), ('control-2.csv', {'CP-3': (0.0, 2.00), 'CP-1': (-1.50, 0.0)})):
        rows = ['id,tag,x,y,z,e,n,elev']
        for (pid, (x, y, z)), (de, dn, dh) in zip(world_points(), noise):
            e, n, h = to_map(x, y, z)
            e, n, h = e + de, n + dn, h + dh
            if pid in plant:   # planted blunders: a transposed digit in the field book
                e, n = e + plant[pid][0], n + plant[pid][1]
            if pid in ('P-101', 'V-201'):
                rows.append('%s,%s,,,,%.3f,%.3f,%.3f' % (pid, pid, e, n, h))
            else:
                rows.append('%s,,%.4f,%.4f,%.4f,%.3f,%.3f,%.3f' % (pid, x, y, z, e, n, h))
        open(os.path.join(HERE, fname), 'w').write('\n'.join(rows) + '\n')
    print('wrote', ', '.join(list(files) + ['control.csv', 'control-2.csv']))


if __name__ == '__main__':
    main()
