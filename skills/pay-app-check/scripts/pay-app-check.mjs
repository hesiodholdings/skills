// pay-app-check, by Hesiod (hesiodholdings.com). Built from Hesiod source; see LICENSE. Generated file, do not edit.

// entries/payapp.ts
import { readFileSync, writeFileSync } from "node:fs";

// ../../../hesiod-checks-api/node_modules/fflate/esm/index.mjs
import { createRequire } from "module";
var require2 = createRequire("/");
var _a;
var Worker;
var isMarkedAsUntransferable;
try {
  _a = require2("worker_threads"), Worker = _a.Worker, isMarkedAsUntransferable = _a.isMarkedAsUntransferable;
} catch (e) {
}
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i2 = 0; i2 < 31; ++i2) {
    b[i2] = start += 1 << eb[i2 - 1];
  }
  var r = new i32(b[30]);
  for (var i2 = 1; i2 < 30; ++i2) {
    for (var j = b[i2]; j < b[i2 + 1]; ++j) {
      r[j] = j - b[i2] << 5 | i2;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = (function(cd, mb, r) {
  var s = cd.length;
  var i2 = 0;
  var l = new u16(mb);
  for (; i2 < s; ++i2) {
    if (cd[i2])
      ++l[cd[i2] - 1];
  }
  var le = new u16(mb);
  for (i2 = 1; i2 < mb; ++i2) {
    le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        var sv = i2 << 4 | cd[i2];
        var r_1 = mb - cd[i2];
        var v = le[cd[i2] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
      }
    }
  }
  return co;
});
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max = function(a2) {
  var m = a2[0];
  for (var i2 = 1; i2 < a2.length; ++i2) {
    if (a2[i2] > m)
      m = a2[i2];
  }
  return m;
};
var bits = function(d, p, m) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u8(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "invalid extra field",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data",
  // determined by unknown compression method
  "comment too long"
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var inflt = function(dat, st, buf, dict) {
  var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8;
  var noBuf = !buf, fst = st.i;
  var resize = noBuf || fst != 2;
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  if (!sl || final && !lm)
    return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
  if (noBuf)
    buf = new u8(sl * 3);
  var cbuf = function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u8(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
        if (t > sl) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l);
        buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
        st.b = bt += l, st.p = pos = t * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u8(tl);
        var clt = new u8(19);
        for (var i2 = 0; i2 < hcLen; ++i2) {
          clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i2 = 0; i2 < tl; ) {
          var r = clm[bits(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) {
            ldt[i2++] = s;
          } else {
            var c = 0, n = 0;
            if (s == 16)
              n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
            else if (s == 17)
              n = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n = 11 + bits(dat, pos, 127), pos += 7;
            while (n--)
              ldt[i2++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max(lt);
        dbt = max(dt);
        lm = hMap(lt, lbt, 1);
        dm = hMap(dt, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i2 = sym - 257, b = fleb[i2];
          add = bits(dat, pos, (1 << b) - 1) + fl[i2];
          pos += b;
        }
        var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
        if (!d)
          err(3);
        pos += d & 15;
        var dt = fd[dsym];
        if (dsym > 3) {
          var b = fdeb[dsym];
          dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt) {
          var shift = dl - dt, dend = Math.min(dt, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final && (resize || bt < buf.length));
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var et = /* @__PURE__ */ new u8(0);
var b2 = function(d, b) {
  return d[b] | d[b + 1] << 8;
};
var b4 = function(d, b) {
  return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
};
var b8 = function(d, b) {
  return b4(d, b) + b4(d, b + 4) * 4294967296;
};
function inflateSync(data, opts) {
  return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}
var dutf8 = function(d) {
  for (var r = "", i2 = 0; ; ) {
    var c = d[i2++];
    var eb = (c > 127) + (c > 223) + (c > 239);
    if (i2 + eb > d.length)
      return { s: r, r: slc(d, i2 - 1) };
    if (!eb)
      r += String.fromCharCode(c);
    else if (eb == 3) {
      c = ((c & 15) << 18 | (d[i2++] & 63) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
    } else if (eb & 1)
      r += String.fromCharCode((c & 31) << 6 | d[i2++] & 63);
    else
      r += String.fromCharCode((c & 15) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63);
  }
};
function strFromU8(dat, latin1) {
  if (latin1) {
    var r = "";
    for (var i2 = 0; i2 < dat.length; i2 += 16384)
      r += String.fromCharCode.apply(null, dat.subarray(i2, i2 + 16384));
    return r;
  } else if (td) {
    return td.decode(dat);
  } else {
    var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
    if (r.length)
      err(8);
    return s;
  }
}
var slzh = function(d, b) {
  return b + 30 + b2(d, b + 26) + b2(d, b + 28);
};
var dzs = function(d, u, c) {
  return u ? strFromU8(d) : c ? c(d) : strFromU8(d, true);
};
var rzd = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
};
var zh = function(d, b, c) {
  var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = dzs(d.subarray(b + 46, b + 46 + fnl), b2(d, b + 8) & 2048, c), es = b + 46 + fnl;
  var _a2 = z64hs(d, es, efl, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a2[0], su = _a2[1], off = _a2[2];
  return [b2(d, b + 10), rzd(b4(d, b + 12)), sc, su, fn, es + efl + b2(d, b + 32), b4(d, b + 38), off];
};
var z64hs = function(d, b, l, sc, su, off) {
  var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
  var nf = nsc + nsu + noff;
  if (nf) {
    for (; b + 4 < e; b += 4 + b2(d, b + 2)) {
      if (b2(d, b) == 1) {
        return [
          nsc ? b8(d, b + 4 + 8 * nsu) : sc,
          nsu ? b8(d, b + 4) : su,
          noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
          1
        ];
      }
    }
  }
  return [sc, su, off, 0];
};
function unzipSync(data, opts) {
  var files = /* @__PURE__ */ Object.create(null);
  var l = data.length;
  var e = l - 22;
  for (; b4(data, e) != 101010256; --e) {
    if (e < 0 || l - e > 65558)
      err(13);
  }
  ;
  var c = b2(data, e + 8);
  var o = b4(data, e + 16);
  if (b4(data, e - 20) == 117853008) {
    var ze = b8(data, e - 12);
    if (b4(data, ze) == 101075792) {
      c = b4(data, ze + 32);
      o = b8(data, ze + 48);
    }
  }
  if (!c)
    return files;
  var fltr = opts && opts.filter;
  var fnd = opts && opts.filenameDecoder;
  for (var i2 = 0; i2 < c; ++i2) {
    var _a2 = zh(data, o, fnd), c_1 = _a2[0], mtm = _a2[1], sc = _a2[2], su = _a2[3], fn = _a2[4], no = _a2[5], ea = _a2[6], off = _a2[7], b = slzh(data, off);
    o = no;
    if (o > l || b + sc > l || c_1 == 8 && su > sc * 1032)
      err(13);
    if (!fltr || fltr({
      name: fn,
      compression: c_1,
      mtime: mtm,
      attrs: ea,
      size: sc,
      originalSize: su
    })) {
      if (!c_1)
        files[fn] = slc(data, b, b + sc);
      else if (c_1 == 8)
        files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
      else
        err(14, "unknown compression type " + c_1);
    }
  }
  return files;
}

// ../../../hesiod-checks-api/src/tables/importTable.ts
var MAX_CELLS = 2e6;
var MAX_ROWS = 5e4;
var MAX_COLS = 500;
var TableTooLarge = class extends Error {
};
var padRows = (rows) => {
  const width = rows.reduce((widest, row) => Math.max(widest, row.length), 0);
  if (rows.length > MAX_ROWS || width > MAX_COLS || rows.length * width > MAX_CELLS) {
    throw new TableTooLarge(`The table is too large to check (${rows.length} rows x ${width} columns; limits ${MAX_ROWS} rows, ${MAX_COLS} columns, ${MAX_CELLS} cells).`);
  }
  return rows.map((row) => row.length === width ? row : [...row, ...Array(width - row.length).fill("")]);
};
function detectSeparator(text) {
  const counts = /* @__PURE__ */ new Map([[",", 0], [";", 0], ["	", 0]]);
  let quoted = false;
  let previous = "";
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quoted) {
      if (char === '"' && text[index + 1] === '"') index += 1;
      else if (char === '"') quoted = false;
    } else if (char === '"' && (previous === "" || counts.has(previous))) quoted = true;
    else if (char === "\n" || char === "\r") break;
    else if (counts.has(char)) counts.set(char, counts.get(char) + 1);
    previous = char;
  }
  let best = ",";
  for (const separator of [";", "	"]) if (counts.get(separator) > counts.get(best)) best = separator;
  return best;
}
function readCsv(text, name = "Sheet") {
  const body = text.startsWith("\uFEFF") ? text.slice(1) : text;
  const separator = detectSeparator(body);
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  let fieldStarted = false;
  for (let index = 0; index < body.length; index += 1) {
    const char = body[index];
    if (quoted) {
      if (char === '"') {
        if (body[index + 1] === '"') {
          field += '"';
          index += 1;
        } else quoted = false;
      } else field += char;
      continue;
    }
    if (char === '"' && !fieldStarted) {
      quoted = true;
      fieldStarted = true;
    } else if (char === separator) {
      row.push(field);
      field = "";
      fieldStarted = false;
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && body[index + 1] === "\n") index += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
      fieldStarted = false;
    } else {
      field += char;
      fieldStarted = true;
    }
  }
  if (quoted) return { ok: false, message: "A quoted field is never closed." };
  if (fieldStarted || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  try {
    return { ok: true, sheets: [{ name, rows: padRows(rows) }] };
  } catch (e) {
    if (e instanceof TableTooLarge) return { ok: false, message: e.message };
    throw e;
  }
}
var MAX_XLSX_EXPANDED = 40 * 1024 * 1024;
var ENTITIES = { lt: "<", gt: ">", amp: "&", quot: '"', apos: "'" };
var codePoint = (n) => Number.isInteger(n) && n >= 0 && n <= 1114111 ? String.fromCodePoint(n) : "\uFFFD";
function xmlText(raw) {
  return raw.replace(
    /&(#x[0-9a-fA-F]+|#\d+|lt|gt|amp|quot|apos);/g,
    (_, entity) => entity.startsWith("#x") ? codePoint(parseInt(entity.slice(2), 16)) : entity.startsWith("#") ? codePoint(Number(entity.slice(1))) : ENTITIES[entity]
  ).replace(/_x([0-9a-fA-F]{4})_/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}
function attributes(tag) {
  const found = /* @__PURE__ */ new Map();
  for (const match of tag.matchAll(/([\w:.-]+)\s*=\s*("([^"]*)"|'([^']*)')/g)) {
    const name = match[1].includes(":") ? match[1].slice(match[1].indexOf(":") + 1) : match[1];
    if (!found.has(name)) found.set(name, xmlText(match[3] ?? match[4] ?? ""));
  }
  return found;
}
function runText(xml) {
  const plain = xml.replace(/<rPh\b[\s\S]*?<\/rPh>/g, "");
  let text = "";
  for (const match of plain.matchAll(/<t\b[^>]*?(?:\/>|>([\s\S]*?)<\/t>)/g)) text += xmlText(match[1] ?? "");
  return text;
}
function columnIndex(letters) {
  let index = 0;
  for (const letter of letters.toUpperCase()) index = index * 26 + (letter.charCodeAt(0) - 64);
  return index - 1;
}
function numberText(raw) {
  const value = Number(raw);
  if (raw.trim() === "" || !Number.isFinite(value)) return raw;
  return String(Number(value.toPrecision(15)));
}
function readSheet(xml, shared) {
  const rows = [];
  const data = /<sheetData\b[^>]*>([\s\S]*?)<\/sheetData>/.exec(xml)?.[1] ?? "";
  let nextRow = 0;
  for (const rowMatch of data.matchAll(/<row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/row>)/g)) {
    const at = attributes(rowMatch[1]).get("r");
    const rowIndex = at ? Number(at) - 1 : nextRow;
    if (!Number.isInteger(rowIndex) || rowIndex < 0 || rowIndex >= MAX_ROWS) throw new TableTooLarge(`A row number in the workbook is out of range (limit ${MAX_ROWS} rows).`);
    nextRow = rowIndex + 1;
    const cells = [];
    let nextColumn = 0;
    for (const cellMatch of (rowMatch[2] ?? "").matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const attrs = attributes(cellMatch[1]);
      const ref = attrs.get("r");
      const column = ref ? columnIndex(/^[A-Za-z]+/.exec(ref)?.[0] ?? "A") : nextColumn;
      if (column < 0 || column >= MAX_COLS) throw new TableTooLarge(`A column in the workbook is out of range (limit ${MAX_COLS} columns).`);
      nextColumn = column + 1;
      const inner = cellMatch[2] ?? "";
      const value = xmlText(/<v\b[^>]*>([\s\S]*?)<\/v>/.exec(inner)?.[1] ?? "");
      const type = attrs.get("t") ?? "n";
      let text;
      if (type === "s") text = shared[Number(value)] ?? "";
      else if (type === "inlineStr") text = runText(/<is\b[^>]*>([\s\S]*?)<\/is>/.exec(inner)?.[1] ?? "");
      else if (type === "b") text = value === "1" ? "TRUE" : value === "0" ? "FALSE" : value;
      else if (type === "n") text = numberText(value);
      else text = value;
      while (cells.length < column) cells.push("");
      cells[column] = text;
    }
    while (rows.length < rowIndex) rows.push([]);
    rows[rowIndex] = cells;
  }
  return padRows(rows);
}
var partPath = (target) => target.startsWith("/") ? target.slice(1) : `xl/${target.replace(/^\.\//, "")}`;
function readXlsx(bytes) {
  let files;
  let expanded = 0;
  try {
    files = unzipSync(bytes, {
      filter: (f) => {
        if (!/^xl\/(workbook\.xml|_rels\/workbook\.xml\.rels|sharedStrings\.xml|worksheets\/[^/]+\.xml)$/.test(f.name)) return false;
        expanded += f.originalSize;
        if (expanded > MAX_XLSX_EXPANDED) throw new Error("too large");
        return true;
      }
    });
  } catch (e) {
    if (expanded > MAX_XLSX_EXPANDED) return { ok: false, message: `The workbook expands past ${MAX_XLSX_EXPANDED / 1048576} MB; send the one sheet as CSV.` };
    return { ok: false, message: "The file is not an Excel workbook (.xlsx)." };
  }
  const decoder = new TextDecoder("utf-8");
  const part = (path) => files[path] ? decoder.decode(files[path]) : null;
  const workbook = part("xl/workbook.xml");
  if (workbook === null) return { ok: false, message: "The file is not an Excel workbook (.xlsx)." };
  const targets = /* @__PURE__ */ new Map();
  for (const match of (part("xl/_rels/workbook.xml.rels") ?? "").matchAll(/<Relationship\b([^>]*?)\/?>/g)) {
    const attrs = attributes(match[1]);
    if (attrs.get("Id") && attrs.get("Target")) targets.set(attrs.get("Id"), partPath(attrs.get("Target")));
  }
  const shared = [];
  for (const match of (part("xl/sharedStrings.xml") ?? "").matchAll(/<si\b[^>]*?(?:\/>|>([\s\S]*?)<\/si>)/g)) {
    shared.push(runText(match[1] ?? ""));
  }
  const sheets = [];
  for (const [index, match] of [...workbook.matchAll(/<sheet\b([^>]*?)\/?>/g)].entries()) {
    const attrs = attributes(match[1]);
    const path = targets.get(attrs.get("id") ?? "") ?? `xl/worksheets/sheet${index + 1}.xml`;
    const xml = part(path);
    if (xml === null) continue;
    try {
      sheets.push({ name: attrs.get("name") ?? `Sheet${index + 1}`, rows: readSheet(xml, shared) });
    } catch (e) {
      if (e instanceof TableTooLarge) return { ok: false, message: e.message };
      throw e;
    }
  }
  if (sheets.length === 0) return { ok: false, message: "The workbook holds no sheets." };
  return { ok: true, sheets };
}

// ../../../hesiod-checks-api/src/tables/input.ts
var TableInputError = class extends Error {
};
function parseDocument(bytes, label) {
  if (bytes.length === 0) throw new TableInputError(`${label} is empty.`);
  if (bytes[0] === 37 && bytes[1] === 80 && bytes[2] === 68 && bytes[3] === 70) {
    throw new TableInputError(`${label} is a PDF. PDF is not supported for this check because table figures cannot be read from PDFs reliably; send JSON, CSV or XLSX.`);
  }
  if (bytes[0] === 80 && bytes[1] === 75) {
    const r2 = readXlsx(bytes);
    if (!r2.ok) throw new TableInputError(`${label}: ${r2.message}`);
    return { kind: "sheets", format: "xlsx", sheets: r2.sheets };
  }
  if (bytes[0] === 208 && bytes[1] === 207 && bytes[2] === 17 && bytes[3] === 224) {
    throw new TableInputError(`${label} is an older Excel file (.xls). Save it as .xlsx or CSV.`);
  }
  const text = new TextDecoder("utf-8").decode(bytes).replace(/^﻿/, "");
  const t = text.trimStart();
  if (t.startsWith("{")) {
    try {
      const data = JSON.parse(t);
      if (data && typeof data === "object" && !Array.isArray(data)) return { kind: "object", data };
    } catch {
      throw new TableInputError(`${label} looks like JSON but does not parse.`);
    }
  }
  const r = readCsv(text, label);
  if (!r.ok) throw new TableInputError(`${label}: ${r.message}`);
  return { kind: "sheets", format: "csv", sheets: r.sheets };
}
var norm = (s) => s.toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim();

// ../../../hesiod-checks-api/src/tables/exact.ts
var SCALE = 1e4;
function toTenThousandths(value) {
  const scaled = value * SCALE;
  const whole = Math.round(scaled);
  if (Math.abs(scaled - whole) > 1e-6 * Math.max(1, Math.abs(value))) return null;
  return BigInt(whole);
}
function divideRounded(numerator, denominator) {
  const negative = numerator < 0n;
  const magnitude = negative ? -numerator : numerator;
  const quotient = (2n * magnitude + denominator) / (2n * denominator);
  return negative ? -quotient : quotient;
}

// ../../../hesiod-checks-api/src/tables/money.ts
var MAX_FIGURE = 1e11;
var guard = (n, what) => {
  if (!Number.isFinite(n) || Math.abs(n) > MAX_FIGURE) throw new TableInputError(`A ${what} of ${n} is outside the range this check reads (at most ${MAX_FIGURE.toExponential()} in size).`);
  return n;
};
function parseNumber(v) {
  if (v === null || v === void 0) return null;
  if (typeof v === "number") return Number.isFinite(v) ? guard(v, "figure") : null;
  if (typeof v !== "string") return null;
  let s = v.trim();
  if (!s || s === "-" || s === "\u2014" || s === "\u2013") return null;
  let neg = false;
  if (/^\(.*\)$/.test(s)) {
    neg = true;
    s = s.slice(1, -1).trim();
  }
  s = s.replace(/^[-−]\s*\$/, "-").replace(/\$/g, "").replace(/\s+/g, "").replace(/,(?=\d{3}(\D|$))/g, "");
  if (s.endsWith("%")) s = s.slice(0, -1);
  if (s.startsWith("\u2212")) s = `-${s.slice(1)}`;
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return null;
  const n = Number(s);
  if (!Number.isFinite(n)) return null;
  guard(n, "figure");
  return neg ? -n : n;
}
function decimalsOf(v) {
  const s = typeof v === "number" ? String(v) : typeof v === "string" ? v.trim().replace(/%$/, "") : "";
  if (/e/i.test(s)) return 6;
  const m = /\.(\d+)/.exec(s);
  return m ? m[1].length : 0;
}
function toCents(dollars2) {
  guard(dollars2, "figure");
  const t = toTenThousandths(dollars2) ?? BigInt(Math.round(dollars2 * 1e4));
  return Number(divideRounded(t, 100n));
}
var dollars = (c) => Number((c / 100).toFixed(2));
function percentOf(amount, percent) {
  guard(percent, "rate");
  const p = toTenThousandths(percent) ?? BigInt(Math.round(percent * 1e4));
  return Number(divideRounded(BigInt(amount) * p, 1000000n));
}
function readRate(v) {
  const n = parseNumber(v);
  if (n === null) return null;
  const typedPercent = typeof v === "string" && v.trim().endsWith("%");
  if (!typedPercent && Math.abs(n) <= 1 && n !== 0) return Number((n * 100).toPrecision(12));
  return n;
}

// ../../../hesiod-checks-api/src/payapp/parse.ts
var G702_KEYS = [
  "original_contract_sum",
  "net_change_orders",
  "contract_sum_to_date",
  "total_completed_and_stored",
  "retainage_completed_work",
  "retainage_stored_materials",
  "total_retainage",
  "total_earned_less_retainage",
  "previous_certificates",
  "current_payment_due",
  "balance_to_finish_including_retainage"
];
var G702_LINE = {
  original_contract_sum: "1",
  net_change_orders: "2",
  contract_sum_to_date: "3",
  total_completed_and_stored: "4",
  retainage_completed_work: "5a",
  retainage_stored_materials: "5b",
  total_retainage: "5",
  total_earned_less_retainage: "6",
  previous_certificates: "7",
  current_payment_due: "8",
  balance_to_finish_including_retainage: "9"
};
var LINE_COLS = ["scheduled_value", "previous", "this_period", "stored", "total_completed", "balance", "retainage"];
var COL_LETTER = {
  scheduled_value: "C",
  previous: "D",
  this_period: "E",
  stored: "F",
  total_completed: "G",
  percent: "G/C %",
  balance: "H",
  retainage: "I"
};
var CO_RE = /^(c\.?o\.?|pco|cco|change\s*order)\s*[-#:]?\s*\d*\b|\bchange\s*order\b/i;
var CO_DESC_RE = /^(c\.?o\.?|pco|cco)\s*(#|no\.?|-|:|\s)\s*\d+\b|\bchange\s*order\b/i;
var isCo = (item, desc) => CO_RE.test(item.trim()) || CO_DESC_RE.test(desc.trim());
var cents = (v) => {
  const n = parseNumber(v);
  return n === null ? void 0 : toCents(n);
};
var JSON_LINE_ALIASES = {
  scheduled_value: ["scheduled_value", "scheduledValue", "C", "c"],
  previous: ["previous", "from_previous", "previous_application", "D", "d"],
  this_period: ["this_period", "thisPeriod", "work_this_period", "E", "e"],
  stored: ["stored", "materials_stored", "materials_presently_stored", "F", "f"],
  total_completed: ["total_completed", "total_completed_and_stored", "totalCompleted", "G", "g"],
  balance: ["balance", "balance_to_finish", "H", "h"],
  retainage: ["retainage", "I", "i"]
};
var pick = (o, keys) => {
  for (const k of keys) if (o[k] !== void 0 && o[k] !== null && o[k] !== "") return o[k];
  return void 0;
};
function fromObject(d) {
  const notes = [];
  const both = readRate(d.retainage_pct ?? d.retainage_percent);
  const g702src = d.g702 && typeof d.g702 === "object" ? d.g702 : d;
  const g702 = {};
  for (const k of G702_KEYS) {
    const c = cents(g702src[k]);
    if (c !== void 0) g702[k] = c;
  }
  const linesSrc = Array.isArray(d.lines) ? d.lines : Array.isArray(d.g703) ? d.g703 : null;
  if (!linesSrc) throw new TableInputError("The pay application has no lines: send a 'lines' array (G703 continuation sheet).");
  const lines = [];
  linesSrc.forEach((l, i2) => {
    const item = uniqueItem(lines, String(l?.item ?? l?.item_no ?? l?.A ?? i2 + 1), notes);
    const description = String(l?.description ?? l?.B ?? "");
    const values = {};
    for (const c of LINE_COLS) {
      const v = cents(pick(l ?? {}, JSON_LINE_ALIASES[c]));
      if (v !== void 0) values[c] = v;
    }
    const pRaw = pick(l ?? {}, ["percent", "percent_complete", "pct"]);
    const p = parseNumber(pRaw);
    lines.push({ item, description, change_order: l?.change_order === true || l?.change_order !== false && isCo(item, description), values, percent: p, percent_decimals: decimalsOf(pRaw) });
  });
  const totals = {};
  if (d.g703_totals && typeof d.g703_totals === "object") for (const c of LINE_COLS) {
    const v = cents(pick(d.g703_totals, JSON_LINE_ALIASES[c]));
    if (v !== void 0) totals[c] = v;
  }
  let co = null;
  if (d.change_orders && typeof d.change_orders === "object") {
    const s = d.change_orders;
    co = { previous_additions: cents(s.previous_additions) ?? 0, previous_deductions: cents(s.previous_deductions) ?? 0, this_period_additions: cents(s.this_period_additions) ?? 0, this_period_deductions: cents(s.this_period_deductions) ?? 0 };
  }
  const appNo = parseNumber(d.application_no ?? d.application_number);
  return {
    application_no: appNo,
    period_to: d.period_to ? String(d.period_to) : null,
    retainage_pct_work: readRate(d.retainage_pct_work) ?? both,
    retainage_pct_stored: readRate(d.retainage_pct_stored) ?? both,
    g702,
    change_orders: co,
    lines,
    g703_totals: totals,
    notes
  };
}
var HEADER_RULES = [
  ["previous", /previous/],
  ["this_period", /this period|this application|this month/],
  ["total_completed", /total complet|complet\w* (and|&) stored|completed & stored|g\s*=|d\s*\+\s*e\s*\+\s*f/],
  ["stored", /stored/],
  ["retainage", /retainage|retention/],
  ["percent", /%|percent|pct/],
  ["balance", /balance/],
  ["scheduled_value", /scheduled value|schedule of values|contract value|^value$/],
  ["description", /description/],
  ["change_order", /^(type|change order\??|co\??)$/],
  ["item", /^item|item no|^no\.?$|^#$/]
];
function mapHeader(row) {
  const cols = /* @__PURE__ */ new Map();
  row.forEach((cell, i2) => {
    const h = norm(cell);
    if (!h) return;
    for (const [key, re] of HEADER_RULES) if (re.test(h)) {
      if (!cols.has(key)) cols.set(key, i2);
      break;
    }
  });
  return cols.has("scheduled_value") && (cols.has("previous") || cols.has("this_period") || cols.has("total_completed")) ? cols : null;
}
function rowText(row) {
  return row.filter((c) => c && parseNumber(c) === null).join(" ");
}
function numericCells(row) {
  return row.map((c, i2) => ({ c, i: i2, n: parseNumber(c) })).filter((x2) => x2.n !== null);
}
var SUMMARY_RULES = [
  ["original_contract_sum", /original contract sum/],
  ["net_change_orders", /net change.*change order|net change by change/],
  ["contract_sum_to_date", /contract sum to date/],
  ["total_completed_and_stored", /total completed (and|&) stored/],
  ["total_earned_less_retainage", /total earned less retainage/],
  ["previous_certificates", /previous certificates/],
  ["current_payment_due", /current payment due/],
  ["balance_to_finish_including_retainage", /balance to finish/],
  ["total_retainage", /total retainage/],
  ["retainage_stored_materials", /(retainage|retention).*stored|stored.*(retainage|retention)/],
  ["retainage_completed_work", /(retainage|retention).*(completed work|work completed)|(completed work|work completed).*(retainage|retention)/]
];
var GRAND_TOTAL_RE = /^(grand )?totals?\s*[:.]?$|^grand totals?\b|^totals? (this application|to date|contract)\b/;
var SUBTOTAL_RE = /\bsub-?\s?totals?\b|\btotals?\s*[:.]?$/;
function uniqueItem(lines, item, notes) {
  if (!lines.some((l) => l.item === item)) return item;
  let n = 2;
  while (lines.some((l) => l.item === `${item} (${n})`)) n++;
  notes.push(`Item "${item}" appears more than once; the later line is item "${item} (${n})".`);
  return `${item} (${n})`;
}
function fromSheets(sheets, format) {
  const notes = [];
  let table = null;
  let headerRows = 1;
  for (let s = 0; s < sheets.length && !table; s++) {
    const rows2 = sheets[s].rows;
    for (let r = 0; r < rows2.length; r++) {
      const cols = mapHeader(rows2[r]);
      if (!cols) continue;
      table = { sheet: s, header: r, cols };
      const next = rows2[r + 1];
      if (next && next.some((c) => c.trim()) && numericCells(next).length === 0) {
        const both2 = mapHeader(rows2[r].map((c, i2) => `${c} ${next[i2] ?? ""}`.trim()));
        if (both2 && both2.size > cols.size) {
          table.cols = both2;
          headerRows = 2;
        }
      }
      break;
    }
  }
  if (!table) throw new TableInputError("No G703 table found: no header row has a 'Scheduled Value' column.");
  const rows = sheets[table.sheet].rows;
  const col = (row, k) => table.cols.has(k) ? row[table.cols.get(k)] ?? "" : "";
  const lines = [];
  const totals = {};
  let pctRaw = [];
  const used = /* @__PURE__ */ new Set([table.header, table.header + headerRows - 1]);
  let end = rows.length;
  for (let r = table.header + headerRows; r < rows.length; r++) {
    const row = rows[r];
    const item = col(row, "item").trim();
    const desc = col(row, "description").trim();
    const values = {};
    for (const c of LINE_COLS) {
      const v = cents(col(row, c));
      if (v !== void 0) values[c] = v;
    }
    const label = norm(`${item} ${desc}`);
    if (GRAND_TOTAL_RE.test(label)) {
      Object.assign(totals, values);
      used.add(r);
      end = r + 1;
      break;
    }
    if (/\bsub-?\s?totals?\b/.test(label) || !/^\s*[\w.-]*\d/.test(item) && SUBTOTAL_RE.test(label)) {
      notes.push(`Row ${r + 1} ("${`${item} ${desc}`.trim()}") read as a subtotal and skipped.`);
      used.add(r);
      continue;
    }
    if (Object.keys(values).length === 0) {
      if (lines.length && !item && !desc) {
      }
      used.add(r);
      continue;
    }
    if (values.scheduled_value === void 0 && !item) {
      end = r;
      break;
    }
    const coCell = norm(col(row, "change_order"));
    const line = {
      item: uniqueItem(lines, item || String(lines.length + 1), notes),
      description: desc,
      change_order: coCell ? /^(y|yes|true|co|change order|1)$/.test(coCell) : isCo(item, desc),
      values,
      percent: null,
      percent_decimals: 0
    };
    const pr = col(row, "percent");
    if (pr.trim()) pctRaw.push({ line, raw: pr });
    lines.push(line);
    used.add(r);
  }
  const pctVals = pctRaw.map((p) => ({ ...p, n: parseNumber(p.raw), typed: p.raw.trim().endsWith("%") }));
  let agreeP = 0, agreeF = 0;
  for (const p of pctVals) {
    const v = p.line.values, c = v.scheduled_value;
    if (p.typed || p.n === null || !c) continue;
    const exact = (v.total_completed ?? (v.previous ?? 0) + (v.this_period ?? 0) + (v.stored ?? 0)) / c * 100;
    if (Math.abs(p.n - exact) <= 0.5) agreeP++;
    if (Math.abs(p.n * 100 - exact) <= 0.5) agreeF++;
  }
  const untyped = pctVals.filter((p) => !p.typed && p.n !== null);
  const asFraction = untyped.length > 0 && (agreeF !== agreeP ? agreeF > agreeP : format === "xlsx" && untyped.every((p) => Math.abs(p.n) <= 1.5) && untyped.some((p) => p.n !== 0));
  if (asFraction) notes.push("The % column holds fractions (spreadsheet percent cells); read as fraction x 100.");
  for (const p of pctVals) {
    if (p.n === null) continue;
    p.line.percent = !p.typed && asFraction ? Number((p.n * 100).toPrecision(12)) : p.n;
    p.line.percent_decimals = !p.typed && asFraction ? Math.max(0, decimalsOf(p.raw) - 2) : decimalsOf(p.raw);
  }
  const g702 = {};
  let rw = null, rs = null, both = null, appNo = null, periodTo = null;
  let co = null;
  let retHeading = 0;
  sheets.forEach((sh, s) => sh.rows.forEach((row, r) => {
    if (s === table.sheet && r >= table.header && r < end && used.has(r)) return;
    let text = norm(rowText(row));
    if (!text) return;
    if (/^(5\.?\s*)?(retainage|retention)\s*:?$/.test(text) && numericCells(row).length === 0) {
      retHeading = 3;
      return;
    }
    if (retHeading > 0) {
      retHeading--;
      if (!/retainage|retention/.test(text) && /^[ab][.)]?\s/.test(text)) text = `retainage ${text}`;
    }
    const nums = numericCells(row);
    if (/application (no|number|#)/.test(text) && nums.length) {
      appNo = nums[0].n;
      return;
    }
    if (/period to/.test(text)) {
      const t = row.find((c) => /\d{4}-\d{2}-\d{2}|\d{1,2}\/\d{1,2}\/\d{2,4}/.test(c));
      if (t) periodTo = t.trim();
      return;
    }
    if (/previous months/.test(text) && nums.length >= 2) {
      co ??= { previous_additions: 0, previous_deductions: 0, this_period_additions: 0, this_period_deductions: 0 };
      co.previous_additions = toCents(nums[0].n);
      co.previous_deductions = toCents(Math.abs(nums[1].n));
      return;
    }
    if (/(approved )?this (month|period)/.test(text) && /change|approved/.test(text) && nums.length >= 2) {
      co ??= { previous_additions: 0, previous_deductions: 0, this_period_additions: 0, this_period_deductions: 0 };
      co.this_period_additions = toCents(nums[0].n);
      co.this_period_deductions = toCents(Math.abs(nums[1].n));
      return;
    }
    const rateLike = (c) => /%\s*$/.test(c.trim()) || !/[$,]/.test(c) && Math.abs(parseNumber(c) ?? 1e9) <= 100;
    const pctInLabel = /(\d+(?:\.\d+)?)\s*%/.exec(row.filter((c) => /%/.test(c)).join(" "));
    if (/(retainage|retention)/.test(text) && /(rate|percent|%)\s*$/.test(text) && !/stored|completed/.test(text) && nums.length === 1 && rateLike(nums[0].c)) {
      both = readRate(nums[0].c);
      return;
    }
    if (/(retainage|retention)/.test(text) && /(rate|percent)/.test(text) && !/variable/.test(text) && nums.length === 1 && rateLike(nums[0].c)) {
      const rate = readRate(nums[0].c);
      if (/stored/.test(text)) rs = rate;
      else if (/completed|work/.test(text)) rw = rate;
      else both = rate;
      return;
    }
    for (const [key, re] of SUMMARY_RULES) {
      if (!re.test(text)) continue;
      const amounts = nums.filter((x2) => !/%/.test(x2.c));
      if (key === "retainage_completed_work" || key === "retainage_stored_materials") {
        let rate = pctInLabel ? Number(pctInLabel[1]) : null;
        if (rate === null && amounts.length >= 2) rate = readRate(amounts[0].c);
        if (rate !== null) {
          if (key === "retainage_completed_work") rw = rate;
          else rs = rate;
        }
      }
      const last = amounts[amounts.length - 1];
      if (last && g702[key] === void 0) g702[key] = toCents(last.n);
      return;
    }
  }));
  if (!lines.length) throw new TableInputError("The G703 table has a header but no lines.");
  return {
    application_no: appNo,
    period_to: periodTo,
    retainage_pct_work: rw ?? both,
    retainage_pct_stored: rs ?? both,
    g702,
    change_orders: co,
    lines,
    g703_totals: totals,
    notes
  };
}
function readPayApp(p) {
  return p.kind === "object" ? fromObject(p.data) : fromSheets(p.sheets, p.format);
}

// ../../../hesiod-checks-api/src/payapp/check.ts
var LABEL = {
  scheduled_value: "scheduled value",
  previous: "from previous application",
  this_period: "work completed this period",
  stored: "materials presently stored",
  total_completed: "total completed and stored",
  balance: "balance to finish",
  retainage: "retainage"
};
var G702_LABEL = {
  original_contract_sum: "original contract sum",
  net_change_orders: "net change by change orders",
  contract_sum_to_date: "contract sum to date",
  total_completed_and_stored: "total completed and stored to date",
  retainage_completed_work: "retainage on completed work",
  retainage_stored_materials: "retainage on stored material",
  total_retainage: "total retainage",
  total_earned_less_retainage: "total earned less retainage",
  previous_certificates: "less previous certificates for payment",
  current_payment_due: "current payment due",
  balance_to_finish_including_retainage: "balance to finish, including retainage"
};
var usd = (c) => c === null || c === void 0 ? null : dollars(c);
var fmt = (c) => `${c < 0 ? "-" : ""}$${(Math.abs(c) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
var lineName = (l) => `G703 item ${l.item}${l.description ? ` (${l.description})` : ""}`;
var sum = (xs) => xs.reduce((a2, x2) => a2 + (x2 ?? 0), 0);
function runPayAppCheck(app, prior2, opts = {}) {
  const findings = [];
  const notChecked = [];
  const push = (f) => {
    const difference = f.expected !== null && f.found !== null ? Number((f.found - f.expected).toFixed(f.unit === "percent" ? 4 : 2)) : null;
    findings.push({ ...f, difference, dollar_impact: f.dollar_impact !== void 0 ? f.dollar_impact : f.unit === "usd" ? difference : null });
  };
  const money = (code, sev, location, item, g702, field, rule, expected, found, message, tol = 0) => {
    if (Math.abs(found - expected) <= tol) return false;
    push({ code, severity: sev, location, line_item: item, g702_line: g702, field, rule, expected: dollars(expected), found: dollars(found), unit: "usd", message: `${message} Expected ${fmt(expected)}, found ${fmt(found)} (${found > expected ? "over" : "under"} by ${fmt(Math.abs(found - expected))}).` });
    return true;
  };
  const rw = app.retainage_pct_work, rs = app.retainage_pct_stored;
  const hasLineRet = app.lines.some((l) => l.values.retainage !== void 0);
  const actual = app.lines.map((l) => {
    const v = l.values;
    const g2 = (v.previous ?? 0) + (v.this_period ?? 0) + (v.stored ?? 0);
    return { l, g: g2 };
  });
  for (const { l, g: g2 } of actual) {
    const v = l.values, name = lineName(l);
    if (v.scheduled_value === void 0) {
      push({ code: "line_missing_scheduled_value", severity: "warning", location: name, line_item: l.item, g702_line: null, field: "scheduled_value", rule: "Every G703 line has a scheduled value (column C).", expected: null, found: null, unit: "usd", message: `${name} has no scheduled value, so its percent, balance and over-billing cannot be checked.` });
    }
    if (v.total_completed !== void 0) {
      money("line_total_completed", "error", `${name}, column G`, l.item, null, "total_completed", "G = D + E + F", g2, v.total_completed, `${name}: total completed and stored (G) does not equal previous + this period + stored (D + E + F).`);
    }
    const gRep = v.total_completed ?? g2;
    const c = v.scheduled_value;
    if (c !== void 0) {
      if (v.balance !== void 0) money("line_balance", "error", `${name}, column H`, l.item, null, "balance", "H = C - G", c - gRep, v.balance, `${name}: balance to finish (H) does not equal scheduled value less total completed (C - G).`);
      if (l.percent !== null && c !== 0) {
        const exact = gRep / c * 100;
        const tol = 0.5 * 10 ** -l.percent_decimals + 1e-9;
        if (Math.abs(l.percent - exact) > tol) {
          push({
            code: "line_percent",
            severity: "error",
            location: `${name}, column G/C`,
            line_item: l.item,
            g702_line: null,
            field: "percent",
            rule: "% = G / C x 100",
            expected: Number(exact.toFixed(4)),
            found: l.percent,
            unit: "percent",
            dollar_impact: dollars(Math.round((l.percent - exact) / 100 * c)),
            message: `${name}: percent complete is ${l.percent}% but G / C is ${exact.toFixed(2)}%. The stated percent implies ${fmt(Math.round(l.percent / 100 * c))} completed against ${fmt(gRep)} shown.`
          });
        }
      }
      if (c >= 0 && g2 > c) {
        push({
          code: "line_over_100_percent",
          severity: "error",
          location: `${name}, column G`,
          line_item: l.item,
          g702_line: null,
          field: "total_completed",
          rule: "G <= C (no line billed past its scheduled value; balance H not negative)",
          expected: dollars(c),
          found: dollars(g2),
          unit: "usd",
          message: `${name}: billed ${c ? `${(g2 / c * 100).toFixed(2)}%` : "more than 100%"} of its scheduled value; total completed and stored ${fmt(g2)} exceeds ${fmt(c)} by ${fmt(g2 - c)}, leaving a negative balance to finish.`
        });
      }
    }
    for (const k of ["previous", "this_period", "stored"]) {
      const x2 = v[k];
      if (x2 !== void 0 && x2 < 0 && !l.change_order) {
        push({
          code: "line_negative_amount",
          severity: "warning",
          location: `${name}, column ${COL_LETTER[k]}`,
          line_item: l.item,
          g702_line: null,
          field: k,
          rule: "D, E and F are not negative on a contract line",
          expected: 0,
          found: dollars(x2),
          unit: "usd",
          message: `${name}: ${LABEL[k]} is negative (${fmt(x2)}). A credit belongs on a change-order or deduct line, or needs an explanation.`
        });
      }
    }
    if (hasLineRet && v.retainage !== void 0) {
      if (rw === null || rs === null && (v.stored ?? 0) !== 0) {
      } else {
        const exp = percentOf((v.previous ?? 0) + (v.this_period ?? 0), rw) + percentOf(v.stored ?? 0, rs ?? 0);
        money("line_retainage", "error", `${name}, column I`, l.item, null, "retainage", `I = ${rw}% x (D + E) + ${rs ?? 0}% x F`, exp, v.retainage, `${name}: retainage does not match the stated rates.`, 1);
      }
    }
  }
  if (hasLineRet && rw === null) notChecked.push({ rule: "line_retainage", reason: "No retainage rate was stated." });
  const lineSum = (k) => sum(app.lines.map((l) => l.values[k]));
  for (const k of LINE_COLS) {
    const t = app.g703_totals[k];
    if (t === void 0) continue;
    money("g703_column_total", "error", `G703 grand total, column ${COL_LETTER[k]}`, null, null, k, `Grand total ${COL_LETTER[k]} = sum of the lines`, lineSum(k), t, `G703 grand total for ${LABEL[k]} does not equal the sum of the lines.`);
  }
  const g = app.g702;
  const has = (...ks) => ks.every((k) => g[k] !== void 0);
  const gl = (k) => `G702 line ${G702_LINE[k]} (${G702_LABEL[k]})`;
  const sumC = lineSum("scheduled_value");
  const sumDE = lineSum("previous") + lineSum("this_period");
  const sumF = lineSum("stored");
  const sumG = sumDE + sumF;
  if (has("original_contract_sum", "net_change_orders", "contract_sum_to_date")) {
    money("g702_contract_sum_to_date", "error", gl("contract_sum_to_date"), null, "3", "contract_sum_to_date", "Line 3 = line 1 + line 2", g.original_contract_sum + g.net_change_orders, g.contract_sum_to_date, "Contract sum to date does not equal the original contract sum plus net change orders.");
  }
  if (has("contract_sum_to_date")) {
    money("g702_sov_vs_contract_sum", "error", `G703 scheduled values vs ${gl("contract_sum_to_date")}`, null, "3", "scheduled_value", "Sum of G703 column C = line 3", g.contract_sum_to_date, sumC, "The schedule of values (G703 column C) does not add up to the contract sum to date.");
  }
  if (has("total_completed_and_stored")) {
    money("g702_total_completed", "error", gl("total_completed_and_stored"), null, "4", "total_completed_and_stored", "Line 4 = sum of G703 (D + E + F)", sumG, g.total_completed_and_stored, "Total completed and stored to date does not tie to the G703 lines.");
  }
  if (rw !== null && has("retainage_completed_work") && !retainageAccepted(app, "work", g.retainage_completed_work)) {
    money("g702_retainage_completed_work", "error", gl("retainage_completed_work"), null, "5a", "retainage_completed_work", `Line 5a = ${rw}% x sum of G703 (D + E)`, percentOf(sumDE, rw), g.retainage_completed_work, `Retainage on completed work is not ${rw}% of work completed (${fmt(sumDE)}).`, 1);
  }
  if (rs !== null && has("retainage_stored_materials") && !retainageAccepted(app, "stored", g.retainage_stored_materials)) {
    money("g702_retainage_stored_materials", "error", gl("retainage_stored_materials"), null, "5b", "retainage_stored_materials", `Line 5b = ${rs}% x sum of G703 F`, percentOf(sumF, rs), g.retainage_stored_materials, `Retainage on stored material is not ${rs}% of stored material (${fmt(sumF)}).`, 1);
  }
  if (has("total_retainage")) {
    if (has("retainage_completed_work", "retainage_stored_materials")) {
      money("g702_total_retainage", "error", gl("total_retainage"), null, "5", "total_retainage", "Line 5 = 5a + 5b", g.retainage_completed_work + g.retainage_stored_materials, g.total_retainage, "Total retainage does not equal 5a + 5b.");
    } else if (rw !== null && (rs !== null || sumF === 0)) {
      money("g702_total_retainage", "error", gl("total_retainage"), null, "5", "total_retainage", `Line 5 = ${rw}% x (D + E) + ${rs ?? 0}% x F`, percentOf(sumDE, rw) + percentOf(sumF, rs ?? 0), g.total_retainage, "Total retainage does not match the stated rates applied to the G703 totals.", 1);
    }
    if (hasLineRet) {
      money("g702_retainage_vs_lines", "error", `${gl("total_retainage")} vs G703 column I`, null, "5", "total_retainage", "Line 5 = sum of G703 column I", lineSum("retainage"), g.total_retainage, "Total retainage does not tie to the retainage column on the G703.", Math.ceil(app.lines.length / 2));
    }
  }
  if (rw === null && (has("retainage_completed_work") || has("total_retainage"))) notChecked.push({ rule: "g702_retainage_rate", reason: "No retainage rate was stated, so retainage amounts were not checked against a rate." });
  const ret5 = g.total_retainage ?? (has("retainage_completed_work", "retainage_stored_materials") ? g.retainage_completed_work + g.retainage_stored_materials : void 0);
  if (has("total_completed_and_stored", "total_earned_less_retainage") && ret5 !== void 0) {
    money("g702_earned_less_retainage", "error", gl("total_earned_less_retainage"), null, "6", "total_earned_less_retainage", "Line 6 = line 4 - line 5", g.total_completed_and_stored - ret5, g.total_earned_less_retainage, "Total earned less retainage does not equal line 4 less line 5.");
  }
  if (has("total_earned_less_retainage", "previous_certificates", "current_payment_due")) {
    money("g702_current_payment_due", "error", gl("current_payment_due"), null, "8", "current_payment_due", "Line 8 = line 6 - line 7", g.total_earned_less_retainage - g.previous_certificates, g.current_payment_due, "Current payment due does not equal line 6 less line 7.");
  }
  if (has("contract_sum_to_date", "total_earned_less_retainage", "balance_to_finish_including_retainage")) {
    money("g702_balance_to_finish", "error", gl("balance_to_finish_including_retainage"), null, "9", "balance_to_finish_including_retainage", "Line 9 = line 3 - line 6", g.contract_sum_to_date - g.total_earned_less_retainage, g.balance_to_finish_including_retainage, "Balance to finish including retainage does not equal line 3 less line 6.");
  }
  const coLines = app.lines.filter((l) => l.change_order);
  if (app.change_orders && has("net_change_orders")) {
    const s = app.change_orders;
    money("change_order_summary", "error", `${gl("net_change_orders")} vs change order summary`, null, "2", "net_change_orders", "Line 2 = (previous + this period additions) - (previous + this period deductions)", s.previous_additions + s.this_period_additions - s.previous_deductions - s.this_period_deductions, g.net_change_orders, "Net change by change orders does not match the change order summary.");
  }
  if (coLines.length && has("net_change_orders")) {
    money("change_order_lines", "error", `G703 change-order lines vs ${gl("net_change_orders")}`, null, "2", "scheduled_value", "Sum of scheduled values on change-order lines = line 2", g.net_change_orders, sum(coLines.map((l) => l.values.scheduled_value)), `The change-order lines on the G703 (${coLines.map((l) => l.item).join(", ")}) do not add up to the net change by change orders.`);
  } else if (!coLines.length && has("net_change_orders") && g.net_change_orders !== 0) {
    notChecked.push({ rule: "change_order_lines", reason: "Line 2 is not zero but no G703 line is marked as a change order (item or description starting 'CO' or containing 'change order', or change_order: true)." });
  }
  let continuity = null;
  if (prior2) {
    const byItem = new Map(prior2.lines.map((l) => [l.item, l]));
    const hasPrevColumn = app.lines.some((l) => l.values.previous !== void 0);
    let matched = 0;
    for (const l of app.lines) {
      const p = byItem.get(l.item);
      if (!p) continue;
      matched++;
      const name = lineName(l);
      const priorDone = (p.values.previous ?? 0) + (p.values.this_period ?? 0);
      if (hasPrevColumn) {
        const d = l.values.previous ?? 0;
        const priorG = priorDone + (p.values.stored ?? 0);
        money(
          "prior_previous_column",
          "error",
          `${name}, column D`,
          l.item,
          null,
          "previous",
          "D = prior application's D + E (work completed to date; stored material stays in F until installed)",
          priorDone,
          d,
          `${name}: 'from previous application' does not equal the work completed to date on application ${prior2.application_no ?? "(prior)"}.${d === priorG && priorG !== priorDone ? " It equals the prior total including stored material, which counts stored material as work in place." : ""}`
        );
      }
      if (!l.change_order && l.values.scheduled_value !== void 0 && p.values.scheduled_value !== void 0 && l.values.scheduled_value !== p.values.scheduled_value) {
        money("prior_scheduled_value_changed", "warning", `${name}, column C`, l.item, null, "scheduled_value", "A contract line's scheduled value changes only by change order", p.values.scheduled_value, l.values.scheduled_value, `${name}: scheduled value changed since the prior application without a change-order line.`);
      }
    }
    for (const p of prior2.lines) {
      if (!app.lines.some((l) => l.item === p.item)) {
        const g0 = (p.values.previous ?? 0) + (p.values.this_period ?? 0) + (p.values.stored ?? 0);
        push({
          code: "prior_line_missing",
          severity: "error",
          location: `G703 item ${p.item}${p.description ? ` (${p.description})` : ""}`,
          line_item: p.item,
          g702_line: null,
          field: "item",
          rule: "Every line on the prior application carries forward",
          expected: dollars(g0),
          found: null,
          unit: "usd",
          dollar_impact: dollars(-g0),
          message: `Item ${p.item} was on application ${prior2.application_no ?? "(prior)"} with ${fmt(g0)} completed and stored, and is missing from this application.`
        });
      }
    }
    const priorCorrected = corrected(prior2, null);
    if (has("previous_certificates")) {
      money("prior_previous_certificates", "error", gl("previous_certificates"), null, "7", "previous_certificates", "Line 7 = prior application's line 6 (total earned less retainage)", priorCorrected.total_earned_less_retainage, g.previous_certificates, `Previous certificates do not equal total earned less retainage on application ${prior2.application_no ?? "(prior)"}.`);
    }
    if (app.application_no !== null && prior2.application_no !== null && app.application_no !== prior2.application_no + 1) {
      push({ code: "prior_application_number", severity: "warning", location: "G702 application number", line_item: null, g702_line: null, field: "application_no", rule: "Application number = prior + 1", expected: prior2.application_no + 1, found: app.application_no, unit: "count", dollar_impact: null, message: `Application ${app.application_no} follows application ${prior2.application_no}; a skipped or repeated number needs an explanation.` });
    }
    continuity = { prior_application_no: prior2.application_no, lines_matched: matched, prior_lines: prior2.lines.length, prior_total_earned_less_retainage: dollars(priorCorrected.total_earned_less_retainage) };
  } else {
    notChecked.push({ rule: "prior_continuity", reason: "No prior pay application was sent; 'from previous application' and line 7 were not checked against it." });
  }
  const fixed = corrected(app, prior2 ? corrected(prior2, null) : null);
  const reportedDue = g.current_payment_due;
  const wip = wipBlock(fixed, opts);
  const severityRank = { error: 0, warning: 1, info: 2 };
  findings.sort((a2, b) => severityRank[a2.severity] - severityRank[b.severity]);
  return {
    application_no: app.application_no,
    period_to: app.period_to,
    retainage_pct: { completed_work: rw, stored_materials: rs },
    lines: app.lines.length,
    change_order_lines: coLines.map((l) => l.item),
    summary: {
      findings: findings.length,
      errors: findings.filter((f) => f.severity === "error").length,
      warnings: findings.filter((f) => f.severity === "warning").length,
      current_payment_due_reported: usd(reportedDue),
      current_payment_due_corrected: usd(fixed.current_payment_due),
      current_payment_due_difference: reportedDue === void 0 ? null : dollars(reportedDue - fixed.current_payment_due)
    },
    findings,
    corrected: { ...Object.fromEntries(G702_KEYS.map((k) => [k, dollars(fixed[k])])), basis: fixed.basis },
    continuity,
    wip,
    not_checked: notChecked,
    reading_notes: app.notes
  };
}
function retainageAccepted(app, part, stated) {
  const rate = part === "work" ? app.retainage_pct_work : app.retainage_pct_stored;
  if (rate === null) return false;
  const base = (l) => part === "work" ? (l.values.previous ?? 0) + (l.values.this_period ?? 0) : l.values.stored ?? 0;
  const onTotal = percentOf(sum(app.lines.map(base)), rate);
  const byLine = sum(app.lines.map((l) => percentOf(base(l), rate)));
  return Math.abs(stated - onTotal) <= 1 || Math.abs(stated - byLine) <= 1;
}
function corrected(app, prior2) {
  const g = app.g702;
  const lineSum = (k) => sum(app.lines.map((l) => l.values[k]));
  const de = lineSum("previous") + lineSum("this_period");
  const f = lineSum("stored");
  const total = de + f;
  const rw = app.retainage_pct_work, rs = app.retainage_pct_stored;
  let r5a, r5b, basis;
  if (rw !== null && (rs !== null || f === 0)) {
    r5a = g.retainage_completed_work !== void 0 && retainageAccepted(app, "work", g.retainage_completed_work) ? g.retainage_completed_work : percentOf(de, rw);
    r5b = rs !== null && g.retainage_stored_materials !== void 0 && retainageAccepted(app, "stored", g.retainage_stored_materials) ? g.retainage_stored_materials : percentOf(f, rs ?? 0);
    basis = "rates";
  } else if (app.lines.some((l) => l.values.retainage !== void 0)) {
    r5a = lineSum("retainage");
    r5b = 0;
    basis = "g703_column_i";
  } else {
    r5b = g.retainage_stored_materials ?? 0;
    r5a = g.retainage_completed_work ?? (g.total_retainage !== void 0 ? g.total_retainage - r5b : 0);
    basis = "as_reported";
  }
  const original = g.original_contract_sum ?? (g.contract_sum_to_date !== void 0 && g.net_change_orders !== void 0 ? g.contract_sum_to_date - g.net_change_orders : lineSum("scheduled_value") - (g.net_change_orders ?? 0));
  const net = g.net_change_orders ?? 0;
  const csd = original + net;
  const earned = total - r5a - r5b;
  const prev = prior2 ? prior2.total_earned_less_retainage : g.previous_certificates ?? 0;
  return {
    original_contract_sum: original,
    net_change_orders: net,
    contract_sum_to_date: csd,
    total_completed_and_stored: total,
    retainage_completed_work: r5a,
    retainage_stored_materials: r5b,
    total_retainage: r5a + r5b,
    total_earned_less_retainage: earned,
    previous_certificates: prev,
    current_payment_due: earned - prev,
    balance_to_finish_including_retainage: csd - earned,
    basis: { retainage: basis, previous_certificates: prior2 ? "prior_application" : "as_reported" }
  };
}
function wipBlock(fixed, opts) {
  const cost = opts.cost_to_date, est = opts.estimated_total_cost;
  if (cost === void 0 || cost === null || est === void 0 || est === null) return null;
  const costC = Math.round(cost * 100), estC = Math.round(est * 100);
  if (estC <= 0) return { error: "estimated_total_cost must be greater than zero." };
  const contract = fixed.contract_sum_to_date;
  const earned = Number((BigInt(contract) * BigInt(costC) * 2n + BigInt(estC)) / (2n * BigInt(estC)));
  const billed = fixed.total_completed_and_stored;
  const ou = billed - earned;
  return {
    method: "cost-to-cost: percent complete = cost to date / estimated total cost; earned = contract sum to date x percent complete; billed = corrected G702 line 4",
    contract_sum_to_date: dollars(contract),
    cost_to_date: dollars(costC),
    estimated_total_cost: dollars(estC),
    percent_complete: Number((costC / estC * 100).toFixed(2)),
    earned_revenue: dollars(earned),
    billed_to_date: dollars(billed),
    over_under: dollars(ou),
    position: ou > 0 ? "over_billed" : ou < 0 ? "under_billed" : "even",
    statement: ou > 0 ? `Billings in excess of costs and estimated earnings: ${fmt(ou)}.` : ou < 0 ? `Costs and estimated earnings in excess of billings: ${fmt(-ou)}.` : "Billed equals earned.",
    projected_gross_profit: dollars(contract - estC)
  };
}

// entries/payapp.ts
var a = process.argv.slice(2);
var opt = (k) => {
  const i2 = a.indexOf(k);
  if (i2 < 0) return void 0;
  const v = a[i2 + 1];
  a.splice(i2, 2);
  return v;
};
var out = opt("--out");
var prior = opt("--prior");
var ctd = opt("--cost-to-date");
var etc = opt("--estimated-total-cost");
if (!a[0] || a[0] === "-h" || a[0] === "--help") {
  console.error("usage: pay-app-check.mjs PAY_APP [--prior PRIOR] [--cost-to-date N] [--estimated-total-cost N] [--out OUT.json]");
  process.exit(2);
}
var num = (v) => {
  if (v === void 0) return null;
  const n = Number(v);
  if (!Number.isFinite(n)) {
    console.error("error: not a number: " + v);
    process.exit(2);
  }
  return n;
};
try {
  const app = readPayApp(parseDocument(new Uint8Array(readFileSync(a[0])), "pay_app"));
  const pri = prior ? readPayApp(parseDocument(new Uint8Array(readFileSync(prior)), "prior_pay_app")) : null;
  const r = runPayAppCheck(app, pri, { cost_to_date: num(ctd), estimated_total_cost: num(etc) });
  const s = JSON.stringify({ engine: "payapp-1.0.0", ...r }, null, 2);
  if (out) {
    writeFileSync(out, s);
    console.error("wrote " + out);
  } else console.log(s);
} catch (e) {
  console.error("error: " + (e instanceof Error ? e.message : String(e)));
  process.exit(1);
}
