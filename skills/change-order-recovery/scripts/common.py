"""Shared helpers for the change-order-recovery scripts. Standard library only.

Text normalisation for quote checks is ported from the Hesiod Checks API grounding pass (src/submittal/ground.ts):
"word for word" tolerates only what text extraction changes on its own (runs of white space, curly vs straight
quotes, the dash family, soft hyphens). Case, spelling, digits and punctuation must match.
Money is handled as whole cents through Decimal, as in the Checks API tables/money.ts.
"""
from __future__ import annotations

import json
import os
import re
import sys
import unicodedata
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

_SQ = re.compile("[‘’‚‛′]")
_DQ = re.compile("[“”„‟″]")
_DASH = re.compile("[‐‑‒–—―−]")
_WS = re.compile(r"\s+")


def normalize(s: str) -> str:
    s = unicodedata.normalize("NFKC", s or "")
    s = _SQ.sub("'", s)
    s = _DQ.sub('"', s)
    s = _DASH.sub("-", s)
    s = s.replace("­", "")
    return _WS.sub(" ", s).strip()


# ---------- corpus ----------

def load_manifest(corpus: Path) -> dict:
    p = corpus / "manifest.json"
    if not p.exists():
        sys.exit(f"No manifest at {p}. Run scripts/ingest.py first.")
    return json.loads(p.read_text())


def doc_pages(corpus: Path, manifest: dict, doc_id: str) -> list[str] | None:
    """Pages of one document (page 1 first), or None when the id is unknown.
    Accepts the exact id, or a unique id that ends with the given string (the model often drops the folder)."""
    docs = manifest["docs"]
    entry = docs.get(doc_id)
    if entry is None:
        hits = [k for k in docs if k.endswith(doc_id) or Path(k).name == Path(doc_id).name]
        if len(hits) == 1:
            entry = docs[hits[0]]
    if entry is None:
        return None
    text = (corpus / entry["text"]).read_text(errors="replace")
    return text.split("\f")


def resolve_doc_id(manifest: dict, doc_id: str) -> str | None:
    docs = manifest["docs"]
    if doc_id in docs:
        return doc_id
    hits = [k for k in docs if k.endswith(doc_id) or Path(k).name == Path(doc_id).name]
    return hits[0] if len(hits) == 1 else None


def locate(pages: list[str], quote: str, cited_page: int | None = None) -> tuple[bool, int | None, bool]:
    """(found, page, across_page_break). Cited page is checked first, then every page, then page pairs."""
    q = normalize(quote)
    if len(q) < 3:
        return False, None, False
    norm = [normalize(p) for p in pages]
    if cited_page and 1 <= cited_page <= len(norm) and q in norm[cited_page - 1]:
        return True, cited_page, False
    for i, p in enumerate(norm):
        if q in p:
            return True, i + 1, False
    for k in range(len(norm) - 1):
        if q in (norm[k] + " " + norm[k + 1]):
            return True, k + 1, True
    return False, None, False


# ---------- money ----------

CENT = Decimal("0.01")


def money(v) -> Decimal:
    """Read '$1,234.56', '(1,234.56)', 1234.5 -> Decimal rounded to the cent (half up)."""
    if v is None or v == "":
        return Decimal("0.00")
    if isinstance(v, (int, float, Decimal)):
        return Decimal(str(v)).quantize(CENT, ROUND_HALF_UP)
    s = str(v).strip()
    neg = s.startswith("(") and s.endswith(")")
    s = s.strip("()").replace("$", "").replace(",", "").replace(" ", "")
    if s in ("", "-"):
        return Decimal("0.00")
    d = Decimal(s)
    return (-d if neg else d).quantize(CENT, ROUND_HALF_UP)


def qty(v) -> Decimal:
    if v is None or v == "":
        return Decimal("0")
    return Decimal(str(v).replace(",", "").strip())


def fmt(d: Decimal) -> str:
    d = d.quantize(CENT, ROUND_HALF_UP)
    sign = "-" if d < 0 else ""
    return f"{sign}${abs(d):,.2f}"


def fmt0(d: Decimal) -> str:
    d = d.quantize(Decimal("1"), ROUND_HALF_UP)
    sign = "-" if d < 0 else ""
    return f"{sign}${abs(d):,.0f}"


# ---------- references ----------

