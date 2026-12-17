#!/usr/bin/env python3
"""Turn a folder of project records into a searchable text corpus with page breaks.

usage: ingest.py RECORDS_DIR CORPUS_DIR

Reads PDF (pdftotext, else pypdf, else pdfplumber), TXT/MD, EML, CSV, XLSX (openpyxl if present) and DOCX.
Writes CORPUS_DIR/text/<n>.txt with pages separated by form feeds, and CORPUS_DIR/manifest.json:
  {"root": ..., "docs": {"<relative path>": {"text": "text/0001.txt", "kind": "daily_log", "pages": 12,
   "chars": 40211, "dates": ["2027-03-02", ...]}}}
Document ids are paths relative to RECORDS_DIR. Cite those ids and the page numbers from this corpus.
"""
from __future__ import annotations

import csv
import email
import io
import json
import re
import shutil
import subprocess
import sys
import zipfile
from email import policy
from pathlib import Path

KIND_HINTS = [
    ("other", r"(^|/)read[\s_-]*me\b"),
    ("field_ticket", r"t\s*&\s*m[\s_-]*ticket|field[\s_-]*ticket|extra[\s_-]*work[\s_-]*(ticket|report)|force[\s_-]*account[\s_-]*ticket"),
    ("co_log", r"change[\s_-]*order[\s_-]*log|co[\s_-]*log|pco|cor[\s_-]*log|change[\s_-]*log"),
    ("sov", r"schedule[\s_-]*of[\s_-]*values|\bsov\b|pay[\s_-]*app|application[\s_-]*for[\s_-]*payment|progress[\s_-]*estimate"),
    ("rfi", r"\brfi\b|request[\s_-]*for[\s_-]*information"),
    ("field_order", r"field[\s_-]*order|\bfo[\s_-]*\d"),
    ("wcd", r"work[\s_-]*change[\s_-]*directive|\bwcd\b"),
    ("daily_log", r"daily|diary|field[\s_-]*report|superintendent"),
    ("submittal", r"submittal|shop[\s_-]*drawing|transmittal"),
    ("email", r"\.eml$|e-?mail|correspondence|letter"),
    ("meeting", r"minutes|meeting"),
    ("contract", r"contract|agreement|general[\s_-]*conditions|supplementary|specification|spec|bid[\s_-]*form|project[\s_-]*manual|vol"),
]

DATE_RX = [
    (re.compile(r"\b(20\d\d)-(\d\d)-(\d\d)\b"), lambda m: f"{m[1]}-{m[2]}-{m[3]}"),
    (re.compile(r"\b(\d{1,2})/(\d{1,2})/(20\d\d)\b"), lambda m: f"{m[3]}-{int(m[1]):02d}-{int(m[2]):02d}"),
]
MONTHS = {m: i for i, m in enumerate(["january", "february", "march", "april", "may", "june", "july", "august",
                                         "september", "october", "november", "december"], 1)}
MONTH_RX = re.compile(r"\b(" + "|".join(MONTHS) + r")\s+(\d{1,2}),\s*(20\d\d)\b", re.I)


def dates_in(text: str) -> list[str]:
    out = set()
    for rx, f in DATE_RX:
        for m in rx.finditer(text):
            d = f(m)
            if "01" <= d[5:7] <= "12" and "01" <= d[8:10] <= "31":
                out.add(d)
    for m in MONTH_RX.finditer(text):
        out.add(f"{m[3]}-{MONTHS[m[1].lower()]:02d}-{int(m[2]):02d}")
    return sorted(out)


def pdf_pages(p: Path) -> list[str]:
    if shutil.which("pdftotext"):
        r = subprocess.run(["pdftotext", "-enc", "UTF-8", str(p), "-"], capture_output=True)
        if r.returncode == 0:
            pages = r.stdout.decode("utf-8", "replace").split("\f")
            if pages and not pages[-1].strip():
                pages = pages[:-1]
            return pages
    try:
        from pypdf import PdfReader  # type: ignore
        return [pg.extract_text() or "" for pg in PdfReader(str(p)).pages]
    except ImportError:
        pass
    try:
        import pdfplumber  # type: ignore
        with pdfplumber.open(str(p)) as pdf:
            return [pg.extract_text() or "" for pg in pdf.pages]
    except ImportError:
        sys.exit("No PDF text extractor found (need pdftotext, pypdf or pdfplumber).")


