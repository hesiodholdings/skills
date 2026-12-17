"""Shared helpers: load extracted pages, normalise text for quote checks, sections and tags."""
import json, os, re, unicodedata

DASHES = dict.fromkeys(map(ord, "‐‑‒–—―−­"), "-")
QUOTES = {ord("‘"): "'", ord("’"): "'", ord("‚"): "'", ord("‛"): "'",
          ord("“"): '"', ord("”"): '"', ord("„"): '"', ord("′"): "'", ord("″"): '"'}

def norm(s):
    """Normalise for quote matching: NFKC, plain dashes and quotes, one space for any whitespace, case-folded."""
    s = unicodedata.normalize("NFKC", s or "")
    s = s.translate(DASHES).translate(QUOTES).replace(" ", " ")
    s = re.sub(r"\s+", " ", s).strip()
    return s.casefold()

def oneline(s):
    return re.sub(r"\s+", " ", s or "").strip()

class Bidset:
    def __init__(self, pages_dir):
        self.dir = pages_dir
        man = json.load(open(os.path.join(pages_dir, "manifest.json")))
        self.docs = {d["doc"]: d for d in man["docs"]}
        self._pages = {}

    def pages(self, doc):
        if doc not in self._pages:
            rows = []
            with open(os.path.join(self.dir, doc + ".jsonl"), encoding="utf-8") as f:
                for line in f:
                    rows.append(json.loads(line))
            self._pages[doc] = rows
        return self._pages[doc]

    def page(self, doc, n):
        rows = self.pages(doc)
        if 1 <= n <= len(rows):
            return rows[n - 1]
        return None

    def resolve(self, name):
        """Map a cited document name (doc id, file name, or a unique fragment) to a doc id."""
        if name in self.docs:
            return name
        low = norm(name).replace(" ", "_")
        for d, meta in self.docs.items():
            if low in (norm(d), norm(os.path.basename(meta["file"])), norm(os.path.splitext(os.path.basename(meta["file"]))[0])):
                return d
        hits = [d for d in self.docs if low and low in norm(d)]
        return hits[0] if len(hits) == 1 else None

SECTION_FOOTER = re.compile(r"^\s*(\d{5}[A-Z]?|\d{2} \d{2} \d{2}(?:\.\d{2})?[A-Z]?)\s*-\s*\d{1,3}\s*$")

def section_of_label(label):
    m = re.match(r"^(\d{5}[A-Z]?|\d{2} \d{2} \d{2}(?:\.\d{2})?[A-Z]?)-\d{1,3}$", label or "")
    return m.group(1) if m else ""

# Equipment tags. Hyphenated form PMP-2107, MX-3101B; I/O point form PMP2107-RS.
TAG_HY = re.compile(r"(?<![A-Z0-9-])([A-Z]{1,6})-(\d{3,5})([A-Z]{0,2})(?![A-Za-z0-9])")
TAG_IO = re.compile(r"(?<![A-Z0-9-])([A-Z]{2,6})(\d{4,5})([A-Z]?)-([A-Z]{1,4})(?![A-Za-z0-9])")
NOT_EQUIP = {"ASTM", "ANSI", "AWWA", "NFPA", "UL", "IEEE", "NEMA", "ISO", "ASME", "AISC", "ACI", "SSPC", "MSS", "API",
             "ASCE", "AASHTO", "TX", "FM", "CSA", "DIN", "EN", "IEC", "NSF", "AWS", "TAC", "TCEQ", "SDR", "AASHO",
             "RFI", "PO", "NO", "EL", "IE", "CL", "INV", "STA", "PE", "PG", "PP", "F", "DWG", "REV", "SHT"}

def find_tags(text):
    """Yield (tag, start, end, signal) for equipment-like tags in text."""
    for m in TAG_HY.finditer(text):
        if m.group(1) in NOT_EQUIP:
            continue
        yield f"{m.group(1)}-{m.group(2)}{m.group(3)}", m.start(), m.end(), ""
    for m in TAG_IO.finditer(text):
        if m.group(1) in NOT_EQUIP:
            continue
        yield f"{m.group(1)}-{m.group(2)}{m.group(3)}", m.start(), m.end(), m.group(4)

WORDNUM = {w: i for i, w in enumerate("zero one two three four five six seven eight nine ten eleven twelve thirteen "
                                      "fourteen fifteen sixteen seventeen eighteen nineteen twenty".split())}
WORDNUM.update({"twenty-four": 24, "thirty": 30, "forty": 40, "fifty": 50})

def parse_count(s):
    s = (s or "").strip().lower().rstrip(".:;,")
    m = re.match(r"^\(?(\d{1,4})\)?\b", s)
    if m:
        return int(m.group(1))
    m = re.match(r"^([a-z-]+)", s)
    if m and m.group(1) in WORDNUM:
        return WORDNUM[m.group(1)]
    return None
