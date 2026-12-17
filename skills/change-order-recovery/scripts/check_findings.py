#!/usr/bin/env python3
"""Verify the findings file, give every item a state, and write the repair work order.

usage: check_findings.py FINDINGS_JSON CORPUS_DIR [--out checked.json] [--as-of YYYY-MM-DD] [--state run-state.json]

This script, not the model, decides whether an item is done. Every item ends in one state:
  ACCEPTED   a claim whose quotes all verify, with a contract clause quoted from a contract document, a CO-log
             check that found no billed or pending duplicate (or an explained one), notice rules with dates the
             records carry, and a value whose every line is backed by a verified quote from the records.
  BLOCKED    the model marked it blocked and named the document(s) that would unblock it, with verified evidence.
  REJECTED   listed under "excluded" with a reason (and verified quotes, if any).
  REPAIR     defects remain and repair rounds are left. Not terminal: fix the work order and run again.
  EXHAUSTED  defects remain after the last repair round. Reported as such, never counted.
The run state is BLOCKED when the corpus has no contract documents or no change-order log, REPAIR while any item
is in REPAIR, EXHAUSTED when any item is EXHAUSTED, and ACCEPTED otherwise.

Each call is one round (round 0 = first check, then at most 2 repair rounds). Rerunning on an unchanged findings
file, or re-checking after a terminal round, reuses the round number. Round history lives in WORK/run-state.json (default: next to CORPUS_DIR) so a rerun
resumes. Defects go to checked.json, WORK/defects.json and WORK/work-order.md.
Exit codes: 0 run terminal (ACCEPTED, BLOCKED or EXHAUSTED), 2 repair needed.
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import io
import sys
from datetime import date, datetime, timedelta
from decimal import Decimal
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from common import (MAX_REPAIR_ROUNDS, canon_ref, doc_dates, doc_pages, dollar_figures, email_date, fmt,  # noqa: E402
                    load_manifest, load_state, locate, money, numbers_in, qty, read_json, refs_in, resolve_doc_id,
                    save_state, state_path, tokens, write_json)

CONTRACT_KINDS = {"contract"}
TERMINAL = {"ACCEPTED", "BLOCKED", "REJECTED", "EXHAUSTED"}

# ---------------- defects ----------------

FIXES = {
    "QUOTE_NOT_FOUND": "Open the cited page in WORK/corpus/text, copy the sentence exactly as extracted (typos, OCR "
                       "errors and all), or remove the quote. Never retype or tidy a quote.",
    "DOC_NOT_IN_CORPUS": "Use the document id exactly as manifest.json lists it.",
    "NO_VERIFIED_EVIDENCE": "Add at least one verified quote showing the work was performed or directed. If the "
                            "records hold none, move the item to excluded or mark it blocked.",
    "NO_CONTRACT_BASIS": "Quote the governing clause from a contract document (kind 'contract' in manifest.json) "
                         "and name it in 'clause'. If that clause is not in the records, mark the item blocked and "
                         "name the document that holds it.",
    "NO_CONTRACT_DOCS": "The corpus has no contract documents. Mark the item blocked: needs the general and "
                        "supplementary conditions (or the subcontract).",
    "NO_CO_LOG": "The corpus has no change-order log. Mark the item blocked: needs the change-order log.",
    "CO_LOG_DUPLICATE": "The change-order log already holds this work (approved, billed or pending). Read that row: "
                        "move the item to excluded, or narrow it to the part the CO did not price and add "
                        "co_log_ack {co, why} quoting why it is different.",
    "POSSIBLE_DUPLICATE": "A change-order log row describes the same work under another number. Read it: move the "
                          "item to excluded if it is the same work, or add co_log_ack {co, why} saying why not.",
    "NOTICE_RULES_MISSING": "Add the notice rules from the contract (written notice, change proposal, claim), or set "
                            "notice.none_reason when no notice applies (for example a unit-price quantity).",
    "NOTICE_START_UNKNOWN": "Give the rule's 'from' as a key in notice.events or a literal date.",
    "NOTICE_DATE_FUTURE": "An event or notice date is after the as-of date. Read the record again.",
    "NOTICE_EVENT_DATE_UNSUPPORTED": "No document cited by this item carries this date. Cite the record that shows "
                                     "the event (evidence or notice quote), or correct the date.",
    "NOTICE_GIVEN_DATE_MISMATCH": "The notice date differs from the date the cited e-mail was sent. Use the sent date.",
    "VALUE_INVALID": "Fix the valuation fields (see references/findings-schema.md).",
    "VALUE_ZERO": "The valuation computes to zero. Price it from the records, or mark the item blocked and name the "
                  "cost record that would price it.",
    "PRICE_BASIS_MISSING": "Every valuation line needs 'sources': verified quotes from the records that show its "
                           "quantity, hours or amount. If no record prices it, mark the item blocked and name the "
                           "record that would (timesheets, invoice, supplier quote).",
    "PRICE_NUMBER_NOT_IN_SOURCE": "This rate or amount is not written in the line's source quotes. Quote the record "
                                  "that states it, or set rate_assumed true with the assumption stated.",
    "MOSTLY_ASSUMED": "More than half of the value rests on assumed rates or amounts. Price it from the records or "
                      "mark the item blocked and name the cost record needed.",
    "VALUE_ARITHMETIC": "Prose states a dollar figure the valuation does not produce. Remove it, or change the "
                        "valuation so the script computes it. Never do sums in prose.",
    "BLOCKED_NO_UNBLOCK_DOC": "A blocked item must list blocked.needs: [{document, why}] naming the exact document "
                              "(clause, log, CO log row, price basis, access) that would unblock it.",
    "REJECT_NO_REASON": "Give the excluded lead a one-line reason.",
    "DUPLICATE_ID": "Item ids must be unique.",
}


def defect(code: str, where: str, detail: str = "") -> dict:
    return {"code": code, "where": where, "detail": detail, "fix": FIXES.get(code, "")}


def sig(df: dict) -> str:
    return f"{df['code']}|{df['where']}"


# ---------------- quotes ----------------


def check_quote(q: dict, corpus: Path, m: dict) -> dict:
    out = dict(q)
    doc = q.get("doc", "")
    rid = resolve_doc_id(m, doc)
    if rid is None:
        out["verify"] = {"status": "FAILED", "why": f"document not in corpus: {doc!r}"}
        return out
    pages = doc_pages(corpus, m, rid)
    cited = q.get("page")
    try:
        cited = int(cited) if cited not in (None, "") else None
    except ValueError:
        cited = None
    found, page, across = locate(pages, q.get("quote", ""), cited)
    out["doc"] = rid
    if not found:
        out["verify"] = {"status": "FAILED", "why": "quote not found word for word in the document"}
        return out
    st = "VERIFIED" if cited is None or page == cited else "VERIFIED_PAGE_CORRECTED"
    out["verify"] = {"status": st, "page": page, "cited_page": cited, "across_page_break": across}
    out["page"] = page
    return out


def ok(q: dict) -> bool:
    return q.get("verify", {}).get("status", "").startswith("VERIFIED")


class Quotes:
    """Verifies quotes in place and records defects and totals."""

    def __init__(self, corpus: Path, m: dict):
        self.corpus, self.m = corpus, m
        self.total = self.ok = self.fixed = 0

    def run(self, lst: list, where: str, defects: list) -> list:
        out = []
        for i, q in enumerate(lst or []):
            if not isinstance(q, dict) or not q.get("quote"):
                out.append(q)
                continue
            cq = check_quote(q, self.corpus, self.m)
            self.total += 1
            if ok(cq):
                self.ok += 1
                self.fixed += cq["verify"]["status"] == "VERIFIED_PAGE_CORRECTED"
            else:
                code = "DOC_NOT_IN_CORPUS" if "not in corpus" in cq["verify"]["why"] else "QUOTE_NOT_FOUND"
                defects.append(defect(code, f"{where}[{i}]", f"{q.get('doc', '')}: \"{q.get('quote', '')[:90]}\""))
            out.append(cq)
        return out


# ---------------- change-order log ----------------

APPROVED = ("approved", "executed", "billed", "paid", "signed", "closed")
PENDING = ("pending", "submitted", "open", "in review", "under review", "draft", "negotiat")
REJECTED = ("rejected", "denied", "void", "withdrawn")


def read_table(path: Path) -> list[dict]:
    if path.suffix.lower() == ".csv":
        return list(csv.DictReader(io.StringIO(path.read_text(errors="replace"))))
    if path.suffix.lower() == ".xlsx":
        try:
            import openpyxl  # type: ignore
        except ImportError:
            return []
        ws = openpyxl.load_workbook(str(path), data_only=True, read_only=True).worksheets[0]
        rows = [r for r in ws.iter_rows(values_only=True) if any(c is not None for c in r)]
        if not rows:
            return []
        head = [str(c or "").strip() for c in rows[0]]
        return [{head[i]: ("" if c is None else str(c)) for i, c in enumerate(r) if i < len(head)} for r in rows[1:]]
    return []


def co_rows(m: dict) -> list[dict]:
    root = Path(m["root"])
    rows = []
    for doc_id, d in m["docs"].items():
        if d["kind"] != "co_log":
            continue
        for r in read_table(root / doc_id):
            text = " ".join(str(v) for v in r.values())
            status = desc = ""
            for k, v in r.items():
                kl = (k or "").lower()
                if "status" in kl:
                    status = str(v).lower()
                if "desc" in kl or "title" in kl or "scope" in kl:
                    desc = str(v)
            first = str(next(iter(r.values()), ""))
            rows.append({"doc": doc_id, "row": r, "id": first, "text": text, "status": status,
                         "refs": refs_in(text), "toks": tokens(text), "desc_toks": tokens(desc or text)})
    return rows


def status_of(s: str) -> str:
    return ("approved" if any(x in s for x in APPROVED) else "rejected" if any(x in s for x in REJECTED) else
            "pending" if any(x in s for x in PENDING) else (s or "unknown"))


def match_log(item: dict, rows: list[dict]) -> dict:
    item_refs = {canon_ref(r) for r in item.get("refs") or []}
    it = tokens(" ".join([item.get("title", ""), item.get("summary", "")]))
    matches = []
    for r in rows:
        shared = sorted(item_refs & r["refs"])
        common_desc = it & r["desc_toks"]
        cover = len(common_desc) / max(1, len(r["desc_toks"]))
        if shared or (cover >= 0.6 and len(common_desc) >= 2):
            matches.append({"doc": r["doc"], "co": r["id"], "row": r["row"], "status": status_of(r["status"]),
                            "shared_refs": shared, "description_cover": round(cover, 2),
                            "strength": "reference" if shared else "wording"})
    matches.sort(key=lambda x: (x["strength"] != "reference", -x["description_cover"]))
    live = [x for x in matches if x["status"] in ("approved", "pending")]
    if not matches:
        verdict = "not in change-order log"
    elif any(x["strength"] == "reference" and x["status"] == "approved" for x in matches):
        verdict = "ALREADY ON AN APPROVED CO"
    elif any(x["strength"] == "reference" and x["status"] == "pending" for x in matches):
        verdict = "ALREADY PENDING"
    elif live:
        verdict = "POSSIBLE DUPLICATE BY WORDING"
    elif any(x["status"] == "rejected" for x in matches):
        verdict = "previously rejected - check appeal window"
    else:
        verdict = "possible match - confirm by hand"
    return {"verdict": verdict, "matches": matches[:5]}


# ---------------- notice ----------------


def d(s) -> date | None:
    if not s:
        return None
    try:
        return date.fromisoformat(str(s)[:10])
    except ValueError:
        return None


def add_days(start: date, n: int, day_type: str, holidays: set) -> date:
    if day_type.startswith("work"):
        cur, left = start, n
        while left > 0:
            cur += timedelta(days=1)
            if cur.weekday() < 5 and cur not in holidays:
                left -= 1
        return cur
    return start + timedelta(days=n)


def check_notice(item: dict, as_of: date, holidays: set, prompt_days: int) -> dict:
    n = item.get("notice") or {}
    events = {k: d(v) for k, v in (n.get("events") or {}).items()}
    given = n.get("given") or []
    out = []
    for rule in n.get("rules") or []:
        start = events.get(rule.get("from")) or d(rule.get("from"))
        if start is None:
            out.append({**rule, "status": "UNKNOWN", "why": f"no date for {rule.get('from')!r}"})
            continue
        days = rule.get("days")
        judgment = days in (None, "", "promptly")
        try:
            nd = prompt_days if judgment else int(days)
        except (TypeError, ValueError):
            out.append({**rule, "status": "UNKNOWN", "why": f"days not a number: {days!r}"})
            continue
        deadline = add_days(start, nd, rule.get("day_type", "calendar"), holidays)
        gv = [g for g in given if g.get("rule") in (None, "", rule.get("name"))]
        gdates = sorted(x for x in (d(g.get("date")) for g in gv) if x)
        first = gdates[0] if gdates else None
        if first and first <= deadline:
            status = "MET"
        elif first:
            status = "LATE"
        elif deadline < as_of:
            status = "MISSED"
        elif (deadline - as_of).days <= 7:
            status = "DUE_SOON"
        else:
            status = "OPEN"
        if judgment and status in ("LATE", "MISSED"):
            status += "_JUDGMENT"
        out.append({**rule, "start": str(start), "deadline": str(deadline), "notice_date": str(first) if first else None,
                    "days_left": (deadline - as_of).days, "status": status,
                    "basis": ("'promptly': measured against %d days, a judgment call" % prompt_days) if judgment else
                             f"{days} {rule.get('day_type', 'calendar')} days from {rule.get('from')}"})
    order = ["MISSED", "LATE", "MISSED_JUDGMENT", "LATE_JUDGMENT", "DUE_SOON", "OPEN", "UNKNOWN", "MET"]
    worst = min((r["status"] for r in out), key=lambda s: order.index(s) if s in order else 99, default="NONE")
    nxt = sorted((r for r in out if r["status"] in ("OPEN", "DUE_SOON")), key=lambda r: r["deadline"])
    return {"rules": out, "worst": worst, "next_deadline": nxt[0]["deadline"] if nxt else None,
            "next_action": (f"{nxt[0].get('name')} ({nxt[0].get('clause')}) by {nxt[0]['deadline']}" if nxt else None)}


def notice_defects(item: dict, nc: dict, as_of: date, cited_dates: set, corpus: Path, m: dict) -> list:
    out = []
    n = item.get("notice") or {}
    if not n.get("rules") and not n.get("none_reason"):
        out.append(defect("NOTICE_RULES_MISSING", "notice.rules"))
    for r in nc["rules"]:
        if r["status"] == "UNKNOWN":
            out.append(defect("NOTICE_START_UNKNOWN", f"notice.rules[{r.get('name')}]", r.get("why", "")))
    for k, v in (n.get("events") or {}).items():
        dv = d(v)
        if dv is None:
            out.append(defect("NOTICE_START_UNKNOWN", f"notice.events.{k}", f"not a date: {v!r}"))
        elif dv > as_of:
            out.append(defect("NOTICE_DATE_FUTURE", f"notice.events.{k}", str(dv)))
        elif str(dv) not in cited_dates:
            out.append(defect("NOTICE_EVENT_DATE_UNSUPPORTED", f"notice.events.{k}", str(dv)))
    for i, g in enumerate(n.get("given") or []):
        gd = d(g.get("date"))
        if gd and gd > as_of:
            out.append(defect("NOTICE_DATE_FUTURE", f"notice.given[{i}]", str(gd)))
        if gd and g.get("doc") and ok(g):
            sent = email_date(corpus, m, g["doc"])
            if sent and sent != str(gd):
                out.append(defect("NOTICE_GIVEN_DATE_MISMATCH", f"notice.given[{i}]",
                                  f"given {gd}, e-mail sent {sent}"))
    return out


# ---------------- value ----------------


def lohi(x: dict, lo: str, hi: str, single: str | None = None):
    a = x.get(lo, x.get(single) if single else None)
    b = x.get(hi, a)
    return a, b


def rng(a, b, f=None, sep="-") -> str:
    f = f or (lambda x: str(x))
    return f(a) if a == b else f"{f(a)}{sep}{f(b)}"


class Valuer:
    """Values a valuation tree to the cent and checks that every leaf is priced from the records."""

    def __init__(self, quotes: Quotes):
        self.quotes = quotes
        self.defects: list = []
        self.assumed_hi = Decimal("0")

    def basis(self, leaf: dict, where: str, figures: list, assumed_flag: str | None = None) -> None:
        srcs = self.quotes.run(leaf.get("sources") or [], f"{where}.sources", self.defects)
        leaf["sources"] = srcs
        good = [q for q in srcs if isinstance(q, dict) and ok(q)]
        if not good:
            self.defects.append(defect("PRICE_BASIS_MISSING", where, leaf.get("desc", "")))
            return
        nums = set()
        for q in good:
            nums |= numbers_in(q["quote"])
        assumed = bool(assumed_flag and leaf.get(assumed_flag))
        for label, val in figures:
            if val in (None, ""):
                continue
            v = abs(money(val))
            if v and v not in nums and not assumed:
                self.defects.append(defect("PRICE_NUMBER_NOT_IN_SOURCE", f"{where}.{label}", f"{fmt(v)} not in sources"))

    def value(self, v: dict, work: list, where: str = "valuation") -> tuple[Decimal, Decimal]:
        meth = (v or {}).get("method")
        if meth == "unit_price":
            up = money(v["unit_price"])
            ql, qh = lohi(v, "qty_low", "qty_high", "qty")
            lo, hi = (qty(ql) * up).quantize(Decimal("0.01")), (qty(qh) * up).quantize(Decimal("0.01"))
            self.basis(v, where, [("unit_price", v["unit_price"])], "rate_assumed")
            work.append(f"unit price {fmt(up)}/{v.get('unit', 'unit')} x {rng(ql, qh, sep=' to ')} = {rng(lo, hi, fmt, ' to ')}")
            if v.get("rate_assumed"):
                self.assumed_hi += hi
            return lo, hi
        if meth == "tm":
            mk = {k: Decimal(str(x)) for k, x in (v.get("markup_pct") or {}).items()}
            tot_lo = tot_hi = Decimal("0")
            for cat in ("labor", "equipment", "materials", "subcontract", "other"):
                clo = chi = Decimal("0")
                for i, line in enumerate(v.get(cat) or []):
                    w = f"{where}.{cat}[{i}]"
                    if "rate" in line:
                        hl, hh = lohi(line, "hours_low", "hours_high", "hours")
                        r = money(line["rate"])
                        a, b = qty(hl) * r, qty(hh) * r
                        self.basis(line, w, [("rate", line["rate"])], "rate_assumed")
                        assumed = line.get("rate_assumed")
                        work.append(f"  {cat}: {line.get('desc', '')} {rng(hl, hh)} h x {fmt(r)} = {rng(a, b, fmt)}")
                    else:
                        al, ah = lohi(line, "low", "high", "amount")
                        a, b = money(al), money(ah)
                        figs = [("amount", al)] if al == ah else [("low", al), ("high", ah)]
                        if al != ah and not line.get("amount_assumed"):
                            figs = [("low", al)]  # a range: the low end must be in the record
                        self.basis(line, w, figs, "amount_assumed")
                        assumed = line.get("amount_assumed")
                        work.append(f"  {cat}: {line.get('desc', '')} {rng(a, b, fmt)}")
                    pct = mk.get(cat, Decimal("0"))
                    if assumed:
                        self.assumed_hi += b * (1 + pct / 100)
                    clo += a
                    chi += b
                pct = mk.get(cat, Decimal("0"))
                if clo or chi:
                    f_lo, f_hi = clo * pct / 100, chi * pct / 100
                    work.append(f"  {cat} subtotal {rng(clo, chi, fmt)}; fee {pct}% = {rng(f_lo, f_hi, fmt)}")
                    tot_lo += clo + f_lo
                    tot_hi += chi + f_hi
            lo, hi = tot_lo.quantize(Decimal("0.01")), tot_hi.quantize(Decimal("0.01"))
            work.append(f"T&M total {rng(lo, hi, fmt, ' to ')}")
            return lo, hi
        if meth == "lump":
            al, ah = v.get("low", v.get("amount")), v.get("high", v.get("amount"))
            lo, hi = money(al), money(ah)
            self.basis(v, where, [("low", al)] if al == ah or not v.get("amount_assumed") else [], "amount_assumed")
            if v.get("amount_assumed"):
                self.assumed_hi += hi
            work.append(f"lump sum {rng(lo, hi, fmt, ' to ')} ({v.get('basis', 'basis not stated')})")
            return lo, hi
        if meth == "time":
            r = money(v["daily_rate"])
            dl, dh = lohi(v, "days_low", "days_high", "days")
            lo, hi = (qty(dl) * r).quantize(Decimal("0.01")), (qty(dh) * r).quantize(Decimal("0.01"))
            self.basis(v, where, [("daily_rate", v["daily_rate"])], "rate_assumed")
            if v.get("rate_assumed"):
                self.assumed_hi += hi
            work.append(f"time-related cost {rng(dl, dh)} days x {fmt(r)}/day = {rng(lo, hi, fmt, ' to ')} ({v.get('rate_basis', '')})")
            return lo, hi
        if meth == "composite":
            lo = hi = Decimal("0")
            for i, part in enumerate(v.get("parts") or []):
                a, b = self.value(part, work, f"{where}.parts[{i}]")
                lo, hi = lo + a, hi + b
            work.append(f"sum of parts {rng(lo, hi, fmt, ' to ')}")
            return lo, hi
        self.defects.append(defect("VALUE_INVALID", where, f"unknown method {meth!r}"))
        return Decimal("0"), Decimal("0")


# ---------------- per item ----------------


def all_quotes(it: dict) -> list:
    qs = list(it.get("evidence") or []) + list(it.get("contract_basis") or [])
    qs += [g for g in (it.get("notice") or {}).get("given") or [] if isinstance(g, dict)]

    def walk(v):
        if isinstance(v, dict):
            for s in v.get("sources") or []:
                qs.append(s)
            for k, x in v.items():
                if k != "sources":
                    walk(x)
        elif isinstance(v, list):
            for x in v:
                walk(x)
    walk(it.get("valuation") or {})
    return [q for q in qs if isinstance(q, dict) and q.get("quote")]


def check_item(it: dict, ctx: dict) -> dict:
    corpus, m, Q = ctx["corpus"], ctx["m"], ctx["Q"]
    it = dict(it)
    disp = (it.get("disposition") or "claim").lower()
    it["disposition"] = disp
    defects: list = []
    it["evidence"] = Q.run(it.get("evidence"), "evidence", defects)
    it["contract_basis"] = Q.run(it.get("contract_basis"), "contract_basis", defects)
    if it.get("notice"):
        it["notice"] = dict(it["notice"])
        it["notice"]["given"] = Q.run(it["notice"].get("given"), "notice.given", defects)
    ev_ok = [q for q in it["evidence"] if isinstance(q, dict) and ok(q)]
    if not ev_ok:
        defects.append(defect("NO_VERIFIED_EVIDENCE", "evidence"))

    it["co_log"] = match_log(it, ctx["rows"]) if ctx["rows"] else {"verdict": "no change-order log in records",
                                                                   "matches": []}
    it["notice_check"] = check_notice(it, ctx["as_of"], ctx["holidays"], ctx["prompt_days"])
    work: list = []
    lo = hi = Decimal("0")

    if disp == "blocked":
        needs = (it.get("blocked") or {}).get("needs") or []
        if not needs or not all(isinstance(x, dict) and str(x.get("document", "")).strip() for x in needs):
            defects.append(defect("BLOCKED_NO_UNBLOCK_DOC", "blocked.needs"))
        if it.get("valuation"):
            V = Valuer(Q)
            try:
                lo, hi = V.value(dict(it["valuation"]), work)
            except Exception:
                pass  # a partial valuation on a blocked item is information only
            defects += [df for df in V.defects if df["code"] in ("QUOTE_NOT_FOUND", "DOC_NOT_IN_CORPUS")]
    else:
        if not ctx["has_contract"]:
            defects.append(defect("NO_CONTRACT_DOCS", "contract_basis"))
        else:
            cb = [q for q in it["contract_basis"] if isinstance(q, dict) and ok(q)
                  and m["docs"].get(q["doc"], {}).get("kind") in CONTRACT_KINDS and str(q.get("clause", "")).strip()]
            if not cb:
                defects.append(defect("NO_CONTRACT_BASIS", "contract_basis"))
        if not ctx["rows"]:
            defects.append(defect("NO_CO_LOG", "co_log"))
        else:
            ack = it.get("co_log_ack") or {}
            v = it["co_log"]["verdict"]
            if v.startswith(("ALREADY", "POSSIBLE DUPLICATE")):
                acked = {canon_ref(str(ack.get("co", ""))), str(ack.get("co", "")).strip().upper()}
                hit = [x for x in it["co_log"]["matches"] if x["status"] in ("approved", "pending")]
                ids = {canon_ref(x["co"]) for x in hit} | {x["co"].strip().upper() for x in hit}
                if not (ack.get("why") and acked & ids):
                    code = "CO_LOG_DUPLICATE" if v.startswith("ALREADY") else "POSSIBLE_DUPLICATE"
                    defects.append(defect(code, "co_log", "; ".join(f"{x['co']} ({x['status']})" for x in hit)))
        V = Valuer(Q)
        val = dict(it.get("valuation") or {})
        try:
            lo, hi = V.value(val, work)
            it["valuation"] = val
        except (KeyError, TypeError, ValueError, ArithmeticError) as e:
            defects.append(defect("VALUE_INVALID", "valuation", f"{e.__class__.__name__}: {e}"))
        defects += V.defects
        if lo > hi:
            defects.append(defect("VALUE_INVALID", "valuation", "low is above high"))
        if hi <= 0 and not any(df["code"] == "VALUE_INVALID" for df in defects):
            defects.append(defect("VALUE_ZERO", "valuation"))
        if hi > 0 and V.assumed_hi > hi / 2:
            defects.append(defect("MOSTLY_ASSUMED", "valuation", f"{fmt(V.assumed_hi)} of {fmt(hi)} assumed"))
        # prose must not carry its own arithmetic
        allowed = {lo, hi, ((lo + hi) / 2).quantize(Decimal("0.01"))}
        for q in all_quotes(it):
            allowed |= numbers_in(q.get("quote", ""))
        for w in work:
            allowed |= numbers_in(w)
        prose = " ".join(str(x) for x in [it.get("title", ""), it.get("summary", ""), it.get("notice_note", ""),
                                          it.get("risks", ""), (it.get("request") or {}).get("narrative", "")])
        for fig in dollar_figures(prose):
            if fig >= 100 and not any(abs(fig - a) <= 1 for a in allowed):
                defects.append(defect("VALUE_ARITHMETIC", "prose", f"{fmt(fig)} stated; valuation gives "
                                                                    f"{fmt(lo)} to {fmt(hi)}"))
        cited = set()
        for q in all_quotes(it):
            if ok(q):
                cited |= doc_dates(corpus, m, q["doc"])
        defects += notice_defects(it, it["notice_check"], ctx["as_of"], cited, corpus, m)

    it["value_check"] = {"low": str(lo), "high": str(hi), "workings": work}
    it["defects"] = defects
    return it


def check_excluded(ex: dict, ctx: dict) -> dict:
    ex = dict(ex)
    defects: list = []
    ex["evidence"] = ctx["Q"].run(ex.get("evidence"), "evidence", defects)
    if not str(ex.get("reason", "")).strip():
        defects.append(defect("REJECT_NO_REASON", "reason"))
    ex["defects"] = defects
    return ex


# ---------------- main ----------------


def work_order(rnd: int, items: list, excluded: list, findings: str, run_state: str) -> str:
    L = [f"# Repair work order for round {rnd + 1} of {MAX_REPAIR_ROUNDS}", "",
         f"Prior draft: `{findings}`. Edit only the entries below; every other item is final and must not change.",
         "Fix exactly these defects. When a defect is marked REPEATED, the last fix did not work: change approach "
         "(re-read the source page, quote a different record) or, when the records cannot support the item, mark it "
         "blocked with the document that would unblock it, or move it to excluded with the reason.", ""]
    for kind, lst in (("item", items), ("excluded", excluded)):
        for x in lst:
            if x.get("state") != "REPAIR":
                continue
            L.append(f"## {kind} {x.get('id') or x.get('title')}: {x.get('title', '')}")
            for df in x["defects"]:
                rep = " REPEATED" if df.get("repeated") else ""
                L.append(f"- [{df['code']}{rep}] at {df['where']}: {df['detail']}".rstrip(": "))
                L.append(f"  Fix: {df['fix']}")
            L.append("")
    if run_state != "REPAIR":
        L = [f"# No repair needed. Run state: {run_state}.", ""]
    return "\n".join(L) + "\n"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("findings")
    ap.add_argument("corpus")
    ap.add_argument("--out")
    ap.add_argument("--as-of")
    ap.add_argument("--state")
    ap.add_argument("--prompt-days", type=int, default=2, help="days used to test a 'promptly' notice rule")
    a = ap.parse_args()
    corpus = Path(a.corpus)
    m = load_manifest(corpus)
    raw = Path(a.findings).read_bytes()
    f = read_json(a.findings)
    as_of = d(a.as_of or f.get("as_of")) or date.today()
    sp = Path(a.state) if a.state else state_path(corpus)
    st = load_state(sp)
    sha = hashlib.sha256(raw).hexdigest()[:16]
    rounds = st.setdefault("rounds", [])
    if rounds and rounds[-1].get("findings_sha") == sha:
        rnd = rounds[-1]["round"]
        rounds.pop()
    elif rounds and rounds[-1].get("run_state") != "REPAIR":
        rnd = rounds[-1]["round"]  # a re-check after a terminal round is not a repair round
    else:
        rnd = len(rounds) and rounds[-1]["round"] + 1
    prev = {k: set(v.get("defects") or []) for k, v in (rounds[-1]["items"].items() if rounds else [])}

    kinds = {v["kind"] for v in m["docs"].values()}
    ctx = {"corpus": corpus, "m": m, "Q": Quotes(corpus, m), "rows": co_rows(m), "as_of": as_of,
           "holidays": {d(x) for x in f.get("holidays") or []}, "prompt_days": a.prompt_days,
           "has_contract": bool(kinds & CONTRACT_KINDS)}

    items, seen = [], set()
    for raw_it in f.get("items") or []:
        it = check_item(raw_it, ctx)
        if it.get("id") in seen:
            it["defects"].append(defect("DUPLICATE_ID", "id", str(it.get("id"))))
        seen.add(it.get("id"))
        items.append(it)
    excluded = [check_excluded(ex, ctx) for ex in f.get("excluded") or []]

    def settle(x: dict, key: str, done: str) -> None:
        before = prev.get(key, set())
        for df in x["defects"]:
            df["repeated"] = sig(df) in before
        if not x["defects"]:
            x["state"] = done
        elif rnd >= MAX_REPAIR_ROUNDS:
            x["state"] = "EXHAUSTED"
        else:
            x["state"] = "REPAIR"

    for it in items:
        settle(it, f"item:{it.get('id')}", "BLOCKED" if it["disposition"] == "blocked" else "ACCEPTED")
    for i, ex in enumerate(excluded):
        settle(ex, f"excluded:{ex.get('title', i)}", "REJECTED")

    missing = [n for n, ok_ in (("contract documents (general and supplementary conditions, or the subcontract)",
                                 ctx["has_contract"]), ("change-order log", bool(ctx["rows"]))) if not ok_]
    states = [x["state"] for x in items + excluded]
    if missing:
        run_state = "BLOCKED"
    elif "REPAIR" in states:
        run_state = "REPAIR"
    elif "EXHAUSTED" in states:
        run_state = "EXHAUSTED"
    else:
        run_state = "ACCEPTED"

    acc = [i for i in items if i["state"] == "ACCEPTED"]
    tot_lo = sum((Decimal(i["value_check"]["low"]) for i in acc), Decimal("0"))
    tot_hi = sum((Decimal(i["value_check"]["high"]) for i in acc), Decimal("0"))
    count = {s: states.count(s) for s in ("ACCEPTED", "BLOCKED", "REJECTED", "REPAIR", "EXHAUSTED")}
    Q = ctx["Q"]
    summary = {"round": rnd, "repair_rounds_used": rnd, "max_repair_rounds": MAX_REPAIR_ROUNDS,
               "run_state": run_state, "run_blocked_needs": missing, "states": count, "items": len(items),
               "quotes": Q.total, "quotes_verified": Q.ok, "quotes_page_corrected": Q.fixed,
               "quotes_failed": Q.total - Q.ok, "recoverable_low": str(tot_lo), "recoverable_high": str(tot_hi),
               "co_log_rows_read": len(ctx["rows"]),
               "defects": sum(len(x["defects"]) for x in items + excluded)}
    out = {**{k: v for k, v in f.items() if k not in ("items", "excluded")}, "as_of": str(as_of), "items": items,
           "excluded": excluded, "summary": summary}
    dest = Path(a.out) if a.out else Path(a.findings).with_name("checked.json")
    write_json(dest, out)

    work_dir = sp.parent
    write_json(work_dir / "defects.json", {"round": rnd, "run_state": run_state, "defects": [
        {"entry": x.get("id") or x.get("title"), **df} for x in items + excluded for df in x["defects"]]})
    (work_dir / "work-order.md").write_text(work_order(rnd, items, excluded, a.findings, run_state))

    rounds.append({"round": rnd, "at": datetime.now().isoformat(timespec="seconds"), "findings": str(a.findings),
                   "findings_sha": sha, "checked": str(dest), "run_state": run_state, "states": count,
                   "quotes": f"{Q.ok}/{Q.total}",
                   "items": {**{f"item:{x.get('id')}": {"state": x["state"], "defects": [sig(df) for df in x["defects"]]}
                                for x in items},
                             **{f"excluded:{x.get('title', i)}": {"state": x["state"],
                                                                  "defects": [sig(df) for df in x["defects"]]}
                                for i, x in enumerate(excluded)}}})
    st["run_state"] = run_state
    st["as_of"] = str(as_of)
    save_state(sp, st)

    print(f"round {rnd} (max {MAX_REPAIR_ROUNDS} repair rounds); RUN STATE {run_state}; "
          + ", ".join(f"{k} {v}" for k, v in count.items() if v))
    print(f"quotes {Q.ok}/{Q.total} verified ({Q.fixed} page-corrected); accepted value {fmt(tot_lo)} to {fmt(tot_hi)}"
          f"; CO log rows read {len(ctx['rows'])} -> {dest}")
    if missing:
        print("RUN BLOCKED: the records lack " + " and ".join(missing) + ". Nothing can be ACCEPTED until they are added.")
    for x in items + excluded:
        tag = x.get("id") or "excluded"
        line = f"  {x['state']:9} {tag}: {x.get('title', '')[:70]}"
        if x.get("value_check"):
            line += f"  {fmt(Decimal(x['value_check']['low']))}-{fmt(Decimal(x['value_check']['high']))}"
        print(line)
        for df in x["defects"]:
            print(f"      [{df['code']}{' REPEATED' if df['repeated'] else ''}] {df['where']} {df['detail']}"[:220])
    if run_state == "REPAIR":
        print(f"Work order: {work_dir / 'work-order.md'}. Fix exactly those defects, then rerun this command.")
    sys.exit(2 if run_state == "REPAIR" else 0)


if __name__ == "__main__":
    main()
