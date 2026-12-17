#!/usr/bin/env python3
"""Read pages or search the extracted bid set in small pieces.

  show.py WORK DOC PAGE [LAST]            print page text (DOC = doc id from manifest, or a unique part of it)
  show.py WORK DOC PAGE --around "text"   print only +-600 characters around each match (big drawing pages)
  show.py WORK --grep REGEX [--doc DOC] [--max 40]   search every page; one line per hit with doc, page, sheet

Copy quotes from this output. Line breaks in the PDF become spaces in a quote; that is fine.
"""
import argparse, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bslib import Bidset, oneline

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("work"); ap.add_argument("doc", nargs="?"); ap.add_argument("page", nargs="?", type=int)
    ap.add_argument("last", nargs="?", type=int)
    ap.add_argument("--grep"); ap.add_argument("--around"); ap.add_argument("--max", type=int, default=40)
    ap.add_argument("--chars", type=int, default=12000, help="cap per page printed")
    a = ap.parse_args()
    bs = Bidset(os.path.join(a.work, "pages"))
    if a.grep:
        rx = re.compile(a.grep, re.I)
        docs = [bs.resolve(a.doc)] if a.doc else list(bs.docs)
        n = 0
        for d in docs:
            for r in bs.pages(d):
                t = oneline(r["text"])
                for m in rx.finditer(t):
                    print(f'{d} p.{r["page"]}{" (" + r["label"] + ")" if r["label"] else ""}: ...{t[max(0, m.start() - 120): m.end() + 120]}...')
                    n += 1
                    if n >= a.max:
                        print(f"[stopped at --max {a.max}]"); return
                    break
        print(f"[{n} pages matched]")
        return
    if not a.doc or not a.page:
        ap.error("give DOC PAGE, or --grep")
    d = bs.resolve(a.doc)
    if not d:
        sys.exit(f"Unknown or ambiguous document: {a.doc}. Known: {', '.join(bs.docs)}")
    for n in range(a.page, (a.last or a.page) + 1):
        r = bs.page(d, n)
        if not r:
            print(f"== {d} p.{n}: no such page"); continue
        print(f'== {d} p.{n}{" (" + r["label"] + ")" if r["label"] else ""} {"drawing" if r["drawing"] else "text"} page ==')
        t = r["text"]
        if a.around:
            t1 = oneline(t)
            hits = [m.start() for m in re.finditer(re.escape(a.around), t1, re.I)]
            if not hits:
                print(f"[no match for {a.around!r} on this page]")
            for h in hits[:6]:
                print("..." + t1[max(0, h - 600): h + 600] + "...\n")
            continue
        lines = [l.rstrip() for l in t.split("\n")]
        out = "\n".join(l for l in lines if l.strip())
        print(out[:a.chars] + (f"\n[... {len(out) - a.chars} more characters; use --around]" if len(out) > a.chars else ""))

if __name__ == "__main__":
    main()
