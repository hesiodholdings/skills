#!/usr/bin/env python3
"""Scan extracted pages and write candidate tables for the equipment check.

Usage: scan.py WORK [--pages WORK/pages] [--out WORK/scan]

Everything here is a CANDIDATE with a verbatim line from the page. Nothing is a finding until you read the page,
decide, and the quote passes verify.py. Writes CSVs plus scan/SUMMARY.md (read that first):
  sections.csv        spec section -> title, document, page range
  tags.csv            every tag mention: tag, doc, page, sheet/label, source class, status hint, line
  register.csv        one row per tag: sources, counts by class, status hints, first quote
  quantities.csv      spec "Number of units / Quantity" statements and the tags listed in that section
  mismatches.csv      spec count or tag list vs tags seen in controls / P&ID / electrical / drawings
  existing.csv        spec equipment locations that name a numbered structure, with EXISTING evidence on drawings
  addenda.csv         addendum items (by number) with cost keywords flagged
  addenda_diff.csv    lines a replaced section or a revised sheet adds (tags, cost words) vs the original
  packages.csv        early works / pre-purchase / owner-furnished / by-others / separate-contract mentions
  submittals.csv      factory and witness tests, O&M, spares, training, warranty, field service, per equipment section
"""
import argparse, csv, os, re, sys
from collections import defaultdict, Counter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bslib import Bidset, oneline, norm, find_tags, section_of_label, parse_count

STATUS_WORDS = [("future", re.compile(r"\bFUTURE\b|\(F\)", re.I)),
                ("existing", re.compile(r"\bEXIST(?:ING|\.)?\b|\(E\)|\bEXIST\b", re.I)),
                ("spare", re.compile(r"\bSPARE\b|\bSTANDBY\b|\bSHELF\b", re.I)),
                ("relocated", re.compile(r"\bRELOCAT", re.I)),
                ("by others", re.compile(r"\bBY OTHERS\b|\bOWNER[- ]FURNISHED\b|\bN\.?I\.?C\.?\b", re.I)),
                ("demolish", re.compile(r"\bDEMO(?:LISH|LITION)?\b|\bREMOVE(?:D)?\b|\bABANDON", re.I))]
IO_HEADER = re.compile(r"\b(Existing|New|Future|Spare|Relocated)\s+(?:P&ID\s+|I/?O\s+)?Tag\b", re.I)
IO_END = re.compile(r"Descri\w*|\bDescription\b", re.I)
EQUIP_NOUN = r"PUMPS?|BLOWERS?|MIXERS?|MOTORS?|GATES?|VALVES?|SCREENS?|COMPRESSORS?|FANS?|DRIVES?|ANALY[SZ]ERS?|METERS?|PANELS?|MECHANISMS?|CLARIFIERS?|DIFFUSERS?|GENERATORS?|CONVEYORS?|PRESSES?|CENTRIFUGES?|HOISTS?|CRANES?|FLOCCULATORS?|EQUIPMENT|UNITS?|VFDS?"
COST = re.compile(r"allowance|witness|factory (?:acceptance |performance )?test|shop test|source quality|spare|training|"
                  r"warrant|extended|field service|start-?up|performance test|\$\s?\d|lump sum|unit price|bid item|"
                  r"additional|special tool|O&M|operation and maintenance", re.I)
PKG = re.compile(r"early works?(?: package)?|\bEWP\b|pre-?purchas\w*|pre-?select\w*|pre-?negotiat\w*|pre-?procure\w*|"
                 r"owner[- ]furnished|furnished by (?:the )?owner|owner[- ]procured|by others|under (?:a )?separate contract|"
                 r"previously (?:procured|purchased|furnished|installed)|(?:installed|furnished|provided|selected) (?:during|under|in) (?:the )?(?:phase|early|prior|previous|separate)|"
                 r"not in contract|\bN\.I\.C\.|assign(?:ed|ment) (?:of|to) (?:the )?contractor|GMP|bid package|contract package", re.I)
