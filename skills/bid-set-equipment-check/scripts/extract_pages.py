#!/usr/bin/env python3
"""Extract page text from every PDF in a bid set, one record per page.

Usage: extract_pages.py INPUT [INPUT ...] --out WORK/pages [--ocr] [--jobs 4]

INPUT is a PDF or a folder (searched recursively). Writes:
  WORK/pages/<doc>.jsonl   one {"page": n, "text": ..., "w": pts, "h": pts, "label": ...} per line (page is 1-based)
  WORK/pages/manifest.json documents, page counts, kind (spec / drawings / addendum), empty pages

Text comes from pdftotext (poppler) when present, else pypdf. A page with no text layer is left empty and listed;
with --ocr and tesseract + pdftoppm installed, those pages are OCR'd. Nothing is sent over the network.
"""
import argparse, json, os, re, shutil, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor

def doc_id(path, used):
    base = re.sub(r"[^A-Za-z0-9._-]+", "_", os.path.splitext(os.path.basename(path))[0]).strip("_")[:80] or "doc"
    d, i = base, 2
    while d in used:
        d, i = f"{base}_{i}", i + 1
    used.add(d)
    return d

def page_sizes(path):
    if not shutil.which("pdfinfo"):
        return {}
    try:
        out = subprocess.run(["pdfinfo", "-f", "1", "-l", "100000", path], capture_output=True, text=True, timeout=600).stdout
    except Exception:
        return {}
    sizes = {}
    for m in re.finditer(r"Page\s+(\d+) size:\s+([\d.]+) x ([\d.]+)", out):
        sizes[int(m.group(1))] = (float(m.group(2)), float(m.group(3)))
    return sizes

def text_pdftotext(path):
    out = subprocess.run(["pdftotext", "-enc", "UTF-8", path, "-"], capture_output=True, timeout=3600)
    txt = out.stdout.decode("utf-8", "replace")
    pages = txt.split("\f")
    if pages and pages[-1].strip() == "":
        pages = pages[:-1]
    return pages

def text_pypdf(path):
    from pypdf import PdfReader  # optional dependency
    r = PdfReader(path)
    return [(p.extract_text() or "") for p in r.pages]

def ocr_page(path, n):
    with tempfile.TemporaryDirectory() as td:
        stem = os.path.join(td, "p")
        subprocess.run(["pdftoppm", "-r", "200", "-gray", "-f", str(n), "-l", str(n), "-png", path, stem],
                       capture_output=True, timeout=600)
        pngs = [f for f in os.listdir(td) if f.endswith(".png")]
        if not pngs:
            return ""
        out = subprocess.run(["tesseract", os.path.join(td, pngs[0]), "-", "--psm", "11"], capture_output=True, timeout=600)
        return out.stdout.decode("utf-8", "replace")

SPEC_FOOTER = re.compile(r"^\s*((?:\d{5}[A-Z]?)|(?:\d{2} \d{2} \d{2}(?:\.\d{2})?[A-Z]?))\s*[-–]\s*(\d{1,3})\s*$", re.M)
SHEET_ID = re.compile(r"^\s*([A-Z]{1,3}\d?-?\d{2,4}(?:\.\d{1,2})?[A-Z]?)\s*$", re.M)
SHEET_PREF = re.compile(r"^(?:[GCYSAMEINPHDLXTRVQBK]|FP|SD|GN|CE|ST|AR|ME|EL|IC|PL|EP|MP|HV|PD|SE|LS)-?\d{3,4}(?:\.\d{1,2})?[A-Z]?$")

def page_label(text, is_drawing, use_names=True):
    """Best-effort printed label: spec footer '15100-4' or a drawing sheet number."""
    if not is_drawing:
        m = SPEC_FOOTER.findall(text)
        if m:
            sec, pg = m[0]
            return f"{sec}-{pg}"
    else:
        m = re.findall(r"[_\\/ ]([A-Z]{1,3}-\d{3,4}[A-Z]?)(?:_[A-Za-z0-9]+)?\.(?:dwg|rvt|dgn)\b", text) if use_names else []
        if m and SHEET_PREF.match(m[-1]):
            return m[-1]
        m = [x for x in re.findall(r"(?<!SEE )(?<!ON )(?<!TO )(?<!AND )\bSHEET\s*(?:NO\.?|NUMBER)?:?\s+([A-Z]{1,3}-?\d{3,4}(?:\.\d{1,2})?[A-Z]?)\b", text)
             if SHEET_PREF.match(x)]
        if len(set(m)) == 1 and use_names:
            return m[0]
        cands = [c for c in SHEET_ID.findall(text) if re.search(r"\d", c) and re.search(r"[A-Z]", c)]
        good = [c for c in cands if SHEET_PREF.match(c)]
        four = [c for c in good if re.search(r"\d{4}", c)]
        pick = four or good
        if pick:
            # a sheet number usually repeats (title block + references); take the most frequent, then the last
            return max(pick, key=lambda c: (pick.count(c), pick[::-1].index(c) * -1))
    return ""