REF_PATTERNS = [
    ("RFI", r"\bRFI[\s#-]*(?:No\.?\s*)?(\d{1,4})\b"),
    ("FO", r"\b(?:FO|Field\s+Order)[\s#-]*(?:No\.?\s*)?(\d{1,4})\b"),
    ("WCD", r"\b(?:WCD|Work\s+Change\s+Directive)[\s#-]*(?:No\.?\s*)?(\d{1,4})\b"),
    ("CO", r"\b(?:CO|Change\s+Order)[\s#-]*(?:No\.?\s*)?(\d{1,4})\b"),
    ("CP", r"\b(?:CP|PCO|COR|Change\s+Proposal)[\s#-]*(?:No\.?\s*)?(\d{1,4})\b"),
    ("SUB", r"\b(?:Submittal|SUB)[\s#-]*(?:No\.?\s*)?(\d{2}[\s_]?\d{2}[\s_]?\d{2}(?:[-.]\d{1,3})?|\d{1,4}(?:[-.]\d{1,3})?)\b"),
]
_REF_RE = [(k, re.compile(p, re.I)) for k, p in REF_PATTERNS]


def refs_in(text: str) -> set[str]:
    out = set()
    for kind, rx in _REF_RE:
        for m in rx.finditer(text):
            num = re.sub(r"[\s_]", "", m.group(1)).lstrip("0") or "0"
            out.add(f"{kind}-{num}")
    return out


def canon_ref(r: str) -> str:
    got = refs_in(r.replace("-", " "))
    return sorted(got)[0] if got else r.strip().upper()


_STOP = set("""a an the and or of to in on at for by with from as is are was were be been this that these those it its
per into over under not no all any each new existing work works contractor owner engineer item items""".split())


def tokens(s: str) -> set[str]:
    return {w for w in re.findall(r"[a-z0-9]+", normalize(s).lower()) if len(w) > 2 and w not in _STOP}


def read_json(p) -> dict:
    return json.loads(Path(p).read_text())


def write_json(p, obj) -> None:
    Path(p).write_text(json.dumps(obj, indent=2, default=str) + "\n")


# ---------- numbers and document dates ----------

_NUM = re.compile(r"(?<![\w.])\$?\(?(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?\)?")


def numbers_in(text: str) -> set[Decimal]:
    """Every number written in the text, as an absolute Decimal ('$1,240.00' -> 1240)."""
    out = set()
    for m in _NUM.finditer(normalize(text)):
        try:
            out.add(abs(Decimal(m.group(1).replace(",", "") + (m.group(2) or ""))))
        except Exception:
            pass
    return out


_DOLLARS = re.compile(r"\$\s?(\d{1,3}(?:,\d{3})+|\d+)(\.\d{1,2})?(?![\d.,]*\s?[kKmM]\b)(?![\d,])")


def dollar_figures(text: str) -> list[Decimal]:
    """Dollar amounts written in prose ('$5,186', '$1,240.00'). Skips '$17.8K' style shorthand."""
    return [Decimal(m.group(1).replace(",", "") + (m.group(2) or "")) for m in _DOLLARS.finditer(text or "")]


_ISO = re.compile(r"\b(20\d\d)-(\d\d)-(\d\d)\b")


def doc_dates(corpus: Path, manifest: dict, doc_id: str) -> set[str]:
    """Dates a document carries: dates written in it (manifest), an ISO date in its file name, the e-mail Date."""
    d = manifest["docs"].get(doc_id) or {}
    out = set(d.get("dates") or [])
    out |= {f"{m[1]}-{m[2]}-{m[3]}" for m in _ISO.finditer(Path(doc_id).name)}
    sent = email_date(corpus, manifest, doc_id)
    if sent:
        out.add(sent)
    return out


def email_date(corpus: Path, manifest: dict, doc_id: str) -> str | None:
    d = manifest["docs"].get(doc_id) or {}
    if d.get("kind") != "email":
        return None
    from email.utils import parsedate_to_datetime
    head = (corpus / d["text"]).read_text(errors="replace")[:1500]
    m = re.search(r"^Date: (.+)$", head, re.M)
    if not m:
        return None
    try:
        return parsedate_to_datetime(m.group(1).strip()).date().isoformat()
    except Exception:
        return None


# ---------- run state (kept in WORK/run-state.json, never in the transcript) ----------

MAX_REPAIR_ROUNDS = 2


def state_path(corpus: Path) -> Path:
    return Path(corpus).resolve().parent / "run-state.json"


def load_state(p: Path) -> dict:
    if Path(p).exists():
        return json.loads(Path(p).read_text())
    return {"version": 2, "max_repair_rounds": MAX_REPAIR_ROUNDS, "steps": {}, "rounds": [], "run_state": "STARTED"}


def save_state(p: Path, st: dict) -> None:
    write_json(p, st)


def mark_step(corpus: Path, step: str, info: dict) -> None:
    from datetime import datetime
    p = state_path(corpus)
    st = load_state(p)
    st["steps"][step] = {"at": datetime.now().isoformat(timespec="seconds"), **info}
    save_state(p, st)
