// ground-findings, by Hesiod (hesiodholdings.com). Built from Hesiod source; see LICENSE. Generated file, do not edit.

// entries/ground.ts
import { readFileSync, writeFileSync } from "node:fs";

// ../../../hesiod-checks-api/src/submittal/ground.ts
function normalize(s) {
  return s.normalize("NFKC").replace(/[‘’‚‛′]/g, "'").replace(/[“”„‟″]/g, '"').replace(/[‐‑‒–—―−]/g, "-").replace(/­/g, "").replace(/\s+/g, " ").trim();
}
function locate(doc, quote, citedPage) {
  const q = normalize(quote);
  if (q.length < 3) return { found: false, page: null, acrossPages: false };
  const pages2 = doc.pages.map(normalize);
  if (citedPage && citedPage >= 1 && citedPage <= pages2.length && pages2[citedPage - 1].includes(q)) {
    return { found: true, page: citedPage, acrossPages: false };
  }
  const i2 = pages2.findIndex((p) => p.includes(q));
  if (i2 >= 0) return { found: true, page: i2 + 1, acrossPages: false };
  for (let k = 0; k + 1 < pages2.length; k++) {
    if ((pages2[k] + " " + pages2[k + 1]).includes(q)) return { found: true, page: k + 1, acrossPages: true };
  }
  return { found: false, page: null, acrossPages: false };
}
function articleFound(doc, article) {
  const m = /^\s*(?:Article\s+|Paragraph\s+|§\s*)?(\d{1,2}\.\d{1,2})(?=$|[^\d])/i.exec(article);
  if (!m) return false;
  const num = m[1].replace(".", "\\.");
  const re = new RegExp(`(^|[^\\d.])${num}(?![\\d])`);
  return doc.pages.some((p) => re.test(p));
}
function ground(spec, submittal, raw) {
  const findings = [];
  const report = { proposed: raw.length, kept: 0, dropped: 0, reasons: {}, droppedFindings: [] };
  const seen = /* @__PURE__ */ new Set();
  const drop = (f, reason) => {
    report.dropped += 1;
    report.reasons[reason] = (report.reasons[reason] ?? 0) + 1;
    report.droppedFindings.push({ article: f.article, status: f.status, reason });
  };
  for (const f of raw) {
    const s = locate(spec, f.spec_quote, f.spec_page);
    if (!s.found) {
      drop(f, "spec_quote_not_found");
      continue;
    }
    if (!articleFound(spec, f.article)) {
      drop(f, "article_not_in_spec");
      continue;
    }
    const key = normalize(f.spec_quote) + "\0" + normalize(f.submittal_quote ?? "") + "\0" + f.status;
    if (seen.has(key)) {
      drop(f, "duplicate");
      continue;
    }
    let sub = null;
    if (f.status === "missing") {
      sub = null;
    } else {
      if (!f.submittal_quote || !f.submittal_quote.trim()) {
        drop(f, "no_submittal_quote");
        continue;
      }
      const t = locate(submittal, f.submittal_quote, f.submittal_page);
      if (!t.found) {
        drop(f, "submittal_quote_not_found");
        continue;
      }
      sub = { quote: f.submittal_quote, page: t.page };
    }
    seen.add(key);
    findings.push({
      article: f.article.trim(),
      requirement: f.requirement,
      status: f.status,
      spec: { quote: f.spec_quote, page: s.page },
      submittal: sub,
      explanation: f.explanation,
      grounding: { spec_quote: "verified", submittal_quote: sub ? "verified" : "not_applicable" }
    });
  }
  report.kept = findings.length;
  return { findings, report };
}

// entries/ground.ts
var a = process.argv.slice(2);
var i = a.indexOf("--out");
var out = i >= 0 ? a.splice(i, 2)[1] : void 0;
if (a.length < 3) {
  console.error("usage: ground-findings.mjs SPEC.txt SUBMITTAL.txt FINDINGS.json [--out OUT.json]");
  process.exit(2);
}
var pages = (p) => ({ pages: readFileSync(p, "utf8").split("\f").filter((t, k, all) => t.trim() !== "" || all.length === 1) });
try {
  const raw = JSON.parse(readFileSync(a[2], "utf8"));
  const list = Array.isArray(raw) ? raw : raw.findings;
  if (!Array.isArray(list)) throw new Error("FINDINGS.json must be an array or an object with a findings array");
  const r = ground(pages(a[0]), pages(a[1]), list);
  const s = JSON.stringify({ engine: "submittal-grounding-1.0.0", ...r }, null, 2);
  if (out) {
    writeFileSync(out, s);
    console.error("wrote " + out);
  } else console.log(s);
} catch (e) {
  console.error("error: " + (e instanceof Error ? e.message : String(e)));
  process.exit(1);
}