def process(path, did, outdir, use_ocr):
    sizes = page_sizes(path)
    try:
        pages = text_pdftotext(path) if shutil.which("pdftotext") else text_pypdf(path)
    except ImportError:
        sys.exit("Need pdftotext (poppler-utils) or `pip install pypdf` to read PDFs.")
    can_ocr = use_ocr and shutil.which("tesseract") and shutil.which("pdftoppm")
    empty, ocrd = [], []
    rows = []
    for i, t in enumerate(pages, 1):
        if len(t.strip()) < 20:
            if can_ocr:
                t2 = ocr_page(path, i)
                if len(t2.strip()) >= 20:
                    t = t2; ocrd.append(i)
                else:
                    empty.append(i)
            else:
                empty.append(i)
        w, h = sizes.get(i, (0, 0))
        is_dwg = max(w, h) >= 1100  # larger than 11x17-ish landscape tabloid (1224 pt) counts as a sheet
        rows.append({"page": i, "text": t, "w": w, "h": h, "drawing": is_dwg, "label": page_label(t, is_dwg)})
    # a label repeated on many sheets came from an xref name or a reference; fall back to the title-block guess
    from collections import Counter
    rep = Counter(r["label"] for r in rows if r["drawing"] and r["label"])
    for r in rows:
        if r["drawing"] and r["label"] and rep[r["label"]] > 2:
            r["label"] = page_label(r["text"], True, use_names=False)
    with open(os.path.join(outdir, did + ".jsonl"), "w", encoding="utf-8") as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    name = os.path.basename(path).lower()
    n_dwg = sum(1 for r in rows if r["drawing"])
    if "addend" in name:
        kind = "addendum"
    elif n_dwg > len(rows) / 2 or re.search(r"drawing|plan.?set|sheets|dwg", name):
        kind = "drawings"
    else:
        kind = "spec"
    return {"doc": did, "file": os.path.abspath(path), "pages": len(rows), "kind": kind,
            "drawing_pages": n_dwg, "empty_pages": empty, "ocr_pages": ocrd}

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("inputs", nargs="+")
    ap.add_argument("--out", required=True)
    ap.add_argument("--ocr", action="store_true", help="OCR pages with no text layer (needs tesseract + pdftoppm)")
    ap.add_argument("--jobs", type=int, default=4)
    a = ap.parse_args()
    files = []
    for p in a.inputs:
        if os.path.isdir(p):
            for root, _, fs in os.walk(p):
                files += [os.path.join(root, f) for f in sorted(fs) if f.lower().endswith(".pdf")]
        elif p.lower().endswith(".pdf"):
            files.append(p)
    if not files:
        sys.exit("No PDFs found.")
    os.makedirs(a.out, exist_ok=True)
    used = set()
    jobs = [(f, doc_id(f, used)) for f in sorted(files)]
    with ThreadPoolExecutor(max_workers=a.jobs) as ex:
        docs = list(ex.map(lambda j: process(j[0], j[1], a.out, a.ocr), jobs))
    with open(os.path.join(a.out, "manifest.json"), "w") as f:
        json.dump({"docs": docs}, f, indent=1)
    tot = sum(d["pages"] for d in docs)
    print(f"{len(docs)} documents, {tot} pages -> {a.out}")
    for d in docs:
        note = f", {len(d['empty_pages'])} pages without text" if d["empty_pages"] else ""
        print(f"  {d['doc']}: {d['pages']} pages, {d['kind']}{note}")
    if any(d["empty_pages"] for d in docs) and not a.ocr:
        print("Some pages have no text layer (scans). Rerun with --ocr if tesseract is installed; otherwise those pages are not searched.")

if __name__ == "__main__":
    main()