SUBM = [("factory/witness test", re.compile(r"witness|factory (?:acceptance |performance )?test|shop test|source quality control|"
                                             r"performance test|certified (?:shop |pump )?test|run-?in test", re.I)),
        ("O&M", re.compile(r"\bO&M\b|operation (?:and|&) maintenance (?:manual|data)", re.I)),
        ("spares", re.compile(r"spare parts?|special tools|spare\b", re.I)),
        ("training", re.compile(r"\btraining\b|instruction of owner", re.I)),
        ("warranty", re.compile(r"warrant(?:y|ies)|guarantee", re.I)),
        ("field service", re.compile(r"manufacturer'?s (?:field |service )?representative|field service|start-?up|"
                                     r"installation (?:check|inspection|certif)", re.I))]
QTY = re.compile(r"^(?:number of (?:units|pumps|blowers|mixers|duty units|units required)|quantity(?: required)?|"
                 r"no\. of units|units required|number required|total (?:number of )?units)\b[ .:]*(.*)$", re.I)
TAGLIST = re.compile(r"^(?:equipment )?tag(?: number)?s?(?: numbers?)?\b[ .:]*", re.I)
LOC = re.compile(r"^(?:equipment )?location\b[ .:]*(.*)$", re.I)

def classify(doc_kind, row, section):
    t = row["text"]
    lab = (row.get("label") or "").upper()
    io_points = len(re.findall(r"\b[A-Z]{2,6}\d{4,5}[A-Z]?-[A-Z]{1,4}\b", t))
    if io_points >= 8 or IO_HEADER.search(t) or re.search(r"\bI/?O (?:LIST|SCHEDULE)\b", t, re.I):
        return "controls"
    if row["drawing"]:
        if lab[:1] in ("I", "N") or re.search(r"P&ID|PROCESS AND INSTRUMENTATION|PIPING AND INSTRUMENTATION", t):
            return "P&ID"
        if lab[:1] == "E":
            return "electrical"
        return "drawing"
    if re.match(r"^(136|137|409|406|40 9|40 6)", section or ""):
        return "controls"
    if re.match(r"^(16|26|33 7)", section or ""):
        return "electrical"
    return "spec"

def is_sheet_ref(tag):
    """I-0017, M-9702, C-201 style drawing references, not equipment."""
    return bool(re.match(r"^[A-Z]{1,2}-(?:0\d{3}|\d{3})[A-Z]?$", tag)) or bool(re.match(r"^[GCYSALDX]-\d{4}[A-Z]?$", tag))

