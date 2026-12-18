#!/usr/bin/env python3
"""Volume test: generate clean models and planted faults, run the skill on each, score the result.

    python3 tests/volume/run.py [--seed 1217] [--clean 2000] [--per-fault 1000] [--out DIR] [--jobs N]

Needs pyproj (the generator places sites on real grids, and the skill's zone, site and TrueNorth checks use it).
For every case: `check` (diagnosis), then for the fault classes `fit` can repair, `fit --write` and `check` on the
written copy. Results go to OUT/results.jsonl and OUT/summary.json; failing cases are kept in OUT/fail/.
"""
import argparse, contextlib, io, json, math, os, shutil, sys, tempfile, time
from multiprocessing import Pool

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, '..', '..', 'scripts'))
import gen      # noqa: E402
import georef   # noqa: E402

FIT_CLASSES = {'foot', 'ground', 'rot_sign', 'rot90', 'swap', 'wrong_zone', 'missing_mc', 'blunder'}


def run_cli(argv):
    """Run georef.py in-process with these arguments; returns (exit code, stdout, stderr text)."""
    out, err = io.StringIO(), io.StringIO()
    old = sys.argv
    sys.argv = ['georef.py'] + argv
    code = 0
    try:
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            georef.main()
    except SystemExit as e:
        code = e.code if isinstance(e.code, int) else (0 if e.code is None else 2)
        if isinstance(e.code, str):
            err.write(e.code)
    except Exception as e:  # a crash is a failure of the skill, recorded as such
        code = 3
        err.write('%s: %s' % (type(e).__name__, e))
    finally:
        sys.argv = old
    return code, out.getvalue(), err.getvalue()


def has(fnd, words, levels=('error', 'warn')):
    return [t for l, t in fnd if l in levels and any(w in t for w in words)]


def signatures(fnd, meta):
    """Which fault classes the findings name."""
    s = {}
    s['foot'] = bool(has(fnd, ['US survey foot / international foot', 'converted with the wrong foot']))
    s['ground'] = bool(has(fnd, ['grid-to-ground']))
    s['rot_sign'] = bool(has(fnd, ['XAxisOrdinate has the wrong sign']))
    s['rot90'] = bool(has(fnd, ['right-angle error']))
    s['swap'] = bool(has(fnd, ['Eastings and Northings are swapped']))
    zone = has(fnd, ['names the wrong zone'])
    s['wrong_zone'] = bool(zone)
    s['zone_named'] = [t for t in zone if 'EPSG:%d' % meta['true_epsg'] in t]
    s['missing_mc'] = bool(has(fnd, ['No map conversion', 'No georeference at all']))
    s['blunder_ids'] = sorted(t.split()[1] for t in has(fnd, ['does not fit the others']))
    s['blunder'] = bool(s['blunder_ids'])
    s['vdatum'] = bool(has(fnd, ['No vertical datum']))
    s['truenorth'] = bool(has(fnd, ['TrueNorth']))
    return s


CLASS_KEYS = ['foot', 'ground', 'rot_sign', 'rot90', 'swap', 'wrong_zone', 'missing_mc', 'blunder', 'vdatum', 'truenorth']
# a fault that changes the stored rotation or the zone also, correctly, puts TrueNorth out of step with it
ALLOWED = {'rot_sign': {'truenorth'}, 'rot90': {'truenorth'}, 'wrong_zone': {'truenorth'}, 'swap': {'truenorth'}}


def correct(kind, meta, s):
    if kind == 'wrong_zone':
        return bool(s['zone_named'])
    if kind == 'blunder':
        return s['blunder_ids'] == meta['blunders']
    return s[kind]


