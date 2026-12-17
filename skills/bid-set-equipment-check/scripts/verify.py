#!/usr/bin/env python3
"""Check every quote in findings.json against the text of the page it cites.

Usage: verify.py WORK/findings.json --work WORK [--out WORK/verified.json]

A finding is kept only if it has at least one cite and EVERY cite's quote appears on the cited page (after
normalising whitespace, dashes, curly quotes and letter case). Anything else moves to "unverified" with the reason.
Never edit a quote to make it pass; copy it again from show.py output, or drop the claim.
"""
import argparse, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bslib import Bidset, norm

def check(bs, c):
    doc = bs.resolve(str(c.get("doc", "")))
    q = c.get("quote", "") or ""
    try:
        page = int(c.get("page"))
    except (TypeError, ValueError):
        return False, "page is not a number", None
    if not doc:
        return False, f"unknown document {c.get('doc')!r}", None
    if "..." in q or "…" in q:
        return False, "quote contains an ellipsis; quote one contiguous span", doc
    nq = norm(q)
    if len(nq) < 8:
        return False, "quote shorter than 8 characters", doc
    if len(nq) > 600:
        return False, "quote longer than 600 characters; quote the operative words only", doc
    row = bs.page(doc, page)
    if not row:
        return False, f"{doc} has no page {page}", doc
    if nq in norm(row["text"]):
        return True, "", doc
    # help the author find it, but do not fix it
    elsewhere = [r["page"] for r in bs.pages(doc) if nq in norm(r["text"])][:5]
    if elsewhere:
        return False, f"not on p.{page}; the same words are on p.{', p.'.join(map(str, elsewhere))}", doc
    return False, f"not found on {doc} p.{page}", doc

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("findings"); ap.add_argument("--work", required=True); ap.add_argument("--out")
    a = ap.parse_args()
    bs = Bidset(os.path.join(a.work, "pages"))
    data = json.load(open(a.findings))
    kept, dropped = [], []
    ncites = nbad = 0
    for f in data.get("findings", []):
        cites = f.get("cites") or []
        reasons = []
        for c in cites:
            ncites += 1
            ok, why, doc = check(bs, c)
            c["verified"] = ok
            if doc:
                c["doc"] = doc
                row = bs.page(doc, int(c["page"])) if str(c.get("page", "")).isdigit() else None
                c["label"] = (row or {}).get("label", "")
            if not ok:
                nbad += 1
                reasons.append(f'{c.get("doc")} p.{c.get("page")}: {why}')
        if not cites:
            reasons.append("no cites")
        if reasons:
            f["unverified_reason"] = "; ".join(reasons)
            dropped.append(f)
        else:
            kept.append(f)
    out = {k: v for k, v in data.items() if k not in ("findings", "unverified")}
    out["findings"] = kept
    out["unverified"] = dropped + data.get("unverified", [])
    out["report"] = {"findings_in": len(data.get("findings", [])), "verified": len(kept), "unverified": len(dropped),
                     "cites_checked": ncites, "cites_failed": nbad,
                     "unverified_quotes_in_findings": sum(1 for f in kept for c in f.get("cites", []) if not c.get("verified"))}
    path = a.out or os.path.join(os.path.dirname(os.path.abspath(a.findings)), "verified.json")
    json.dump(out, open(path, "w"), indent=1, ensure_ascii=False)
    r = out["report"]
    print(f"{r['verified']} of {r['findings_in']} findings verified; {r['cites_failed']} of {r['cites_checked']} cites failed -> {path}")
    for f in dropped:
        print(f"  UNVERIFIED {f.get('id', '')} {f.get('title', '')[:70]}: {f['unverified_reason'][:300]}")

if __name__ == "__main__":
    main()
