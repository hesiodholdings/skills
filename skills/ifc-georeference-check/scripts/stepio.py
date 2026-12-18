"""Minimal reader for IFC STEP files (ISO 10303-21). Standard library only.

Indexes every entity as id -> (TYPE, raw argument text) and parses arguments on demand, so large models load fast.
Parsed values: None for $, '*' for derived, int/float, str for strings (decoded), ('enum', 'X') for .X.,
('ref', n) for #n, ('typed', 'IFCLABEL', [args]) for typed values, list for aggregates.
"""
import re

_ENT = re.compile(r"#(\d+)\s*=\s*([A-Za-z0-9_]+)\s*\(", re.S)


def _decode_string(s):
    s = s.replace("''", "'")
    # \X2\hhhh...\X0\ (UTF-16), \X\hh (ISO 8859-1), \S\c (shift) are the common encodings
    def x2(m):
        h = m.group(1)
        return ''.join(chr(int(h[i:i + 4], 16)) for i in range(0, len(h), 4))
    s = re.sub(r"\\X2\\([0-9A-Fa-f]+)\\X0\\", x2, s)
    s = re.sub(r"\\X\\([0-9A-Fa-f]{2})", lambda m: chr(int(m.group(1), 16)), s)
    s = re.sub(r"\\S\\(.)", lambda m: chr(ord(m.group(1)) + 128), s)
    return s


def split_statements(data):
    """Yield top-level statements (without the trailing ';') from the DATA section text, respecting strings."""
    out, i, n, start, in_str = [], 0, len(data), 0, False
    while i < n:
        c = data[i]
        if in_str:
            if c == "'":
                if i + 1 < n and data[i + 1] == "'":
                    i += 2
                    continue
                in_str = False
        elif c == "'":
            in_str = True
        elif c == ';':
            out.append(data[start:i])
            start = i + 1
        elif c == '/' and i + 1 < n and data[i + 1] == '*':
            j = data.find('*/', i + 2)
            i = n if j < 0 else j + 2
            continue
        i += 1
    return out


class Parser:
    def __init__(self, text):
        self.t, self.i = text, 0

    def ws(self):
        t, n = self.t, len(self.t)
        while self.i < n and t[self.i] in ' \t\r\n':
            self.i += 1

    def value(self):
        self.ws()
        t = self.t
        c = t[self.i]
        if c == '$':
            self.i += 1
            return None
        if c == '*':
            self.i += 1
            return '*'
        if c == '#':
            m = re.compile(r'#(\d+)').match(t, self.i)
            self.i = m.end()
            return ('ref', int(m.group(1)))
        if c == "'":
            j = self.i + 1
            while True:
                k = t.index("'", j)
                if k + 1 < len(t) and t[k + 1] == "'":
                    j = k + 2
                    continue
                break
            s = t[self.i + 1:k]
            self.i = k + 1
            return _decode_string(s)
        if c == '.':
            k = t.index('.', self.i + 1)
            v = t[self.i + 1:k]
            self.i = k + 1
            return ('enum', v)
        if c == '(':
            return self.agg()
        if c == '"':
            k = t.index('"', self.i + 1)
            v = t[self.i + 1:k]
            self.i = k + 1
            return ('binary', v)
        m = re.compile(r'[-+]?(\d+\.?\d*([eE][-+]?\d+)?|\.\d+([eE][-+]?\d+)?)').match(t, self.i)
        if m and m.end() > self.i:
            s = m.group(0)
            self.i = m.end()
            return float(s) if ('.' in s or 'e' in s or 'E' in s) else int(s)
        m = re.compile(r'[A-Za-z0-9_]+').match(t, self.i)
        if m:
            name = m.group(0).upper()
            self.i = m.end()
            self.ws()
            args = self.agg()
            return ('typed', name, args)
        raise ValueError('cannot parse STEP value at: ' + t[self.i:self.i + 40])

    def agg(self):
        self.ws()
        assert self.t[self.i] == '(', self.t[self.i:self.i + 30]
        self.i += 1
        out = []
        self.ws()
        if self.t[self.i] == ')':
            self.i += 1
            return out
        while True:
            out.append(self.value())
            self.ws()
            c = self.t[self.i]
            self.i += 1
            if c == ')':
                return out
            if c != ',':
                raise ValueError('expected , or ) in STEP list')


class StepFile:
    def __init__(self, path):
        self.path = path
        raw = open(path, 'rb').read().decode('utf-8', errors='replace')
        self.raw = raw
        hm = re.search(r'FILE_SCHEMA\s*\(\s*\(\s*\'([^\']+)\'', raw)
        self.schema = hm.group(1).upper() if hm else 'UNKNOWN'
        d0 = re.search(r'\bDATA\s*;', raw)
        if not d0:
            raise ValueError('not an IFC STEP file (no DATA section): ' + path)
        d1 = raw.find('ENDSEC', d0.end())
        data = raw[d0.end():d1 if d1 > 0 else len(raw)]
        self.ents = {}
        self.by_type = {}
        for st in split_statements(data):
            m = _ENT.match(st.strip())
            if not m:
                continue
            eid, typ = int(m.group(1)), m.group(2).upper()
            body = st.strip()[m.end() - 1:]
            self.ents[eid] = (typ, body)
            self.by_type.setdefault(typ, []).append(eid)
        self._cache = {}

    def type(self, eid):
        return self.ents[eid][0]

    def args(self, eid):
        if eid not in self._cache:
            self._cache[eid] = Parser(self.ents[eid][1]).agg()
        return self._cache[eid]

    def ids(self, *types):
        out = []
        for t in types:
            out += self.by_type.get(t.upper(), [])
        return sorted(out)

    def deref(self, v):
        return v[1] if isinstance(v, tuple) and v and v[0] == 'ref' else None

    @property
    def max_id(self):
        return max(self.ents) if self.ents else 0


def fmt(v):
    """Format a Python value as STEP text."""
    if v is None:
        return '$'
    if isinstance(v, bool):
        return '.T.' if v else '.F.'
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        s = repr(v)
        if 'e' in s or 'E' in s:
            m, e = s.lower().split('e')
            if '.' not in m:
                m += '.'
            return m + 'E' + e
        return s if '.' in s else s + '.'
    if isinstance(v, str):
        return "'" + v.replace("'", "''") + "'"
    if isinstance(v, tuple) and v[0] == 'ref':
        return '#%d' % v[1]
    if isinstance(v, tuple) and v[0] == 'enum':
        return '.%s.' % v[1]
    if isinstance(v, tuple) and v[0] == 'typed':
        return '%s(%s)' % (v[1], ','.join(fmt(a) for a in v[2]))
    if isinstance(v, list):
        return '(' + ','.join(fmt(a) for a in v) + ')'
    raise TypeError(repr(v))