def lines_with(text):
    return [l for l in (x.strip() for x in text.split("\n")) if l]

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("work")
    ap.add_argument("--pages")
    ap.add_argument("--out")
    a = ap.parse_args()
    pages_dir = a.pages or os.path.join(a.work, "pages")
    out = a.out or os.path.join(a.work, "scan")
    os.makedirs(out, exist_ok=True)
    bs = Bidset(pages_dir)

    # ---------- pass 1: page meta, sections ----------
    meta = {}  # (doc,page) -> dict
    sections = {}  # section -> {title, doc, first, last}
    base_sheets = {}  # sheet label -> (doc, page) in non-addendum drawing docs
    for doc, dm in bs.docs.items():
        cur = ""
        for row in bs.pages(doc):
            n = row["page"]
            sec = ""
            if not row["drawing"]:
                sec = section_of_label(row.get("label", ""))
                m = re.search(r"^\s*SECTION\s+(\d{5}[A-Z]?|\d{2} \d{2} \d{2}(?:\.\d{2})?[A-Z]?)\s*$", row["text"], re.M)
                if m and not sec:
                    sec = m.group(1)
                if sec:
                    cur = sec
                else:
                    sec = cur
                if sec:
                    s = sections.setdefault((sec, doc), {"title": "", "first": n, "last": n})
                    s["last"] = n
                    if not s["title"]:
                        m2 = re.search(r"^\s*SECTION\s+" + re.escape(sec) + r"\s*\n+\s*(.+)", row["text"], re.M)
                        if m2:
                            s["title"] = oneline(m2.group(1))[:80]
            else:
                cur = ""
                if dm["kind"] != "addendum" and row.get("label"):
                    base_sheets.setdefault(row["label"], (doc, n))
            meta[(doc, n)] = {"section": sec, "cls": classify(dm["kind"], row, sec), "kind": dm["kind"],
                              "label": row.get("label", ""), "drawing": row["drawing"]}

    with open(os.path.join(out, "sections.csv"), "w", newline="") as f:
        w = csv.writer(f); w.writerow(["section", "title", "doc", "first_page", "last_page"])
        for (sec, doc), s in sorted(sections.items(), key=lambda x: (x[0][1], x[1]["first"])):
            w.writerow([sec, s["title"], doc, s["first"], s["last"]])

    # ---------- pass 2: tags ----------
    mentions = defaultdict(list)
    with open(os.path.join(out, "tags.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["tag", "doc", "page", "label", "section", "class", "addendum", "status_hint", "line"])
        for doc in bs.docs:
            for row in bs.pages(doc):
                n, t = row["page"], row["text"]
                m = meta[(doc, n)]
                regions = []
                if m["cls"] == "controls":
                    hs = list(IO_HEADER.finditer(t))
                    for i, h in enumerate(hs):
                        end_m = IO_END.search(t, h.end())
                        nxt = hs[i + 1].start() if i + 1 < len(hs) else len(t)
                        end = min(end_m.start() if end_m else len(t), nxt)
                        regions.append((h.end(), end, h.group(1).lower()))
                seen = set()
                for tag, s, e, sig in find_tags(t):
                    ls = t.rfind("\n", 0, s) + 1
                    le = t.find("\n", e); le = len(t) if le < 0 else le
                    line = t[ls:le].strip()
                    nxt_end = t.find("\n", le + 1); nxt_end = len(t) if nxt_end < 0 else nxt_end
                    nxt_line = t[le + 1:nxt_end].strip()
                    ctx = line + (" " + nxt_line if 0 < len(nxt_line) <= 24 else "")
                    hint = ""
                    for r0, r1, lab in regions:
                        if r0 <= s < r1:
                            hint = lab if lab != "new" else "new (I/O list)"
                    if not hint:
                        hits = [name for name, rx in STATUS_WORDS if rx.search(ctx)]
                        hint = ",".join(hits)
                    key = (tag, hint, line)
                    if key in seen:
                        continue
                    seen.add(key)
                    rec = {"tag": tag, "doc": doc, "page": n, "label": m["label"], "section": m["section"], "class": m["cls"],
                           "addendum": "yes" if m["kind"] == "addendum" else "", "hint": hint, "line": line[:300], "sig": sig}
                    mentions[tag].append(rec)
                    w.writerow([tag, doc, n, m["label"], m["section"], m["cls"], rec["addendum"], hint, rec["line"]])

    # Drop "tags" that are really sheet numbers or appear only as sheet references.
    sheet_labels = {mm["label"] for mm in meta.values() if mm["drawing"] and mm["label"]}
    for tag in list(mentions):
        if tag in sheet_labels or is_sheet_ref(tag):
            del mentions[tag]

    def cite(r):
        return f'{r["doc"]} p.{r["page"]}' + (f' ({r["label"]})' if r["label"] else "")

    with open(os.path.join(out, "register.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["tag", "prefix", "mentions", "pages", "spec", "controls", "P&ID", "electrical", "drawing", "in_addenda",
                    "status_hints", "spec_sections", "first_cite", "first_line", "all_cites"])
        for tag in sorted(mentions, key=lambda x: (x.split("-")[0], x)):
            rs = mentions[tag]
            pages = {(r["doc"], r["page"]) for r in rs}
            by = Counter(r["class"] for r in rs)
            hints = Counter(h for r in rs for h in r["hint"].split(",") if h)
            secs = sorted({r["section"] for r in rs if r["class"] == "spec" and r["section"]})
            first = sorted(rs, key=lambda r: (r["class"] != "spec", r["addendum"] == "yes", r["doc"], r["page"]))[0]
            w.writerow([tag, tag.split("-")[0], len(rs), len(pages), by["spec"], by["controls"], by["P&ID"], by["electrical"],
                        by["drawing"], sum(1 for r in rs if r["addendum"]), "; ".join(f"{k} x{v}" for k, v in hints.most_common()),
                        " ".join(secs), cite(first), first["line"], " | ".join(sorted({cite(r) for r in rs}))[:2000]])

    # ---------- quantities and spec tag lists per section ----------
    sec_tags = defaultdict(set)  # section -> tags listed on its spec pages
    sec_pages = defaultdict(list)
    for tag, rs in mentions.items():
        for r in rs:
            if r["class"] == "spec" and r["section"]:
                sec_tags[r["section"]].add(tag)
    qty_rows, loc_rows = [], []
    for doc in bs.docs:
        for row in bs.pages(doc):
            m = meta[(doc, row["page"])]
            if row["drawing"] or m["cls"] not in ("spec", "electrical"):
                continue
            ls = lines_with(row["text"])
            for i, l in enumerate(ls):
                mq = QTY.match(l)
                if mq:
                    val = mq.group(1).strip()
                    k = i
                    while not val and k + 1 < len(ls) and k < i + 2:
                        k += 1; val = ls[k]
                    cnt = parse_count(val)
                    if cnt is not None and cnt < 500:
                        quote = oneline(" ".join(ls[i:k + 1]))
                        qty_rows.append({"section": m["section"], "doc": doc, "page": row["page"], "label": m["label"],
                                         "count": cnt, "quote": quote})
                ml = LOC.match(l)
                if ml:
                    val = ml.group(1).strip()
                    k = i
                    if not val and i + 1 < len(ls):
                        k = i + 1; val = ls[k]
                        # table cells may wrap one more line
                        if k + 1 < len(ls) and len(ls[k + 1]) < 40 and not re.search(r":|\.$", ls[k + 1]) and ls[k + 1][:1].islower():
                            k += 1; val += " " + ls[k]
                    if val and len(val) < 160:
                        loc_rows.append({"section": m["section"], "doc": doc, "page": row["page"], "label": m["label"],
                                         "value": val, "quote": oneline(" ".join(ls[i:k + 1]))})
    with open(os.path.join(out, "quantities.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["section", "doc", "page", "label", "stated_count", "quote", "tags_listed_in_section", "n_tags_listed"])
        for q in qty_rows:
            tl = sorted(sec_tags.get(q["section"], []))
            w.writerow([q["section"], q["doc"], q["page"], q["label"], q["count"], q["quote"], " ".join(tl)[:1500], len(tl)])

    # ---------- mismatches ----------
    def num(tag):
        m = re.search(r"-(\d+)", tag); return m.group(1) if m else ""
    mm_rows = []
    qty_by_sec = defaultdict(list)
    for q in qty_rows:
        qty_by_sec[q["section"]].append(q)
    for sec, tags in sec_tags.items():
        if len(tags) < 2 and sec not in qty_by_sec:
            continue
        prefixes = Counter(t.split("-")[0] for t in tags)
        for pre, npre in prefixes.items():
            if npre < 2:
                continue
            spec_set = {t for t in tags if t.split("-")[0] == pre}
            areas = {num(t)[:2] for t in spec_set}
            others = defaultdict(set)
            fut = set()
            for tag, rs in mentions.items():
                if tag.split("-")[0] != pre or num(tag)[:2] not in areas:
                    continue
                for r in rs:
                    if r["class"] != "spec":
                        others[r["class"]].add(tag)
                    if "future" in r["hint"]:
                        fut.add(tag)
            qs = [q for q in qty_by_sec.get(sec, [])]
            stated = sorted({q["count"] for q in qs})
            for cls, oset in others.items():
                extra = sorted(oset - spec_set)
                missing = sorted(spec_set - oset)
                if not extra and not (missing and cls in ("controls", "P&ID")) and not (stated and len(spec_set) not in stated):
                    continue
                pages = sorted({cite(r) for t in extra for r in mentions[t] if r["class"] == cls})[:12]
                mm_rows.append({"section": sec, "prefix": pre, "class": cls, "spec_stated": " / ".join(map(str, stated)),
                                "spec_tags": len(spec_set), "other_tags": len(oset), "extra_in_other": " ".join(extra),
                                "extra_flagged_future": " ".join(t for t in extra if t in fut),
                                "missing_in_other": " ".join(missing) if cls in ("controls", "P&ID", "electrical") else "",
                                "spec_qty_quote": " | ".join(f'{q["doc"]} p.{q["page"]}: "{q["quote"]}"' for q in qs)[:600],
                                "where_extra": " | ".join(pages)})
            if stated and len(spec_set) not in stated and not others:
                mm_rows.append({"section": sec, "prefix": pre, "class": "spec", "spec_stated": " / ".join(map(str, stated)),
                                "spec_tags": len(spec_set), "other_tags": 0, "extra_in_other": "", "extra_flagged_future": "",
                                "missing_in_other": "", "spec_qty_quote": " | ".join(f'{q["doc"]} p.{q["page"]}: "{q["quote"]}"' for q in qs)[:600],
                                "where_extra": ""})
    def mm_rank(r):
        return (-(len(r["extra_flagged_future"].split())), -len(r["extra_in_other"].split()), r["section"])
    mm_rows.sort(key=mm_rank)
    cols = ["section", "prefix", "class", "spec_stated", "spec_tags", "other_tags", "extra_in_other", "extra_flagged_future",
            "missing_in_other", "spec_qty_quote", "where_extra"]
    with open(os.path.join(out, "mismatches.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=cols); w.writeheader(); w.writerows(mm_rows)

    # ---------- existing structures ----------
    page_norm = {}
    def ptext(doc, n):
        k = (doc, n)
        if k not in page_norm:
            page_norm[k] = oneline(bs.page(doc, n)["text"])
        return page_norm[k]
    exist_line = re.compile(r"[^.\n]{0,100}\bEXIST(?:ING)?\b[^.\n]{0,100}", re.I)
    ex_rows = []
    drawing_pages = [(d, r["page"]) for d in bs.docs for r in bs.pages(d) if r["drawing"]]
    for L in loc_rows:
        v = L["value"]
        m = re.match(r"^(.*?[A-Za-z])s?\s+((?:No\.?\s*)?\d+[A-Z]?(?:\s*(?:,|and|&|through|thru|-|to)\s*(?:and\s+)?\d+[A-Z]?)*)\b", v)
        if not m:
            continue
        base = re.sub(r"s$", "", m.group(1).strip(), flags=re.I)
        if len(base) < 4:
            continue
        nums = re.findall(r"\d+[A-Z]?", m.group(2))
        rng = re.search(r"(\d+)\s*(?:through|thru|-|to)\s*(\d+)", m.group(2))
        if rng and int(rng.group(2)) - int(rng.group(1)) < 40:
            nums = [str(i) for i in range(int(rng.group(1)), int(rng.group(2)) + 1)]
        for nn in nums:
            name = f"{base} {nn}"
            rx = re.compile(r"\b" + re.escape(base).replace(r"\ ", r"\s+") + r"s?\s+(?:NO\.?\s*)?" + re.escape(nn) + r"\b", re.I)
            noun = re.sub(r"\b(stations?|buildings?|basins?|structures?|rooms?|vaults?|box(?:es)?|facilit(?:y|ies)|houses?|tanks?|wet ?wells?|areas?|galler(?:y|ies)|channels?)\b", "", base, flags=re.I).strip() or base
            noun_rx = re.compile(re.escape(noun).replace(r"\ ", r"\s+"), re.I)
            hits, ev = [], []
            for d, n in drawing_pages:
                t = ptext(d, n)
                if not rx.search(t):
                    continue
                hits.append(f"{d} p.{n}")
                lab = meta[(d, n)]["label"]
                best = []
                for mx in re.finditer(r"\bEXIST(?:ING)?\b", t, re.I):
                    win = t[max(0, mx.start() - 90): mx.end() + 90]
                    score = (2 if noun_rx.search(win) else 0) + (2 if re.search(r"\bNEW\b|\bINSTALL|\bPROVIDE", win, re.I) else 0) \
                        + (1 if rx.search(win) else 0) + (1 if re.search(EQUIP_NOUN, win, re.I) else 0)
                    if score >= 3:
                        best.append((score, win))
                if best:
                    best.sort(key=lambda x: -x[0])
                    ev.append((best[0][0], f"{d} p.{n} ({lab}): ...{best[0][1]}..."))
                for mi in re.finditer(r"\b(?:INSTALL|PROVIDE|RELOCATE)\b.{0,80}?\b(?:AT|IN|INTO)\b.{0,20}?" + rx.pattern, t, re.I):
                    ev.append((7, f"{d} p.{n} ({lab}): ...{mi.group(0)}..."))
            ev = [e for _, e in sorted(ev, key=lambda x: -x[0])]
            ex_rows.append({"section": L["section"], "doc": L["doc"], "page": L["page"], "label": L["label"],
                            "location_quote": L["quote"], "structure": name, "drawing_pages_naming_it": len(hits),
                            "existing_evidence": " ### ".join(ev[:6])[:3000], "score": len(ev)})
    ex_rows.sort(key=lambda r: (r["existing_evidence"] == "", -r.pop("score"), r["section"]))
    with open(os.path.join(out, "existing.csv"), "w", newline="") as f:
        cols = ["section", "doc", "page", "label", "location_quote", "structure", "drawing_pages_naming_it", "existing_evidence"]
        w = csv.DictWriter(f, fieldnames=cols); w.writeheader(); w.writerows(ex_rows)

    # ---------- addenda ----------
    add_rows, diff_rows = [], []
    orig_lines = defaultdict(set)
    for (sec, doc), s in sections.items():
        if bs.docs[doc]["kind"] == "addendum":
            continue
        for n in range(s["first"], s["last"] + 1):
            for l in lines_with(bs.page(doc, n)["text"]):
                orig_lines[sec].add(norm(l))
    for doc, dm in bs.docs.items():
        if dm["kind"] != "addendum":
            continue
        for row in bs.pages(doc):
            n, t = row["page"], row["text"]
            m = meta[(doc, n)]
            if row["drawing"]:
                lab = m["label"]
                if lab and lab in base_sheets:
                    bd, bn = base_sheets[lab]
                    old = {x[0] for x in find_tags(bs.page(bd, bn)["text"]) if not is_sheet_ref(x[0]) and x[0] not in sheet_labels}
                    new = {x[0] for x in find_tags(t) if not is_sheet_ref(x[0]) and x[0] not in sheet_labels}
                    added, removed = sorted(new - old), sorted(old - new)
                    if added or removed:
                        diff_rows.append({"addendum": doc, "page": n, "label": lab, "kind": "revised sheet",
                                          "original": f"{bd} p.{bn}", "added": " ".join(added)[:800],
                                          "removed": " ".join(removed)[:800], "line": ""})
                continue
            # numbered items on addendum narrative pages
            ls = lines_with(t)
            narrative = sum(1 for l in ls if re.match(r"^\d{1,3}\.\s*(Section|Sheet|Drawing|Specification|Bid Form|Article|Document)\b", l, re.I)) >= 1 and (not m["section"] or m["section"].startswith("009") or re.search(r"addendum", t[:400] + t[-400:], re.I))
            items, cur = [], None
            for l in ls:
                mi = re.match(r"^(\d{1,3})\.\s*(.*)$", l)
                if mi and (re.search(r"\b(Section|Sheet|Drawing|Specification|Article|Paragraph|Bid Form|Item)\b", l, re.I) or
                           (cur is None)):
                    if cur:
                        items.append(cur)
                    cur = [mi.group(1), mi.group(2)]
                elif cur:
                    if re.match(r"^(Section 009\d\d|Page \d+ of \d+|Addendum\b)", l) and len(l) < 60:
                        continue
                    cur[1] += " " + l
            if cur:
                items.append(cur)
            for no, text in (items if narrative else []):
                text = oneline(text)
                secm = re.search(r"Section\s+(\d{5}[A-Z]?|\d{2} \d{2} \d{2}(?:\.\d{2})?)", text)
                flags = sorted({x.group(0).lower() for x in COST.finditer(text)})
                tags = sorted({x[0] for x in find_tags(text)})
                add_rows.append({"addendum": doc, "page": n, "item": no, "section": secm.group(1) if secm else "",
                                 "cost_flags": ", ".join(flags), "tags": " ".join(tags), "text": text[:1500]})
            # replaced-section diff
            sec = m["section"]
            if sec and sec in orig_lines:
                for l in ls:
                    if norm(l) in orig_lines[sec] or len(l) < 4:
                        continue
                    tg = sorted({x[0] for x in find_tags(l) if not is_sheet_ref(x[0])})
                    cf = sorted({x.group(0).lower() for x in COST.finditer(l)})
                    fut = re.search(r"\bfuture\b", l, re.I)
                    if tg or cf or fut:
                        diff_rows.append({"addendum": doc, "page": n, "label": m["label"], "kind": f"section {sec} line not in original",
                                          "original": sec, "added": " ".join(tg), "removed": "",
                                          "line": l[:300] + (f"  [cost: {', '.join(cf)}]" if cf else "") + ("  [future]" if fut else "")})
    add_rows.sort(key=lambda r: (r["cost_flags"] == "", r["addendum"], r["page"]))
    with open(os.path.join(out, "addenda.csv"), "w", newline="") as f:
        cols = ["addendum", "page", "item", "section", "cost_flags", "tags", "text"]
        w = csv.DictWriter(f, fieldnames=cols); w.writeheader(); w.writerows(add_rows)
    with open(os.path.join(out, "addenda_diff.csv"), "w", newline="") as f:
        cols = ["addendum", "page", "label", "kind", "original", "added", "removed", "line"]
        w = csv.DictWriter(f, fieldnames=cols); w.writeheader(); w.writerows(diff_rows)

    # ---------- packages ----------
    pk_rows = []
    line_freq = Counter()
    for doc in bs.docs:
        for row in bs.pages(doc):
            for l in set(x.strip() for x in row["text"].split("\n")):
                if PKG.search(l):
                    line_freq[l] += 1
    for doc in bs.docs:
        for row in bs.pages(doc):
            t = row["text"]
            m = meta[(doc, row["page"])]
            ls = t.split("\n")
            for i, l in enumerate(ls):
                if line_freq[l.strip()] > 8:  # running header/footer, not a scope statement
                    continue
                for mp in PKG.finditer(l):
                    ctx = oneline(" ".join(ls[max(0, i - 2): i + 3]))
                    eq = bool(re.search(EQUIP_NOUN, oneline(" ".join(ls[max(0, i - 8): i + 5])), re.I))
                    pk_rows.append({"doc": doc, "page": row["page"], "label": m["label"], "section": m["section"],
                                    "class": m["cls"], "keyword": mp.group(0), "equipment_word_nearby": "yes" if eq else "",
                                    "section_tags": " ".join(sorted(sec_tags.get(m["section"], [])))[:300],
                                    "context": ctx[:500]})
                    break
    pk_rows.sort(key=lambda r: (r["section_tags"] == "", r["equipment_word_nearby"] != "yes", r["class"] != "spec", r["doc"], r["page"]))
    with open(os.path.join(out, "packages.csv"), "w", newline="") as f:
        cols = ["doc", "page", "label", "section", "class", "keyword", "equipment_word_nearby", "section_tags", "context"]
        w = csv.DictWriter(f, fieldnames=cols); w.writeheader(); w.writerows(pk_rows)

    # ---------- submittals per equipment section ----------
    equip_secs = {s for s, t in sec_tags.items() if t} | set(qty_by_sec)
    sb_rows = []
    for (sec, doc), s in sections.items():
        if sec not in equip_secs:
            continue
        for n in range(s["first"], s["last"] + 1):
            ls = lines_with(bs.page(doc, n)["text"])
            for i, l in enumerate(ls):
                for kind, rx in SUBM:
                    if rx.search(l):
                        ctx = oneline(" ".join(ls[i:i + 3]))
                        sb_rows.append({"section": sec, "title": s["title"], "doc": doc, "page": n,
                                        "label": meta[(doc, n)]["label"], "type": kind, "context": ctx[:400]})
                        break
    with open(os.path.join(out, "submittals.csv"), "w", newline="") as f:
        cols = ["section", "title", "doc", "page", "label", "type", "context"]
        w = csv.DictWriter(f, fieldnames=cols); w.writeheader(); w.writerows(sb_rows)

    # ---------- summary ----------
    S = []
    S.append("# Scan summary (candidates only; confirm each on its page before it becomes a finding)\n")
    tot = sum(d["pages"] for d in bs.docs.values())
    S.append(f"{len(bs.docs)} documents, {tot} pages. Tags found: {len(mentions)}. Spec sections: {len({s for s, _ in sections})}.")
    empties = sum(len(d["empty_pages"]) for d in bs.docs.values())
    if empties:
        S.append(f"Pages without a text layer (not searched): {empties}. Say so in the answer.")
    S.append("\n## Documents\n")
    for d, dm in bs.docs.items():
        S.append(f"- `{d}`: {dm['pages']} pages, {dm['kind']}")
    S.append("\n## Count mismatches, spec vs other sources (top 25 of %d; mismatches.csv)\n" % len(mm_rows))
    for r in mm_rows[:25]:
        S.append(f"- {r['section']} {r['prefix']}: spec states {r['spec_stated'] or '-'}, spec lists {r['spec_tags']} tags; "
                 f"{r['class']} shows {r['other_tags']}. Extra: {r['extra_in_other'] or '-'}"
                 f"{' (FUTURE: ' + r['extra_flagged_future'] + ')' if r['extra_flagged_future'] else ''}"
                 f"{'; missing there: ' + r['missing_in_other'] if r['missing_in_other'] else ''}. Where: {r['where_extra'][:200]}"
                 f"{'. Spec: ' + r['spec_qty_quote'][:220] if r['spec_qty_quote'] else ''}")
    S.append("\n## New equipment located in numbered structures with EXISTING nearby on drawings (existing.csv)\n")
    for r in [x for x in ex_rows if x["existing_evidence"]][:20]:
        S.append(f"- {r['section']} ({r['doc']} p.{r['page']}): \"{r['location_quote']}\" -> {r['structure']}, "
                 f"on {r['drawing_pages_naming_it']} drawing pages. Evidence: {r["existing_evidence"][:700]}")
    S.append("\n## Addendum items with cost words (addenda.csv; %d items total)\n" % len(add_rows))
    for r in [x for x in add_rows if x["cost_flags"]][:30]:
        S.append(f"- {r['addendum']} p.{r['page']} item {r['item']} [{r['cost_flags']}]: {r['text'][:260]}")
    S.append("\n## Addenda adding tags or cost lines vs the original (addenda_diff.csv; %d rows, first 25)\n" % len(diff_rows))
    for r in diff_rows[:25]:
        S.append(f"- {r['addendum']} p.{r['page']} {r['label']} {r['kind']}: +{r['added'][:160]} -{r['removed'][:120]} {r['line'][:160]}")
    S.append("\n## Contract-package mentions in equipment sections / near equipment (packages.csv; %d rows, first 30 distinct)\n" % len(pk_rows))
    shown = set()
    for r in [x for x in pk_rows if x["equipment_word_nearby"] or x["section_tags"]]:
        if r["context"][:80] in shown or len(shown) >= 30:
            continue
        shown.add(r["context"][:80])
        S.append(f"- {r['doc']} p.{r['page']} {r['section']} [{r['keyword']}]: {r['context'][:240]}")
    S.append("\n## Submittal / test lines: %d across %d equipment sections (submittals.csv)\n" % (len(sb_rows), len({r['section'] for r in sb_rows})))
    wit = [r for r in sb_rows if re.search(r"witness", r["context"], re.I)]
    for r in wit[:15]:
        S.append(f"- {r['section']} {r['title']} {r['doc']} p.{r['page']}: {r['context'][:200]}")
    S.append("\nNext: open each candidate page with show.py, decide, and copy the exact words into findings.json.")
    open(os.path.join(out, "SUMMARY.md"), "w").write("\n".join(S) + "\n")
    print(f"scan -> {out}: {len(mentions)} tags, {len(mm_rows)} mismatch candidates, {len([x for x in ex_rows if x['existing_evidence']])} existing-structure candidates, "
          f"{len(add_rows)} addendum items, {len(diff_rows)} addendum diff rows, {len(pk_rows)} package mentions, {len(sb_rows)} submittal lines")
    print(f"Read {os.path.join(out, 'SUMMARY.md')} first.")

if __name__ == "__main__":
    main()
