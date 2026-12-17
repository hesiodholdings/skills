#!/usr/bin/env python3
"""Build the recovery list and one draft change-order request per item from checked.json.

usage: build_report.py CHECKED_JSON OUT_DIR [--template assets/change-request-template.md]

Writes OUT_DIR/recovery-list.md, OUT_DIR/recovery-list.csv and OUT_DIR/requests/<id>.md.
Only ACCEPTED items are counted and get a draft request. BLOCKED items are listed with the document that would
unblock each one, EXHAUSTED items with their open defects, REJECTED leads with their reasons. Only quotes that
passed check_findings.py are printed. Refuses to run while the run state is REPAIR (use --draft to preview).
"""
from __future__ import annotations

import argparse
import csv
import re
import sys
from decimal import Decimal
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from common import fmt, fmt0, mark_step, read_json  # noqa: E402

URGENCY = {"DUE_SOON": 0, "OPEN": 1, "MET": 2, "UNKNOWN": 3, "NONE": 3, "LATE_JUDGMENT": 4, "MISSED_JUDGMENT": 4,
           "LATE": 5, "MISSED": 5}
NOTICE_WORDS = {"DUE_SOON": "Open, due within 7 days", "OPEN": "Open", "MET": "Notice given on time",
                "LATE": "Notice given late", "MISSED": "Deadline passed, no notice found",
                "LATE_JUDGMENT": "Notice possibly late ('promptly')", "MISSED_JUDGMENT": "No prompt notice found",
                "UNKNOWN": "Not determined", "NONE": "No notice rule stated"}


def ok(q):
    return q.get("verify", {}).get("status", "").startswith("VERIFIED")


def cite(q):
    return f"{q['doc']}, p. {q['page']}"


def quote_md(q, indent=""):
    return f'{indent}> "{q["quote"].strip()}"\n{indent}> ({cite(q)})'


def requested(it) -> Decimal:
    v = it.get("valuation") or {}
    lo, hi = Decimal(it["value_check"]["low"]), Decimal(it["value_check"]["high"])
    pick = v.get("request", "high")
    return lo if pick == "low" else ((lo + hi) / 2).quantize(Decimal("0.01")) if pick == "mid" else hi