def eml_pages(p: Path) -> list[str]:
    msg = email.message_from_bytes(p.read_bytes(), policy=policy.default)
    head = "\n".join(f"{h}: {msg[h]}" for h in ("From", "To", "Cc", "Date", "Subject") if msg[h])
    body = msg.get_body(preferencelist=("plain", "html"))
    text = body.get_content() if body else ""
    if body is not None and body.get_content_type() == "text/html":
        text = re.sub(r"<[^>]+>", " ", text)
    att = [a.get_filename() for a in msg.iter_attachments() if a.get_filename()]
    if att:
        text += "\n\n[Attachments: " + ", ".join(att) + "]"
    return [head + "\n\n" + text]


def csv_pages(p: Path) -> list[str]:
    rows = list(csv.reader(io.StringIO(p.read_text(errors="replace"))))
    return ["\n".join(" | ".join(c.strip() for c in r) for r in rows)]


def xlsx_pages(p: Path) -> list[str]:
    try:
        import openpyxl  # type: ignore
    except ImportError:
        return ["[xlsx not read: openpyxl not installed; export the sheet to CSV]"]
    wb = openpyxl.load_workbook(str(p), data_only=True, read_only=True)
    pages = []
    for ws in wb.worksheets:
        lines = [f"[Sheet: {ws.title}]"]
        for row in ws.iter_rows(values_only=True):
            if any(c is not None for c in row):
                lines.append(" | ".join("" if c is None else str(c) for c in row))
        pages.append("\n".join(lines))
    return pages


def docx_pages(p: Path) -> list[str]:
    with zipfile.ZipFile(p) as z:
        xml = z.read("word/document.xml").decode("utf-8", "replace")
    xml = re.sub(r"</w:p>", "\n", xml)
    xml = re.sub(r"<w:br[^>]*/>", "\n", xml)
    return ["\n".join(l for l in re.sub(r"<[^>]+>", "", xml).splitlines())]


READERS = {".pdf": pdf_pages, ".eml": eml_pages, ".csv": csv_pages, ".xlsx": xlsx_pages, ".docx": docx_pages,
           ".txt": lambda p: p.read_text(errors="replace").split("\f"),
           ".md": lambda p: p.read_text(errors="replace").split("\f")}


def kind_of(rel: str, first_page: str) -> str:
    if rel.lower().endswith((".eml", ".msg")):
        return "email"
    probe = rel.lower() + " " + first_page[:400].lower()
    for kind, rx in KIND_HINTS:
        if re.search(rx, probe):
            return kind
    return "other"


def main() -> None:
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    root, out = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve()
    (out / "text").mkdir(parents=True, exist_ok=True)
    docs, skipped = {}, []
    n = 0
    for p in sorted(root.rglob("*")):
        if not p.is_file() or p.name.startswith("."):
            continue
        reader = READERS.get(p.suffix.lower())
        rel = str(p.relative_to(root))
        if reader is None:
            skipped.append(rel)
            continue
        try:
            pages = reader(p)
        except Exception as e:  # keep going; report the file
            skipped.append(f"{rel} ({e.__class__.__name__}: {e})")
            continue
        n += 1
        tp = f"text/{n:04d}.txt"
        (out / tp).write_text("\f".join(pages))
        full = "\n".join(pages)
        docs[rel] = {"text": tp, "kind": kind_of(rel, pages[0] if pages else ""), "pages": len(pages),
                     "chars": len(full), "dates": dates_in(full)[:400]}
    manifest = {"root": str(root), "docs": docs, "skipped": skipped}
    (out / "manifest.json").write_text(json.dumps(manifest, indent=2))
    sys.path.insert(0, str(Path(__file__).parent))
    from common import mark_step  # noqa: E402
    mark_step(out, "ingest", {"records": str(root), "corpus": str(out), "documents": len(docs), "skipped": len(skipped)})
    kinds = {}
    for d in docs.values():
        kinds[d["kind"]] = kinds.get(d["kind"], 0) + 1
    print(f"{len(docs)} documents, {sum(d['pages'] for d in docs.values())} pages -> {out}")
    print("by kind: " + ", ".join(f"{k} {v}" for k, v in sorted(kinds.items())))
    if skipped:
        print(f"skipped {len(skipped)}: " + "; ".join(skipped[:10]))


if __name__ == "__main__":
    main()
