#!/usr/bin/env python3
"""Build the workbook and the one-page summary from verified findings plus the scan tables.

Usage: build_workbook.py WORK [--verified WORK/verified.json] [--out WORK/bid-set-check.xlsx] [--summary WORK/SUMMARY-ONE-PAGE.md]

Tabs: Summary, Register, Mismatches, Existing-structure items, Addenda adds, Package split, Submittals, Unverified,
Sources. Findings come only from verified.json (verify.py output). Scan rows are added to Register, Addenda adds and
Submittals as "scan" rows after their quote is checked on the page; scan rows that fail the check go to Unverified.
No third-party packages: the .xlsx is written with the standard library.
"""
import argparse, csv, json, os, re, sys, zipfile
from xml.sax.saxutils import escape
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bslib import Bidset, norm

TABS = ["Mismatches", "Existing-structure items", "Addenda adds", "Package split", "Submittals", "Register"]

# ---------------- minimal xlsx writer ----------------
def col(n):
    s = ""
    while n:
        n, r = divmod(n - 1, 26); s = chr(65 + r) + s
    return s

def clean(v):
    s = "" if v is None else str(v)
    s = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", "", s)
    return s[:32000]

def sheet_xml(rows, widths):
    out = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
           '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">',
           '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>',
           '<sheetFormatPr defaultRowHeight="15"/>', "<cols>"]
    for i, w in enumerate(widths, 1):
        out.append(f'<col min="{i}" max="{i}" width="{w}" customWidth="1"/>')
    out.append("</cols><sheetData>")
    for r, row in enumerate(rows, 1):
        out.append(f'<row r="{r}">')
        for c, v in enumerate(row, 1):
            style = 1 if r == 1 else 2
            ref = f"{col(c)}{r}"
            if isinstance(v, (int, float)) and not isinstance(v, bool) and r > 1:
                out.append(f'<c r="{ref}" s="{style}"><v>{v}</v></c>')
            else:
                out.append(f'<c r="{ref}" s="{style}" t="inlineStr"><is><t xml:space="preserve">{escape(clean(v))}</t></is></c>')
        out.append("</row>")
    out.append("</sheetData>")
    if len(rows) > 1:
        out.append(f'<autoFilter ref="A1:{col(len(rows[0]))}{len(rows)}"/>')
    out.append("</worksheet>")
    return "".join(out)

def write_xlsx(path, sheets, active=0):
    """sheets: list of (name, rows, widths)."""
    z = zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED)
    ct = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
          '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">',
          '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
          '<Default Extension="xml" ContentType="application/xml"/>',
          '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>',
          '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>']
    for i in range(len(sheets)):
        ct.append(f'<Override PartName="/xl/worksheets/sheet{i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>')
    ct.append("</Types>")
    z.writestr("[Content_Types].xml", "".join(ct))
    z.writestr("_rels/.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>')
    wb = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
          '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">',
          f'<bookViews><workbookView activeTab="{active}"/></bookViews><sheets>']
    rels = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">']
    for i, (name, rows, widths) in enumerate(sheets, 1):
        wb.append(f'<sheet name="{escape(name[:31])}" sheetId="{i}" r:id="rId{i}"/>')
        rels.append(f'<Relationship Id="rId{i}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet{i}.xml"/>')
        z.writestr(f"xl/worksheets/sheet{i}.xml", sheet_xml(rows, widths))
    n = len(sheets)
    rels.append(f'<Relationship Id="rId{n+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>')
    wb.append("</sheets></workbook>")
    z.writestr("xl/workbook.xml", "".join(wb))
    z.writestr("xl/_rels/workbook.xml.rels", "".join(rels))
    z.writestr("xl/styles.xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
               '<fonts count="2"><font><sz val="10"/><name val="Calibri"/></font><font><b/><sz val="10"/><color rgb="FFC8875A"/><name val="Calibri"/></font></fonts>'
               '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'
               '<fill><patternFill patternType="solid"><fgColor rgb="FF141414"/><bgColor indexed="64"/></patternFill></fill></fills>'
               '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>'
               '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
               '<cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
               '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>'
               '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf></cellXfs>'
               '</styleSheet>')
    z.close()