def fill(tpl: str, data: dict) -> str:
    return re.sub(r"\{\{(\w+)\}\}", lambda m: str(data.get(m[1], "")), tpl)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("checked")
    ap.add_argument("out")
    ap.add_argument("--template", default=str(Path(__file__).parent.parent / "assets" / "change-request-template.md"))
    ap.add_argument("--corpus", help="corpus dir, to record the step in run-state.json (default: next to checked.json)")
    ap.add_argument("--draft", action="store_true", help="build even while items are still in REPAIR")
    a = ap.parse_args()
    c = read_json(a.checked)
    s = c["summary"]
    if s.get("run_state") == "REPAIR" and not a.draft:
        sys.exit(f"Run state is REPAIR (round {s.get('round')}): fix work-order.md and rerun check_findings.py first.")
    out = Path(a.out)
    (out / "requests").mkdir(parents=True, exist_ok=True)
    tpl = Path(a.template).read_text()

    items = c["items"]
    live = [i for i in items if i.get("state") == "ACCEPTED"]
    blocked = [i for i in items if i.get("state") == "BLOCKED"]
    stuck = [i for i in items if i.get("state") in ("EXHAUSTED", "REPAIR")]
    live.sort(key=lambda i: (URGENCY.get(i["notice_check"]["worst"], 3), -Decimal(i["value_check"]["high"])))

    L = []
    L.append(f"# Change-order recovery list: {c.get('project', '')}")
    L.append("")
    L.append(f"As of {c['as_of']}. Records reviewed: {c.get('records_reviewed', 'see corpus manifest')}.")
    L.append("")
    st = s.get("states", {})
    L.append(f"**Run state: {s.get('run_state')}** after {s.get('repair_rounds_used', 0)} of "
             f"{s.get('max_repair_rounds', 2)} repair rounds. Accepted {st.get('ACCEPTED', 0)}, blocked "
             f"{st.get('BLOCKED', 0)}, rejected {st.get('REJECTED', 0)}, exhausted {st.get('EXHAUSTED', 0)}"
             f"{', still in repair ' + str(st['REPAIR']) + ' (DRAFT)' if st.get('REPAIR') else ''}.")
    if s.get("run_blocked_needs"):
        L.append("")
        L.append("**Run blocked:** the records lack the " + " and the ".join(s["run_blocked_needs"])
                 + ". Nothing below can be accepted until they are added; treat every item as a lead.")
    L.append("")
    L.append(f"- Items to recover: **{len(live)}**, estimated **{fmt0(Decimal(s['recoverable_low']))} to "
             f"{fmt0(Decimal(s['recoverable_high']))}**")
    open_ = [i for i in live if i["notice_check"]["worst"] in ("OPEN", "DUE_SOON", "MET")]
    late = [i for i in live if i not in open_]
    L.append(f"- Notice position: {len(open_)} with notice met or still open, {len(late)} with a late or missed notice")
    L.append(f"- Quotes: {s['quotes_verified']} of {s['quotes']} verified word for word against the records"
             f" ({s['quotes_page_corrected']} page numbers corrected, {s['quotes_failed']} failed and removed)")
    if blocked:
        L.append(f"- Blocked until a document arrives (not counted): {len(blocked)}; see \"Blocked\" below")
    L.append("")
    L.append("| # | Item | Notice | Next deadline | Value range | Method | Confidence |")
    L.append("|---|---|---|---|---|---|---|")
    for it in live:
        nc = it["notice_check"]
        L.append(f"| {it['id']} | {it['title']} | {NOTICE_WORDS.get(nc['worst'], nc['worst'])} | {nc['next_deadline'] or '-'} | "
                 f"{fmt0(Decimal(it['value_check']['low']))} - {fmt0(Decimal(it['value_check']['high']))} | "
                 f"{(it.get('valuation') or {}).get('method', '-')} | {it.get('confidence', '-')} |")
    L.append("")

    for it in live:
        nc = it["notice_check"]
        L.append(f"## {it['id']}. {it['title']}")
        L.append("")
        L.append(it.get("summary", ""))
        L.append("")
        L.append("**Evidence**")
        L.append("")
        for q in it.get("evidence") or []:
            if ok(q):
                if q.get("what_it_shows"):
                    L.append(f"- {q['what_it_shows']}")
                L.append(quote_md(q, "  "))
        L.append("")
        L.append("**Contract basis**")
        L.append("")
        for q in it.get("contract_basis") or []:
            if ok(q):
                L.append(f"- {q.get('clause', '')}")
                L.append(quote_md(q, "  "))
            else:
                L.append(f"- {q.get('clause', '')} (quote did not verify; read the clause before relying on it)")
        L.append("")
        L.append("**Notice**")
        L.append("")
        for r in nc["rules"]:
            given = f", notice found {r['notice_date']}" if r.get("notice_date") else ""
            L.append(f"- {r.get('name')} ({r.get('clause')}): {r.get('basis', '')}; deadline {r.get('deadline')}{given}. "
                     f"Status: {NOTICE_WORDS.get(r['status'], r['status'])}.")
        for q in (it.get("notice") or {}).get("given") or []:
            if q.get("quote") and ok(q):
                L.append(quote_md(q, "  "))
        if it.get("notice_note"):
            L.append(f"- {it['notice_note']}")
        L.append("")
        L.append(f"**Value:** {fmt(Decimal(it['value_check']['low']))} to {fmt(Decimal(it['value_check']['high']))}")
        L.append("")
        for w in it["value_check"]["workings"]:
            L.append(f"    {w}")
        if (it.get("valuation") or {}).get("assumptions"):
            L.append("")
            L.append(f"Assumptions: {it['valuation']['assumptions']}")
        L.append("")
        L.append(f"**Change-order log:** {it['co_log']['verdict']}.")
        if it.get("risks"):
            L.append("")
            L.append(f"**Risks:** {it['risks']}")
        L.append("")
        L.append(f"Draft request: `requests/{it['id']}.md`")
        L.append("")

        ev = "\n\n".join(quote_md(q) for q in it.get("evidence") or [] if ok(q))
        cb = "\n\n".join(f"{q.get('clause', '')}:\n\n{quote_md(q)}" for q in it.get("contract_basis") or [] if ok(q))
        req = it.get("request") or {}
        (out / "requests" / f"{it['id']}.md").write_text(fill(tpl, {
            "project": c.get("project", ""), "contractor": c.get("contractor", "[Contractor]"),
            "to": req.get("to", "[Engineer]"), "cc": req.get("cc", "[Owner]"), "date": c["as_of"],
            "id": it["id"], "title": it["title"], "refs": ", ".join(it.get("refs") or []) or "-",
            "narrative": req.get("narrative", it.get("summary", "")), "evidence": ev, "basis": cb,
            "price": fmt(requested(it)), "time_days": req.get("time_days", 0),
            "workings": "\n".join("    " + w for w in it["value_check"]["workings"]),
            "notice_line": "; ".join(f"{r.get('name')} deadline {r.get('deadline')}" for r in nc["rules"]),
            "attachments": "\n".join(f"- {d}" for d in sorted({q['doc'] for q in it.get('evidence') or [] if ok(q)})),
        }))

    if blocked:
        L.append("## Blocked: send these documents to unblock")
        L.append("")
        L.append("Each item below has evidence that something happened, but the records cannot settle it. It is not "
                 "counted and has no draft request. The document named would unblock it.")
        L.append("")
        for it in blocked:
            b = it.get("blocked") or {}
            nc = it["notice_check"]
            L.append(f"### {it['id']}. {it['title']}")
            L.append("")
            if b.get("why"):
                L.append(b["why"])
                L.append("")
            for n in b.get("needs") or []:
                L.append(f"- **Needs:** {n.get('document')}" + (f" ({n.get('why')})" if n.get("why") else ""))
            if nc.get("next_deadline"):
                L.append(f"- Clock still running: {nc['next_action']}. Get the document before then.")
            for q in it.get("evidence") or []:
                if ok(q):
                    L.append(quote_md(q, "  "))
            L.append("")
    if stuck:
        L.append("## Exhausted: repair limit reached, not counted")
        L.append("")
        for it in stuck:
            L.append(f"- {it['id']} {it['title']}: " + "; ".join(f"{d['code']} at {d['where']}" for d in it.get("defects") or []))
        L.append("")
    if c.get("excluded"):
        L.append("## Reviewed and not claimed")
        L.append("")
        for ex in c["excluded"]:
            if ex.get("state") not in (None, "REJECTED"):
                continue
            src = "; ".join(cite(q) for q in ex.get("evidence") or [] if ok(q))
            L.append(f"- {ex.get('title')}: {ex.get('reason')}" + (f" ({src})" if src else ""))
        L.append("")
    L.append("Estimates are ranges for planning a change proposal. Final amounts come from the cost records.")
    (out / "recovery-list.md").write_text("\n".join(L) + "\n")

    with open(out / "recovery-list.csv", "w", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(["id", "state", "title", "category", "refs", "notice_status", "next_deadline", "value_low", "value_high",
                    "method", "confidence", "co_log", "evidence_docs", "unblock_with"])
        for it in live + blocked + stuck:
            w.writerow([it["id"], it["state"], it["title"], it.get("category", ""), " ".join(it.get("refs") or []),
                        it["notice_check"]["worst"], it["notice_check"]["next_deadline"] or "",
                        it["value_check"]["low"], it["value_check"]["high"], (it.get("valuation") or {}).get("method", ""),
                        it.get("confidence", ""), it["co_log"]["verdict"],
                        "; ".join(cite(q) for q in it.get("evidence") or [] if ok(q)),
                        "; ".join(n.get("document", "") for n in (it.get("blocked") or {}).get("needs") or [])])
    corpus = Path(a.corpus) if a.corpus else None
    if corpus is None:
        for cand in (Path(a.checked).resolve().parent / "corpus", Path(a.checked).resolve().parent.parent / "work" / "corpus"):
            if (cand / "manifest.json").exists():
                corpus = cand
                break
    if corpus is not None and not a.draft:
        mark_step(corpus, "report", {"out": str(out), "checked_round": s.get("round"), "accepted": len(live),
                                     "blocked": len(blocked), "exhausted": len(stuck)})
    print(f"run state {s.get('run_state')}: {len(live)} accepted, {len(blocked)} blocked, {len(stuck)} exhausted"
          f" -> {out}/recovery-list.md")


if __name__ == "__main__":
    main()