def one(job):
    seed, kind, i, outdir = job
    t0 = time.time()
    case = gen.make_case(seed, i, kind)
    meta = case['meta']
    d = tempfile.mkdtemp(prefix='gv-')
    mp, cp = os.path.join(d, case['fname']), os.path.join(d, 'control.csv')
    open(mp, 'w').write(case['ifc'])
    open(cp, 'w').write(case['control'])
    res = dict(kind=kind, i=i, meta=meta)
    code, out, err = run_cli(['check', mp, '--control', cp, '--json', os.path.join(d, 'c.json')])
    res['check_exit'] = code
    if code == 3 or not os.path.exists(os.path.join(d, 'c.json')):
        res['crash'] = err or 'no json'
        fnd = []
    else:
        cj = json.load(open(os.path.join(d, 'c.json')))
        fnd = [(x['level'], x['text']) for x in cj['findings']]
    res['findings'] = fnd
    s = signatures(fnd, meta)
    res['sig'] = s
    res['errors'] = sum(1 for l, _ in fnd if l == 'error')
    res['warns'] = sum(1 for l, _ in fnd if l == 'warn')
    if kind == 'clean':
        res['false_alarm'] = bool(res['errors'] or res['warns']) or 'crash' in res
        res['ok'] = not res['false_alarm']
    else:
        res['correct'] = correct(kind, meta, s)
        res['detected'] = bool(res['errors'] or res['warns'])
        res['off_target'] = sorted(k for k in CLASS_KEYS if s[k] and k != kind and k not in ALLOWED.get(kind, ()))
        res['ok'] = res['correct'] and not res['off_target']
        applicable = kind in FIT_CLASSES and not (kind == 'ground' and meta['variant'] == 'folded')
        if applicable:
            argv = ['fit', mp, '--control', cp, '--write', os.path.join(d, 'fixed.ifc'), '--json', os.path.join(d, 'f.json')]
            if kind == 'missing_mc':
                argv += ['--crs', 'EPSG:%d' % meta['true_epsg'], '--map-unit', meta['map_unit']]
            if kind == 'wrong_zone':
                argv += ['--crs', 'EPSG:%d' % meta['true_epsg']]
            code, out, err = run_cli(argv)
            res['fit_exit'] = code
            fx = os.path.join(d, 'fixed.ifc')
            if not os.path.exists(fx):
                res['fit_ok'] = False
                res['fit_err'] = (err or out)[-400:]
            else:
                code, out, err = run_cli(['check', fx, '--control', cp, '--json', os.path.join(d, 'c2.json')])
                if not os.path.exists(os.path.join(d, 'c2.json')):
                    res['fit_ok'] = False
                    res['fit_err'] = err[-400:]
                else:
                    c2 = json.load(open(os.path.join(d, 'c2.json')))
                    f2 = [(x['level'], x['text']) for x in c2['findings']]
                    bl = set(meta.get('blunders') or [])
                    pts = [p for p in c2.get('points', []) if 'dHz' in p and p['id'] not in bl]
                    rms = math.sqrt(sum(p['dHz'] ** 2 for p in pts) / len(pts)) if pts else None
                    res['fixed_rms'] = rms
                    res['fixed_errors'] = [t for l, t in f2 if l == 'error']
                    limit = 1.5 * meta['noise_rms_h'] + 0.002
                    res['fit_ok'] = (not res['fixed_errors']) and rms is not None and rms <= limit
                    res['fixed_rms_over_noise'] = rms / meta['noise_rms_h'] if rms is not None else None
            res['ok'] = res['ok'] and res['fit_ok']
    if not res['ok'] and outdir:
        fd = os.path.join(outdir, 'fail', kind)
        os.makedirs(fd, exist_ok=True)
        if len(os.listdir(fd)) < 60:
            shutil.copy(mp, fd)
            shutil.copy(cp, os.path.join(fd, case['fname'] + '.control.csv'))
    res['sec'] = time.time() - t0
    res['ifc_bytes'] = len(case['ifc'])
    shutil.rmtree(d, ignore_errors=True)
    return res


