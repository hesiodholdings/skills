#!/usr/bin/env python3
"""Deterministic first pass over the corpus: change-trigger lines, and every reference number cross-checked
against the change-order log.

usage:
  scan.py CORPUS_DIR [--out scan.json] [--skip-kind contract]   trigger hits + reference map
  scan.py CORPUS_DIR --grep "REGEX" [--kind daily_log]           search lines (case-insensitive), with doc/page

The scan is a reading aid, not a finding list. Every hit still needs to be read in context. Hits in the
contract documents are skipped by default because spec language ("Contractor shall provide additional ...")
would drown the field records.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from common import load_manifest, mark_step, refs_in  # noqa: E402

TRIGGERS = {
    "directed": r"\b(directed|instructed|told us to|asked (us|the crew) to|per (the )?(engineer|owner|inspector|cm)|"
                r"at (the )?(owner|engineer|cm)'?s? (request|direction)|verbal(ly)?|go ahead|proceed with)\b",
    "extra_work": r"\b(extra|additional|added|add(ing)? (a|an|two|three|\d)|not (shown|indicated|included|in (our|the) scope)|"
                  r"out of scope|beyond (the )?(contract|scope)|in lieu of|upgrade[ds]?|substitut\w+|revis(ed|ion) to)\b",
    "condition": r"\b(unforeseen|unexpected|differ(s|ing|ent) (site|from)|not as shown|encountered|unmarked|abandoned|"
                 r"groundwater|rock|obstruction|conflict|clash|discrepanc\w+)\b",
    "time": r"\b(standby|stand-by|idle|wait(ed|ing) (on|for)|delay(ed)?|demobiliz\w+|remobiliz\w+|shut[- ]?down|"
            r"outage|access (denied|not available)|could not (start|proceed|work))\b",
    "cost_tracking": r"\b(t\s*&\s*m|time and materials?|track (of )?(the |our |your )?(costs?|hours|time)|force account|"
                     r"daily work report|extra work (ticket|report)|cost code)\b",
    "change_words": r"\b(change order|change proposal|pco|cor\b|potential change|field order|work change directive|"
                    r"wcd|no (cost|change) (to|in) (the )?(contract|price)|no added cost|at no cost)\b",
    "inspection": r"\b(uncover\w*|re-?test\w*|re-?inspect\w*|expose[ds]? for (inspection|observation))\b",
    "quantity": r"\b(overrun|underrun|actual quantit\w+|measured quantit\w+|as-?built quantit\w+|sf|sq ?ft|cy|lf)\b\s",
}
TRX = {k: re.compile(v, re.I) for k, v in TRIGGERS.items()}


def iter_lines(corpus: Path, manifest: dict, kinds_skip: set[str], kinds_only: set[str] | None):
    for doc_id, d in manifest["docs"].items():
        if d["kind"] in kinds_skip or (kinds_only and d["kind"] not in kinds_only):
            continue
        pages = (corpus / d["text"]).read_text(errors="replace").split("\f")
        for pi, page in enumerate(pages, 1):
            for li, line in enumerate(page.splitlines(), 1):
                if line.strip():
                    yield doc_id, d["kind"], pi, li, line.strip()


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("corpus")
    ap.add_argument("--out")
    ap.add_argument("--grep")
    ap.add_argument("--kind", action="append")
    ap.add_argument("--skip-kind", action="append", default=None)
    ap.add_argument("--limit", type=int, default=400)
    a = ap.parse_args()
    corpus = Path(a.corpus)
    m = load_manifest(corpus)
    only = set(a.kind) if a.kind else None

    if a.grep:
        rx = re.compile(a.grep, re.I)
        n = 0
        for doc, kind, pg, li, line in iter_lines(corpus, m, set(), only):
            if rx.search(line):
                print(f"{doc} p{pg} L{li}: {line[:220]}")
                n += 1
                if n >= a.limit:
                    print(f"... stopped at {a.limit} hits (use --limit)")
                    break
        return

    skip = set(a.skip_kind) if a.skip_kind is not None else {"contract"}
    hits, ref_docs = [], {}
    for doc, kind, pg, li, line in iter_lines(corpus, m, skip, only):
        tags = [k for k, rx in TRX.items() if rx.search(line)]
        if tags:
            hits.append({"doc": doc, "kind": kind, "page": pg, "line": li, "tags": tags, "text": line[:300]})
        for r in refs_in(line):
            ref_docs.setdefault(r, {}).setdefault(doc, set()).add(pg)

    # references seen in field records but never in a change-order log / SOV document
    log_docs = {d for d, v in m["docs"].items() if v["kind"] in ("co_log", "sov")}
    xref = []
    for r, docs in sorted(ref_docs.items()):
        in_log = sorted(d for d in docs if d in log_docs)
        xref.append({"ref": r, "docs": {d: sorted(p) for d, p in docs.items()}, "in_change_log": bool(in_log)})
    orphans = [x["ref"] for x in xref if not x["in_change_log"] and x["ref"].split("-")[0] in ("RFI", "FO", "WCD", "CP", "SUB")]

    out = {"trigger_hits": hits, "references": xref, "refs_not_in_change_log": orphans,
           "counts": {k: sum(1 for h in hits if k in h["tags"]) for k in TRIGGERS}}
    if a.out:
        Path(a.out).write_text(json.dumps(out, indent=2))
        mark_step(corpus, "scan", {"out": str(a.out), "trigger_lines": len(hits), "orphan_refs": orphans})
    print(f"{len(hits)} trigger lines in non-contract records; counts {out['counts']}")
    print(f"{len(xref)} reference numbers; {len(orphans)} RFI/FO/WCD/CP/submittal refs never appear in a CO log or SOV:")
    print("  " + ", ".join(orphans))
    if not a.out:
        for h in hits[: a.limit]:
            print(f"{h['doc']} p{h['page']} [{','.join(h['tags'])}] {h['text'][:200]}")


if __name__ == "__main__":
    main()