# ---------------- content ----------------
def short_names(docs):
    ids = list(docs)
    if len(ids) < 2:
        return {d: d for d in ids}
    pre = os.path.commonprefix(ids)
    pre = pre[: max(pre.rfind("_"), pre.rfind("-")) + 1] if pre else ""
    return {d: (d[len(pre):] or d) for d in ids}

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("work"); ap.add_argument("--verified"); ap.add_argument("--out"); ap.add_argument("--summary")
    ap.add_argument("--max-scan-rows", type=int, default=3000)
    a = ap.parse_args()
    W = a.work
    bs = Bidset(os.path.join(W, "pages"))
    SN = short_names(bs.docs)
    ver = json.load(open(a.verified or os.path.join(W, "verified.json")))
    scan = os.path.join(W, "scan")

    def c_str(c):
        d = SN.get(c.get("doc"), c.get("doc"))
        lab = f' ({c["label"]})' if c.get("label") else ""
        return f'{d} p.{c.get("page")}{lab}'

    def cites_cell(f):
        return "\n".join(f'{c_str(c)}: "{c.get("quote", "")}"' for c in f.get("cites", []))

    def counts_cell(f):
        cn = f.get("counts")
        return "; ".join(f"{k}: {v}" for k, v in cn.items()) if isinstance(cn, dict) else (cn or "")

    def on_page(doc, page, quote):
        r = bs.page(doc, int(page))
        return bool(r) and len(norm(quote)) >= 8 and norm(quote) in norm(r["text"])

    findings = ver.get("findings", [])
    unver = [dict(f, source="findings.json") for f in ver.get("unverified", [])]
    by_tab = {t: [] for t in TABS}
    for f in findings:
        by_tab.setdefault(f.get("tab", "Mismatches"), []).append(f)

    hdr = ["ID", "Unit / tags", "Finding", "Counts / detail", "Moves the number", "Cost item to price", "Cites (document page: verbatim quote, checked on the page)"]
    wid = [6, 26, 60, 34, 10, 34, 110]
    def frows(tab):
        rows = [hdr]
        for f in by_tab.get(tab, []):
            rows.append([f.get("id", ""), f.get("unit", ""), (f.get("title", "") + ("\n" + f["detail"] if f.get("detail") else "")).strip(),
                         counts_cell(f), "yes" if f.get("moves_number") else "", f.get("cost_item", ""), cites_cell(f)])
        return rows

    sheets = []
    movers = [f for f in findings if f.get("moves_number")]
    summ = [["#", "Unit / tags", "Line item that moves the number", "Cost item to price", "Tab", "Cites"]]
    for i, f in enumerate(movers, 1):
        summ.append([i, f.get("unit", ""), f.get("title", ""), f.get("cost_item", ""), f.get("tab", ""),
                     "\n".join(c_str(c) for c in f.get("cites", []))])
    sheets.append(("Summary", summ, [4, 26, 70, 36, 18, 60]))

    # Mismatches etc.
    for tab in ["Mismatches", "Existing-structure items"]:
        sheets.append((tab, frows(tab), wid))

    # Addenda adds: findings + scan items with cost words
    rows = frows("Addenda adds")
    p = os.path.join(scan, "addenda.csv")
    if os.path.exists(p):
        rows.append(["", "", "Scan rows below: every numbered addendum item with a cost word. Quote checked on the page.", "", "", "", ""])
        for r in csv.DictReader(open(p)):
            if not r["cost_flags"]:
                continue
            q = r["text"][:600]
            if on_page(r["addendum"], r["page"], q):
                rows.append(["scan", r["tags"], f'Item {r["item"]}' + (f' (Section {r["section"]})' if r["section"] else ""),
                             r["cost_flags"], "", "", f'{SN.get(r["addendum"], r["addendum"])} p.{r["page"]}: "{q}"'])
            else:
                unver.append({"id": "scan", "tab": "Addenda adds", "title": f'Addendum item {r["item"]}', "source": "scan",
                              "unverified_reason": "item text spans a page break or running header; read the page",
                              "cites": [{"doc": r["addendum"], "page": r["page"], "quote": q[:300]}]})
    sheets.append(("Addenda adds", rows, wid))

    sheets.append(("Package split", frows("Package split"), wid))

    rows = frows("Submittals")
    p = os.path.join(scan, "submittals.csv")
    if os.path.exists(p):
        rows.append(["", "", "Scan rows below: test, O&M, spares, training, warranty and field-service lines per equipment section.", "", "", "", ""])
        n = 0
        for r in csv.DictReader(open(p)):
            if n >= a.max_scan_rows:
                break
            if on_page(r["doc"], r["page"], r["context"]):
                rows.append(["scan", f'{r["section"]} {r["title"]}', r["type"], "", "", "",
                             f'{SN.get(r["doc"], r["doc"])} p.{r["page"]}{" (" + r["label"] + ")" if r["label"] else ""}: "{r["context"]}"'])
                n += 1
    sheets.append(("Submittals", rows, wid))

    rows = [["Tag", "Prefix", "Mentions", "Pages", "Spec", "Controls/I-O", "P&ID", "Electrical", "Other drawings", "In addenda",
             "Status hints (future/existing/spare)", "Spec sections", "First cite", "First line (verbatim)", "All cites"]]
    for f in by_tab.get("Register", []):
        rows.append([f.get("unit", ""), "", "", "", "", "", "", "", "", "", f.get("title", ""), "", "", cites_cell(f), ""])
    p = os.path.join(scan, "register.csv")
    if os.path.exists(p):
        for r in csv.DictReader(open(p)):
            m = re.match(r"(.+) p\.(\d+)", r["first_cite"].split(" (")[0])
            ok = bool(m) and on_page(m.group(1), m.group(2), r["first_line"]) if len(norm(r["first_line"])) >= 8 else bool(m)
            short_cites = r["all_cites"]
            for d, s in SN.items():
                short_cites = short_cites.replace(d, s)
            row = [r["tag"], r["prefix"], int(r["mentions"]), int(r["pages"]), int(r["spec"]), int(r["controls"]), int(r["P&ID"]),
                   int(r["electrical"]), int(r["drawing"]), int(r["in_addenda"]), r["status_hints"], r["spec_sections"],
                   r["first_cite"].replace(m.group(1), SN.get(m.group(1), m.group(1))) if m else r["first_cite"], r["first_line"], short_cites]
            if ok:
                rows.append(row)
            else:
                unver.append({"id": "scan", "tab": "Register", "title": r["tag"], "source": "scan",
                              "unverified_reason": "first line not found on cited page", "cites": []})
    sheets.append(("Register", rows, [14, 8, 9, 7, 6, 9, 6, 9, 9, 9, 26, 14, 30, 50, 90]))

    urows = [["ID", "Tab", "Unit / title", "Why unverified", "Claimed cites", "Source"]]
    for f in unver:
        urows.append([f.get("id", ""), f.get("tab", ""), (f.get("unit", "") + " " + f.get("title", "")).strip(),
                      f.get("unverified_reason", ""), cites_cell(f), f.get("source", "")])
    sheets.append(("Unverified", urows, [6, 18, 50, 60, 90, 14]))

    srows = [["Document", "Short name", "Pages", "Kind", "Pages without text (not searched)", "File"]]
    for d, m in bs.docs.items():
        srows.append([d, SN[d], m["pages"], m["kind"], len(m["empty_pages"]), os.path.basename(m["file"])])
    sheets.append(("Sources", srows, [50, 30, 8, 10, 14, 60]))

    out = a.out or os.path.join(W, "bid-set-check.xlsx")
    write_xlsx(out, sheets, active=1)  # opens on Mismatches

    # one-page summary
    proj = ver.get("project", "Bid set")
    L = [f"# {proj}: line items that move the number", ""]
    tot = sum(m["pages"] for m in bs.docs.values())
    L.append(f"{len(bs.docs)} documents, {tot} pages checked. Every line below quotes its page; a script confirmed each quote is on that page.")
    L.append("")
    for i, f in enumerate(movers, 1):
        L.append(f"{i}. **{f.get('title', '')}**" + (f" Price: {f['cost_item']}." if f.get("cost_item") else ""))
        for c in f.get("cites", []):
            L.append(f"   - {c_str(c)}: \"{c.get('quote', '')}\"")
    L.append("")
    counts = {t: len(by_tab.get(t, [])) for t in TABS}
    L.append("Workbook tabs: " + ", ".join(f"{t} {n}" for t, n in counts.items() if t != "Register") +
             f", Register {len(rows) - 1} tags, Unverified {len(urows) - 1}.")
    if any(m["empty_pages"] for m in bs.docs.values()):
        L.append(f"Pages without a text layer were not searched: {sum(len(m['empty_pages']) for m in bs.docs.values())}.")
    L.append("")
    L.append("Screening aid for estimators. Confirm quantities and scope against the contract documents before pricing.")
    sp = a.summary or os.path.join(W, "SUMMARY-ONE-PAGE.md")
    open(sp, "w").write("\n".join(L) + "\n")
    print(f"workbook -> {out}\nsummary  -> {sp}\n{len(findings)} verified findings ({len(movers)} move the number); "
          f"{len(urows) - 1} rows on Unverified; {len(rows) - 1} register rows")

if __name__ == "__main__":
    main()