def summarise(rows, args, wall):
    S = {'seed': args.seed, 'wall_seconds': round(wall, 1), 'cases': len(rows),
         'ifc_files_generated': len(rows), 'products_total': sum(r['meta']['n_products'] for r in rows),
         'control_points_total': sum(r['meta']['n_control'] for r in rows),
         'schemas': {}, 'crashes': sum(1 for r in rows if 'crash' in r), 'classes': {}}
    for r in rows:
        S['schemas'][r['meta']['schema']] = S['schemas'].get(r['meta']['schema'], 0) + 1
    S['epsg_codes'] = len({r['meta']['true_epsg'] for r in rows})
    S['project_units'] = sorted({r['meta']['project_unit'] for r in rows})
    clean = [r for r in rows if r['kind'] == 'clean']
    S['clean'] = dict(n=len(clean), false_alarms=sum(r['false_alarm'] for r in clean),
                      examples=[t for r in clean if r['false_alarm'] for l, t in r['findings'] if l in ('error', 'warn')][:10])
    for k in gen.FAULTS:
        rs = [r for r in rows if r['kind'] == k]
        fit = [r for r in rs if 'fit_ok' in r]
        c = dict(n=len(rs), named=sum(r['correct'] for r in rs), detected=sum(r['detected'] for r in rs),
                 off_target=sum(bool(r['off_target']) for r in rs),
                 off_target_kinds=sorted({x for r in rs for x in r['off_target']}),
                 fit_applicable=len(fit), fit_ok=sum(r['fit_ok'] for r in fit))
        if fit:
            vals = sorted(r['fixed_rms_over_noise'] for r in fit if r.get('fixed_rms_over_noise') is not None)
            c['fixed_rms_over_noise_median'] = round(vals[len(vals) // 2], 3) if vals else None
            c['fixed_rms_over_noise_max'] = round(vals[-1], 3) if vals else None
        vs = {}
        for r in rs:
            v = r['meta'].get('variant') or '-'
            vs.setdefault(v, [0, 0])
            vs[v][0] += 1
            vs[v][1] += r['correct']
        c['by_variant'] = vs
        if k == 'blunder':
            c['blunders_planted'] = sum(len(r['meta']['blunders']) for r in rs)
            c['blunders_flagged'] = sum(len(set(r['sig']['blunder_ids']) & set(r['meta']['blunders'])) for r in rs)
            c['good_points_flagged'] = sum(len(set(r['sig']['blunder_ids']) - set(r['meta']['blunders'])) for r in rs)
            missed = sorted(v for r in rs for b, v in r['meta']['blunder_sizes'].items() if b not in r['sig']['blunder_ids'])
            c['missed_blunder_sizes_map_units'] = [round(v, 3) for v in missed]
            c['smallest_planted_blunder'] = round(min(v for r in rs for v in r['meta']['blunder_sizes'].values()), 3)
        if k == 'wrong_zone':
            c['with_site_latlon'] = sum(r['meta']['site_ll'] for r in rs)
            c['named_with_site_latlon'] = sum(r['correct'] for r in rs if r['meta']['site_ll'])
        sch = {}
        for r in rs:
            x = sch.setdefault(r['meta']['schema'], [0, 0])
            x[0] += 1
            x[1] += r['correct']
        c['by_schema'] = sch
        S['classes'][k] = c
    S['faults_total'] = sum(c['n'] for c in S['classes'].values())
    S['faults_named'] = sum(c['named'] for c in S['classes'].values())
    S['fit_applicable'] = sum(c['fit_applicable'] for c in S['classes'].values())
    S['fit_ok'] = sum(c['fit_ok'] for c in S['classes'].values())
    return S


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--seed', default='1217')
    ap.add_argument('--clean', type=int, default=2000)
    ap.add_argument('--per-fault', type=int, default=1000)
    ap.add_argument('--out', default=os.path.join(tempfile.gettempdir(), 'georef-volume'))
    ap.add_argument('--jobs', type=int, default=max(1, (os.cpu_count() or 2) - 2))
    ap.add_argument('--only', help='comma-separated kinds')
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    shutil.rmtree(os.path.join(args.out, 'fail'), ignore_errors=True)
    kinds = [('clean', args.clean)] + [(k, args.per_fault) for k in gen.FAULTS]
    if args.only:
        kinds = [(k, n) for k, n in kinds if k in args.only.split(',')]
    jobs = [(args.seed, k, i, args.out) for k, n in kinds for i in range(n)]
    t0 = time.time()
    rows = []
    with Pool(args.jobs) as pool, open(os.path.join(args.out, 'results.jsonl'), 'w') as fh:
        for j, r in enumerate(pool.imap_unordered(one, jobs, chunksize=4)):
            rows.append(r)
            fh.write(json.dumps(r, default=str) + '\n')
            if (j + 1) % 500 == 0:
                print('%d / %d  (%.0f s)' % (j + 1, len(jobs), time.time() - t0), file=sys.stderr)
    S = summarise(rows, args, time.time() - t0)
    json.dump(S, open(os.path.join(args.out, 'summary.json'), 'w'), indent=1)
    print(json.dumps(S, indent=1))


if __name__ == '__main__':
    main()
