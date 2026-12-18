// bid-tab-check, by Hesiod (hesiodholdings.com). Built from Hesiod source; see LICENSE. Generated file, do not edit.

// entries/bidtab.ts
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
function toCents(dollars2) {
  guard(dollars2, "figure");
  const t = toTenThousandths(dollars2) ?? BigInt(Math.round(dollars2 * 1e4));
  return Number(divideRounded(t, 100n));
}
var dollars = (c) => Number((c / 100).toFixed(2));
function extend(quantity, unitPrice) {
  guard(quantity, "quantity");
  guard(unitPrice, "unit price");
  const q = toTenThousandths(quantity) ?? BigInt(Math.round(quantity * 1e4));
  const p = toTenThousandths(unitPrice) ?? BigInt(Math.round(unitPrice * 1e4));
  const c = divideRounded(q * p, 1000000n);
  if (c > BigInt(MAX_FIGURE * 100) || c < -BigInt(MAX_FIGURE * 100)) throw new TableInputError(`${quantity} x ${unitPrice} is outside the range this check reads.`);
  return Number(c);
}
var median = (xs) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a2, b) => a2 - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
var ratio = (a2, b) => b === 0 ? null : Number((a2 / b).toFixed(4));

// ../../../hesiod-checks-api/src/bidtab/parse.ts
var EE_RE = /\b(engineer|owner)[\u2019']?s?\s+(cost\s+)?estimate\b|^e\.?\s?e\.?$|^estimate$|^engineer[\u2019']?s?\s+est\.?$/i;
var TOTAL_RE = /^(grand\s+)?totals?(\s+(base\s+)?(bid|amount|price))?\s*[:.]?$|^grand\s+totals?\b|^total\s+(base\s+)?bid\b/i;
var SUBTOTAL_RE = /\bsub-?\s?totals?\b|\btotals?\s*[:.]?$/i;
var num = (v) => parseNumber(v);
var cents = (v) => {
  const n = parseNumber(v);
  return n === null ? null : toCents(n);
};
function fromObject(d) {
  const notes = [];
  if (!Array.isArray(d.items) || !d.items.length) throw new TableInputError("The bid tab has no items: send an 'items' array (item, description, unit, quantity).");
  if (!Array.isArray(d.bidders) || !d.bidders.length) throw new TableInputError("The bid tab has no bidders: send a 'bidders' array (name, total, prices).");
  const items = d.items.map((it, i2) => ({
    item: String(it?.item ?? i2 + 1),
    description: String(it?.description ?? ""),
    unit: String(it?.unit ?? ""),
    quantity: num(it?.quantity ?? it?.qty),
    early: it?.early === true,
    order: i2
  }));
  const dup = items.find((it, i2) => items.findIndex((x2) => x2.item === it.item) !== i2);
  if (dup) throw new TableInputError(`Item "${dup.item}" appears more than once. Item ids must be unique; prefix the schedule (e.g. "A-1", "B-1").`);
  const readPrices = (p) => {
    const m = /* @__PURE__ */ new Map();
    const put = (item, e) => m.set(item, { unit_price: num(e?.unit_price ?? e?.price), extension: cents(e?.extension ?? e?.amount), quantity: num(e?.quantity ?? e?.qty) });
    if (Array.isArray(p)) for (const e of p) put(String(e?.item ?? ""), e);
    else if (p && typeof p === "object") for (const [k, e] of Object.entries(p)) put(k, typeof e === "number" || typeof e === "string" ? { unit_price: e } : e);
    return m;
  };
  const bidders = [];
  let estimate = null;
  for (const b of d.bidders) {
    const name = String(b?.name ?? `Bidder ${bidders.length + 1}`);
    const row = { name, entries: readPrices(b?.prices), total: cents(b?.total), is_estimate: b?.engineers_estimate === true };
    if (row.is_estimate) estimate = row;
    else bidders.push(row);
  }
  const ee = d.engineers_estimate;
  if (ee && typeof ee === "object") estimate = { name: String(ee.name ?? "Engineer's estimate"), entries: readPrices(ee.prices), total: cents(ee.total), is_estimate: true };
  if (!estimate && items.some((_, i2) => d.items[i2]?.engineers_estimate !== void 0)) {
    const m = /* @__PURE__ */ new Map();
    d.items.forEach((it, i2) => {
      const e = it?.engineers_estimate;
      if (e === void 0 || e === null) return;
      m.set(items[i2].item, typeof e === "object" ? { unit_price: num(e.unit_price), extension: cents(e.extension ?? e.amount), quantity: null } : { unit_price: num(e), extension: null, quantity: null });
    });
    estimate = { name: "Engineer's estimate", entries: m, total: cents(d.engineers_estimate_total), is_estimate: true };
  }
  return { project: d.project ? String(d.project) : null, items, bidders, estimate, options: d.options && typeof d.options === "object" ? d.options : {}, notes };
}
var isUnitPriceHeader = (h) => /unit\s*(price|cost|bid)|^u\.?p\.?$|price\s*per|\$\s*\/\s*unit/.test(h);
var isAmountHeader = (h) => /amount|extension|extended|\bext\b|ext\.|total|price$/.test(h) && !isUnitPriceHeader(h);
var strip = (h) => h.replace(/unit\s*(price|cost|bid)|amount|extension|extended|total|\bext\b\.?|[-:()]/gi, " ").replace(/\s+/g, " ").trim();
function fromSheets(sheets) {
  const notes = [];
  for (const sh of sheets) {
    for (let r = 0; r < Math.min(sh.rows.length, 60); r++) {
      const hdr = sh.rows[r].map(norm);
      const qty = hdr.findIndex((h) => /^(est\.?\s*)?(qty|quantity|quan\.?)\b|quantity/.test(h));
      if (qty < 0) continue;
      const bidderCol = hdr.findIndex((h) => /^(bidder|contractor|firm|company)( name)?$/.test(h));
      if (bidderCol >= 0) return longLayout(sh, r, hdr, notes);
      if (hdr.some(isUnitPriceHeader)) return wideLayout(sh, r, hdr, notes);
    }
  }
  throw new TableInputError("No bid tab found: need a header row with a quantity column and either unit price columns per bidder (wide) or a bidder column (long).");
}
function baseCols(hdr) {
  return {
    item: hdr.findIndex((h) => /^(item|bid item|item no\.?|no\.?|#|item #)$/.test(h) || /^item\b/.test(h)),
    desc: hdr.findIndex((h) => /description|item name|work item/.test(h)),
    unit: hdr.findIndex((h) => /^(unit|units|uom|u\/m)$/.test(h)),
    qty: hdr.findIndex((h) => /^(est\.?\s*)?(qty|quantity|quan\.?)\b|quantity/.test(h)),
    early: hdr.findIndex((h) => /^(early|phase)$/.test(h))
  };
}
function wideLayout(sh, r, hdr, notes) {
  const rows = sh.rows;
  const above = r > 0 ? rows[r - 1] : [];
  const c = baseCols(hdr);
  const groups = [];
  const upCols = hdr.map((h, i2) => isUnitPriceHeader(h) ? i2 : -1).filter((i2) => i2 >= 0);
  upCols.forEach((up, gi) => {
    const next = upCols[gi + 1] ?? hdr.length;
    let amt = -1;
    for (let i2 = up + 1; i2 < next; i2++) if (isAmountHeader(hdr[i2])) {
      amt = i2;
      break;
    }
    let name = strip(rows[r][up] ?? "");
    if (!name) name = (above[up] ?? "").trim() || (amt >= 0 ? strip(rows[r][amt] ?? "") : "") || (up > 0 ? (above[up - 1] ?? "").trim() : "");
    if (!name) name = `Bidder ${gi + 1}`;
    groups.push({ name, up, amt });
  });
  const items = [];
  const bidders = groups.map((g) => ({ name: g.name, entries: /* @__PURE__ */ new Map(), total: null, is_estimate: EE_RE.test(g.name) }));
  for (let i2 = r + 1; i2 < rows.length; i2++) {
    const row = rows[i2];
    const item = c.item >= 0 ? (row[c.item] ?? "").trim() : "";
    const desc = c.desc >= 0 ? (row[c.desc] ?? "").trim() : "";
    if (TOTAL_RE.test(item) || !/\d/.test(item) && TOTAL_RE.test(desc)) {
      groups.forEach((g, gi) => {
        const t = g.amt >= 0 ? cents(row[g.amt]) : null;
        if (t !== null) bidders[gi].total = t;
      });
      continue;
    }
    const qty = c.qty >= 0 ? num(row[c.qty]) : null;
    const anyPrice = groups.some((g) => num(row[g.up]) !== null || g.amt >= 0 && num(row[g.amt]) !== null);
    if (!item && !desc) continue;
    if (qty === null && !anyPrice) continue;
    if (qty === null && SUBTOTAL_RE.test(`${item} ${desc}`.trim())) {
      notes.push(`Row ${i2 + 1} ("${`${item} ${desc}`.trim()}") read as a subtotal and skipped.`);
      continue;
    }
    let id = item || String(items.length + 1);
    if (items.some((x2) => x2.item === id)) {
      let n = 2;
      while (items.some((x2) => x2.item === `${id} (${n})`)) n++;
      notes.push(`Item "${id}" appears more than once; the later row is item "${id} (${n})".`);
      id = `${id} (${n})`;
    }
    items.push({ item: id, description: desc, unit: c.unit >= 0 ? (row[c.unit] ?? "").trim() : "", quantity: qty, early: c.early >= 0 && /^(y|yes|true|early|1)$/i.test((row[c.early] ?? "").trim()), order: items.length });
    groups.forEach((g, gi) => {
      const up = num(row[g.up]);
      const ext = g.amt >= 0 ? cents(row[g.amt]) : null;
      if (up !== null || ext !== null) bidders[gi].entries.set(id, { unit_price: up, extension: ext, quantity: null });
    });
  }
  if (!items.length) throw new TableInputError("The bid tab header was found but no item rows follow it.");
  const est = bidders.filter((b) => b.is_estimate);
  if (est.length > 1) notes.push(`More than one column looks like an engineer's estimate; used "${est[0].name}".`);
  return { project: null, items, bidders: bidders.filter((b) => !b.is_estimate), estimate: est[0] ?? null, options: {}, notes };
}
function longLayout(sh, r, hdr, notes) {
  const c = baseCols(hdr);
  const bc = hdr.findIndex((h) => /^(bidder|contractor|firm|company)( name)?$/.test(h));
  const upc = hdr.findIndex(isUnitPriceHeader);
  const ac = hdr.findIndex(isAmountHeader);
  if (upc < 0) throw new TableInputError("Long-layout bid tab needs a unit price column.");
  const items = /* @__PURE__ */ new Map();
  const bidders = /* @__PURE__ */ new Map();
  for (let i2 = r + 1; i2 < sh.rows.length; i2++) {
    const row = sh.rows[i2];
    const name = (row[bc] ?? "").trim();
    if (!name) continue;
    const b = bidders.get(name) ?? { name, entries: /* @__PURE__ */ new Map(), total: null, is_estimate: EE_RE.test(name) };
    bidders.set(name, b);
    const item = c.item >= 0 ? (row[c.item] ?? "").trim() : "";
    const desc = c.desc >= 0 ? (row[c.desc] ?? "").trim() : "";
    if (TOTAL_RE.test(item) || !item && TOTAL_RE.test(desc)) {
      b.total = cents(row[ac >= 0 ? ac : upc]);
      continue;
    }
    if (!item || SUBTOTAL_RE.test(item)) continue;
    const qty = c.qty >= 0 ? num(row[c.qty]) : null;
    if (!items.has(item)) items.set(item, { item, description: desc, unit: c.unit >= 0 ? (row[c.unit] ?? "").trim() : "", quantity: b.is_estimate ? qty : null, early: c.early >= 0 && /^(y|yes|true|early|1)$/i.test((row[c.early] ?? "").trim()), order: items.size });
    const it = items.get(item);
    if (it.quantity === null && qty !== null && !b.is_estimate) it.quantity = qty;
    if (b.entries.has(item)) throw new TableInputError(`${name} has item "${item}" more than once. Item ids must be unique; prefix the schedule (e.g. "A-1", "B-1").`);
    b.entries.set(item, { unit_price: num(row[upc]), extension: ac >= 0 ? cents(row[ac]) : null, quantity: qty });
  }
  for (const it of items.values()) {
    const counts = /* @__PURE__ */ new Map();
    for (const b of bidders.values()) {
      const q = b.entries.get(it.item)?.quantity;
      if (q !== null && q !== void 0) counts.set(q, (counts.get(q) ?? 0) + 1);
    }
    const best = [...counts.entries()].sort((a2, b) => b[1] - a2[1] || a2[0] - b[0])[0];
    if (best) it.quantity = best[0];
  }
  notes.push("Long layout: each item's schedule quantity is the quantity most bidders used.");
  const all = [...bidders.values()];
  return { project: null, items: [...items.values()], bidders: all.filter((b) => !b.is_estimate), estimate: all.find((b) => b.is_estimate) ?? null, options: {}, notes };
}
function readBidTab(p) {
  return p.kind === "object" ? fromObject(p.data) : fromSheets(p.sheets);
}

// ../../../hesiod-checks-api/src/bidtab/check.ts
var DEFAULT_THRESHOLDS = {
  unit_price_governs: true,
  extension_tolerance_usd: 0.01,
  high_ratio: 1.5,
  low_ratio: 0.5,
  materiality_pct: 1,
  competitive_pct: 10,
  front_load_ratio: 1.25,
  early_items_pct: 25,
  mobilization_cap_pct: 10
};
var fmt = (c) => `${c < 0 ? "-" : ""}$${(Math.abs(c) / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
var fmtP = (p) => `$${p.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 4 })}`;
var sum = (xs) => xs.reduce((a2, b) => a2 + b, 0);
function thresholdsFrom(opts) {
  const t = { ...DEFAULT_THRESHOLDS };
  for (const k of Object.keys(t)) {
    const v = opts?.[k];
    if (v === void 0 || v === null) continue;
    if (k === "unit_price_governs") {
      if (typeof v === "boolean") t.unit_price_governs = v;
      continue;
    }
    const n = Number(v);
    if (Number.isFinite(n) && n >= 0) t[k] = n;
  }
  return t;
}
function priceBidder(b, items, t, out2, isEstimate) {
  const tolC = Math.round(t.extension_tolerance_usd * 100);
  const priced = /* @__PURE__ */ new Map();
  const who = isEstimate ? "Engineer's estimate" : b.name;
  const sev = isEstimate ? "info" : "error";
  for (const it of items) {
    const e = b.entries.get(it.item);
    const loc = `${who}, item ${it.item}${it.description ? ` (${it.description})` : ""}`;
    if (!e || e.unit_price === null && e.extension === null) {
      priced.set(it.item, { up: null, written: null, corrected: null, missing: true });
      continue;
    }
    const q = it.quantity;
    if (e.quantity !== null && q !== null && e.quantity !== q) {
      out2.push({
        code: "quantity_changed",
        severity: sev,
        bidder: who,
        item: it.item,
        location: loc,
        rule: "Bidders price the schedule quantity",
        expected: q,
        found: e.quantity,
        unit: "quantity",
        difference: Number((e.quantity - q).toFixed(4)),
        dollar_impact: e.unit_price !== null ? dollars(extend(e.quantity, e.unit_price) - extend(q, e.unit_price)) : null,
        message: `${loc}: quantity ${e.quantity} used instead of the schedule quantity ${q}${it.unit ? ` ${it.unit}` : ""}.`
      });
    }
    if (e.unit_price === null) {
      out2.push({
        code: "unit_price_missing",
        severity: isEstimate ? "info" : "warning",
        bidder: who,
        item: it.item,
        location: loc,
        rule: "Each item has a unit price",
        expected: null,
        found: null,
        unit: "unit_price",
        difference: null,
        dollar_impact: null,
        message: `${loc}: an amount of ${fmt(e.extension)} is written with no unit price; the written amount is used.`
      });
      priced.set(it.item, { up: q ? e.extension / 100 / q : null, written: e.extension, corrected: e.extension, missing: false });
      continue;
    }
    if (q === null) {
      priced.set(it.item, { up: e.unit_price, written: e.extension, corrected: e.extension, missing: false });
      continue;
    }
    const exp = extend(q, e.unit_price);
    if (e.extension !== null && Math.abs(e.extension - exp) > tolC) {
      out2.push({
        code: "extension_error",
        severity: sev,
        bidder: who,
        item: it.item,
        location: loc,
        rule: "Extension = quantity x unit price",
        expected: dollars(exp),
        found: dollars(e.extension),
        unit: "usd",
        difference: dollars(e.extension - exp),
        dollar_impact: t.unit_price_governs ? dollars(exp - e.extension) : 0,
        message: `${loc}: ${q}${it.unit ? ` ${it.unit}` : ""} x ${fmtP(e.unit_price)} = ${fmt(exp)}, but ${fmt(e.extension)} is written (${e.extension > exp ? "over" : "under"} by ${fmt(Math.abs(e.extension - exp))}).${t.unit_price_governs ? " The unit price governs, so the corrected total moves by " + fmt(exp - e.extension) + "." : " The written extension governs."}`
      });
    }
    const corrected2 = t.unit_price_governs || e.extension === null ? exp : e.extension;
    priced.set(it.item, { up: e.unit_price, written: e.extension ?? exp, corrected: corrected2, missing: false });
  }
  for (const id of b.entries.keys()) {
    if (!items.some((it) => it.item === id)) {
      out2.push({
        code: "extra_item",
        severity: "warning",
        bidder: who,
        item: id,
        location: `${who}, item ${id}`,
        rule: "Only schedule items are priced",
        expected: null,
        found: null,
        unit: "usd",
        difference: null,
        dollar_impact: null,
        message: `${who} priced item ${id}, which is not on the bid schedule; it is left out of the corrected total.`
      });
    }
  }
  const asRead = sum([...priced.values()].map((p) => p.written ?? 0));
  const corrected = sum([...priced.values()].map((p) => p.corrected ?? 0));
  if (b.total !== null && b.total !== asRead && Math.abs(b.total - unroundedSum(b, items, tolC)) > tolC) {
    out2.push({
      code: "total_addition_error",
      severity: sev,
      bidder: who,
      item: null,
      location: `${who}, total`,
      rule: "Total = sum of the extensions as written",
      expected: dollars(asRead),
      found: dollars(b.total),
      unit: "usd",
      difference: dollars(b.total - asRead),
      dollar_impact: dollars(asRead - b.total),
      message: `${who}: the stated total ${fmt(b.total)} is not the sum of its written extensions, ${fmt(asRead)} (${b.total > asRead ? "over" : "under"} by ${fmt(Math.abs(b.total - asRead))}).`
    });
  }
  return { priced, asRead, corrected };
}
function unroundedSum(b, items, tolC) {
  let big = 0n;
  for (const it of items) {
    const e = b.entries.get(it.item);
    if (!e || e.unit_price === null && e.extension === null) continue;
    const q = it.quantity === null ? null : toTenThousandths(it.quantity), p = e.unit_price === null ? null : toTenThousandths(e.unit_price);
    const exact = q !== null && p !== null ? extend(it.quantity, e.unit_price) : null;
    if (q !== null && p !== null && (e.extension === null || Math.abs(e.extension - exact) <= tolC)) big += q * p;
    else big += BigInt(e.extension ?? exact ?? 0) * 1000000n;
  }
  return Number(divideRounded(big, 1000000n));
}
function rankOf(rows) {
  const sorted = [...rows].sort((a2, b) => a2.v - b.v || a2.name.localeCompare(b.name));
  const rank = /* @__PURE__ */ new Map();
  sorted.forEach((r, i2) => rank.set(r.name, i2 > 0 && r.v === sorted[i2 - 1].v ? rank.get(sorted[i2 - 1].name) : i2 + 1));
  return rank;
}
function runBidTabCheck(tab, optsIn) {
  const t = thresholdsFrom({ ...tab.options, ...optsIn ?? {} });
  const findings = [];
  const notChecked = [];
  const items = tab.items;
  if (!tab.bidders.length) throw new TableInputError("The bid tab has no bidders besides the engineer's estimate.");
  const names = /* @__PURE__ */ new Set();
  for (const b of tab.bidders) {
    let n = b.name, k = 2;
    while (names.has(n)) n = `${b.name} (${k++})`;
    b.name = n;
    names.add(n);
  }
  for (const it of items) {
    if (it.quantity === null) notChecked.push({ rule: "extension_error", reason: `Item ${it.item} has no schedule quantity; its extensions were taken as written.` });
  }
  const priced = new Map(tab.bidders.map((b) => [b.name, priceBidder(b, items, t, findings, false)]));
  const ee = tab.estimate ? priceBidder(tab.estimate, items, t, findings, true) : null;
  for (const b of tab.bidders) {
    for (const it of items) {
      if (!priced.get(b.name).priced.get(it.item).missing) continue;
      const others = tab.bidders.filter((o) => o !== b).map((o) => priced.get(o.name).priced.get(it.item).corrected).filter((x2) => x2 !== null);
      const m = median(others);
      findings.push({
        code: "missing_item",
        severity: "error",
        bidder: b.name,
        item: it.item,
        location: `${b.name}, item ${it.item}${it.description ? ` (${it.description})` : ""}`,
        rule: "Every schedule item is priced",
        expected: null,
        found: null,
        unit: "usd",
        difference: null,
        dollar_impact: m === null ? null : dollars(Math.round(m)),
        message: `${b.name} left item ${it.item} unpriced${m === null ? "." : `; the other bids put it at a median of ${fmt(Math.round(m))}, which its corrected total leaves out.`}`
      });
    }
  }
  const totals = tab.bidders.map((b) => {
    const p = priced.get(b.name);
    return { name: b.name, stated: b.total, asRead: p.asRead, corrected: p.corrected, missing: items.filter((it) => p.priced.get(it.item).missing).map((it) => it.item) };
  });
  const rankRead = rankOf(totals.map((x2) => ({ name: x2.name, v: x2.stated ?? x2.asRead })));
  const rankCorr = rankOf(totals.map((x2) => ({ name: x2.name, v: x2.corrected })));
  const lowCorr = Math.min(...totals.map((x2) => x2.corrected));
  const competitive = (name) => priced.get(name).corrected <= lowCorr * (1 + t.competitive_pct / 100);
  const lowRead = totals.filter((x2) => rankRead.get(x2.name) === 1).map((x2) => x2.name);
  const lowCorrected = totals.filter((x2) => rankCorr.get(x2.name) === 1).map((x2) => x2.name);
  const eeTotalCorrected = ee ? ee.corrected : null;
  const itemStats = items.map((it) => {
    const ups = tab.bidders.map((b) => ({ name: b.name, up: priced.get(b.name).priced.get(it.item).up })).filter((x2) => x2.up !== null);
    const eeUp = ee?.priced.get(it.item)?.up ?? null;
    const values = ups.map((x2) => x2.up);
    const med = median(values);
    const lo = values.length ? Math.min(...values) : null, hi = values.length ? Math.max(...values) : null;
    return {
      item: it.item,
      description: it.description,
      unit: it.unit,
      quantity: it.quantity,
      early: false,
      engineers_estimate_unit_price: eeUp,
      bids: ups.length,
      low_unit_price: lo,
      high_unit_price: hi,
      median_unit_price: med === null ? null : Number(med.toFixed(4)),
      spread_pct_of_median: med && lo !== null && hi !== null ? Number(((hi - lo) / med * 100).toFixed(2)) : null,
      median_vs_estimate: med !== null && eeUp ? ratio(med, eeUp) : null,
      by_bidder: ups.map((x2) => {
        const others = ups.filter((o) => o.name !== x2.name).map((o) => o.up);
        return { bidder: x2.name, unit_price: x2.up, ratio_to_median: med ? ratio(x2.up, med) : null, ratio_to_other_bids_median: others.length >= 2 ? ratio(x2.up, median(others)) : null, ratio_to_estimate: eeUp ? ratio(x2.up, eeUp) : null };
      })
    };
  });
  if (tab.bidders.length < 3 && !ee) notChecked.push({ rule: "unbalanced_unit_price", reason: "Needs three or more bidders (a median of at least two other bids) or an engineer's estimate." });
  for (const b of tab.bidders) {
    if (!competitive(b.name)) continue;
    const bt = priced.get(b.name).corrected;
    for (const it of items) {
      const p = priced.get(b.name).priced.get(it.item);
      if (p.up === null || it.quantity === null) continue;
      const others = tab.bidders.filter((o) => o !== b).map((o) => priced.get(o.name).priced.get(it.item).up).filter((x2) => x2 !== null);
      const refs = [];
      if (others.length >= 2) refs.push({ kind: "median of the other bids", v: median(others) });
      const eeUp = ee?.priced.get(it.item)?.up;
      if (eeUp) refs.push({ kind: "engineer's estimate", v: eeUp });
      for (const ref of refs) {
        if (ref.v <= 0) continue;
        const r = p.up / ref.v;
        const high = r >= t.high_ratio, low = r <= t.low_ratio;
        if (!high && !low) continue;
        const moved = extend(it.quantity, p.up) - extend(it.quantity, ref.v);
        if (Math.abs(moved) < bt * t.materiality_pct / 100) continue;
        findings.push({
          code: high ? "unbalanced_high" : "unbalanced_low",
          severity: "warning",
          bidder: b.name,
          item: it.item,
          location: `${b.name}, item ${it.item}${it.description ? ` (${it.description})` : ""}`,
          rule: high ? `Unit price >= ${t.high_ratio} x ${ref.kind}, moving >= ${t.materiality_pct}% of a competitive total` : `Unit price <= ${t.low_ratio} x ${ref.kind}, moving >= ${t.materiality_pct}% of a competitive total`,
          expected: Number(ref.v.toFixed(4)),
          found: p.up,
          unit: "unit_price",
          difference: Number((p.up - ref.v).toFixed(4)),
          dollar_impact: dollars(moved),
          message: `${b.name}, item ${it.item}: ${fmtP(p.up)} is ${r.toFixed(2)} x the ${ref.kind} (${fmtP(ref.v)}); at ${it.quantity}${it.unit ? ` ${it.unit}` : ""} that is ${fmt(Math.abs(moved))} ${moved > 0 ? "more" : "less"} on this item, in a total within ${t.competitive_pct}% of low. If the quantity changes, the owner's cost moves with this price.`
        });
        break;
      }
    }
  }
  const marked = items.filter((it) => it.early);
  const early = marked.length ? marked : items.slice(0, Math.max(1, Math.ceil(items.length * t.early_items_pct / 100)));
  const earlyIds = new Set(early.map((it) => it.item));
  for (const s of itemStats) s.early = earlyIds.has(s.item);
  const share = (p, total) => total > 0 ? sum(early.map((it) => p.get(it.item)?.corrected ?? 0)) / total : 0;
  const shares = new Map(tab.bidders.map((b) => [b.name, share(priced.get(b.name).priced, priced.get(b.name).corrected)]));
  const eeShare = ee && ee.corrected > 0 ? share(ee.priced, ee.corrected) : null;
  for (const b of tab.bidders) {
    if (!competitive(b.name)) continue;
    const mine = shares.get(b.name);
    const others = tab.bidders.filter((o) => o !== b).map((o) => shares.get(o.name));
    const ref = others.length >= 2 ? { kind: "median of the other bids", v: median(others) } : eeShare !== null ? { kind: "engineer's estimate", v: eeShare } : null;
    if (!ref || ref.v <= 0) continue;
    if (mine >= t.front_load_ratio * ref.v) {
      const bt = priced.get(b.name).corrected;
      findings.push({
        code: "front_loaded",
        severity: "warning",
        bidder: b.name,
        item: early.map((it) => it.item).join(","),
        location: `${b.name}, early items ${early.map((it) => it.item).join(", ")}`,
        rule: `Share of total on early items >= ${t.front_load_ratio} x ${ref.kind}, competitive total`,
        expected: Number((ref.v * 100).toFixed(2)),
        found: Number((mine * 100).toFixed(2)),
        unit: "share_pct",
        difference: Number(((mine - ref.v) * 100).toFixed(2)),
        dollar_impact: dollars(Math.round((mine - ref.v) * bt)),
        message: `${b.name} puts ${(mine * 100).toFixed(1)}% of its total on the early items against ${(ref.v * 100).toFixed(1)}% for the ${ref.kind}: about ${fmt(Math.round((mine - ref.v) * bt))} paid ahead of the work.`
      });
    }
  }
  const mob = items.filter((it) => /mobiliz|mobilis/i.test(it.description));
  for (const b of tab.bidders) {
    const p = priced.get(b.name);
    for (const it of mob) {
      const ext = p.priced.get(it.item)?.corrected;
      if (ext === null || ext === void 0 || p.corrected <= 0) continue;
      const cap = Math.round(p.corrected * t.mobilization_cap_pct / 100);
      if (ext > cap) findings.push({
        code: "mobilization_over_cap",
        severity: "warning",
        bidder: b.name,
        item: it.item,
        location: `${b.name}, item ${it.item} (${it.description})`,
        rule: `Mobilization <= ${t.mobilization_cap_pct}% of the total`,
        expected: dollars(cap),
        found: dollars(ext),
        unit: "usd",
        difference: dollars(ext - cap),
        dollar_impact: dollars(ext - cap),
        message: `${b.name}: mobilization ${fmt(ext)} is ${(ext / p.corrected * 100).toFixed(1)}% of its total, over the ${t.mobilization_cap_pct}% cap by ${fmt(ext - cap)}.`
      });
    }
  }
  const sevRank = { error: 0, warning: 1, info: 2 };
  findings.sort((a2, b) => sevRank[a2.severity] - sevRank[b.severity]);
  const order = [...totals].sort((a2, b) => rankCorr.get(a2.name) - rankCorr.get(b.name) || a2.name.localeCompare(b.name));
  return {
    project: tab.project,
    items: items.length,
    early_items: early.map((it) => it.item),
    bidders: order.map((x2) => ({
      name: x2.name,
      stated_total: x2.stated === null ? null : dollars(x2.stated),
      sum_of_written_extensions: dollars(x2.asRead),
      corrected_total: dollars(x2.corrected),
      correction: dollars(x2.corrected - (x2.stated ?? x2.asRead)),
      rank_as_read: rankRead.get(x2.name),
      rank_corrected: rankCorr.get(x2.name),
      missing_items: x2.missing,
      complete: x2.missing.length === 0,
      vs_low_pct: Number(((x2.corrected - lowCorr) / (lowCorr || 1) * 100).toFixed(2)),
      vs_estimate: eeTotalCorrected ? ratio(x2.corrected, eeTotalCorrected) : null,
      competitive: competitive(x2.name),
      early_items_share_pct: Number((shares.get(x2.name) * 100).toFixed(2))
    })),
    low_bidder: { as_read: lowRead, corrected: lowCorrected, changes: lowRead.join("|") !== lowCorrected.join("|") },
    engineers_estimate: ee ? { stated_total: tab.estimate.total === null ? null : dollars(tab.estimate.total), corrected_total: dollars(ee.corrected), early_items_share_pct: eeShare === null ? null : Number((eeShare * 100).toFixed(2)) } : null,
    summary: {
      findings: findings.length,
      errors: findings.filter((f) => f.severity === "error").length,
      warnings: findings.filter((f) => f.severity === "warning").length,
      arithmetic_errors: findings.filter((f) => ["extension_error", "total_addition_error"].includes(f.code) && f.bidder !== "Engineer's estimate").length,
      unbalanced_flags: findings.filter((f) => f.code.startsWith("unbalanced") || f.code === "front_loaded").length
    },
    findings,
    item_stats: itemStats,
    thresholds: t,
    not_checked: notChecked,
    reading_notes: tab.notes
  };
}

// entries/bidtab.ts
var a = process.argv.slice(2);
var opt = (k) => {
  const i2 = a.indexOf(k);
  if (i2 < 0) return void 0;
  const v = a[i2 + 1];
  a.splice(i2, 2);
  return v;
};
var out = opt("--out");
var options = opt("--options");
if (!a[0] || a[0] === "-h" || a[0] === "--help") {
  console.error("usage: bid-tab-check.mjs BID_TAB [--options OPTIONS.json] [--out OUT.json]");
  process.exit(2);
}
try {
  const tab = readBidTab(parseDocument(new Uint8Array(readFileSync(a[0])), "bid_tab"));
  const r = runBidTabCheck(tab, options ? JSON.parse(readFileSync(options, "utf8")) : void 0);
  const s = JSON.stringify({ engine: "bidtab-1.0.0", ...r }, null, 2);
  if (out) {
    writeFileSync(out, s);
    console.error("wrote " + out);
  } else console.log(s);
} catch (e) {
  console.error("error: " + (e instanceof Error ? e.message : String(e)));
  process.exit(1);
}
