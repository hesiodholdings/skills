// schedule-check, by Hesiod (hesiodholdings.com). Built from Hesiod source; see LICENSE. Generated file, do not edit.

// entries/schedule.ts
import { readFileSync, writeFileSync } from "node:fs";

// ../../../hesiod-checks-api/src/schedule/formats/xer/parse.ts
function decodeXer(bytes) {
  if (bytes[0] === 239 && bytes[1] === 187 && bytes[2] === 191) return new TextDecoder("utf-8").decode(bytes.subarray(3));
  return new TextDecoder("windows-1252").decode(bytes);
}
function parseXer(text) {
  const issues = [];
  const issue2 = (code, line, message) => issues.push({ code, where: `line ${line}`, message });
  const body = text.charCodeAt(0) === 65279 ? text.slice(1) : text;
  const lineEnd = body.includes("\r\n") ? "\r\n" : "\n";
  const lines = body.split(/\r?\n/);
  const finalLineEnd = lines.length > 1 && lines[lines.length - 1] === "";
  if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
  const file = { header: [], tables: [], ended: false, lineEnd, finalLineEnd };
  let table;
  lines.forEach((line, i) => {
    const n = i + 1;
    const cells = line.split("	");
    const mark = cells[0];
    if (file.ended) {
      if (line !== "") issue2("afterEnd", n, "text after the end mark is ignored");
      return;
    }
    if (n === 1) {
      if (mark === "ERMHDR") {
        file.header = cells.slice(1);
        return;
      }
      issue2("noHeader", n, "the first line does not start with ERMHDR");
    }
    switch (mark) {
      case "%T":
        table = { name: cells[1] ?? "", fields: [], rows: [] };
        if (!table.name) issue2("noTableName", n, "a table starts with no name");
        file.tables.push(table);
        return;
      case "%F":
        if (!table) {
          issue2("fieldsOutsideTable", n, "field names appear before any table");
          return;
        }
        if (table.fields.length) issue2("fieldsTwice", n, `table ${table.name} lists its fields twice; the later list is used`);
        table.fields = cells.slice(1);
        return;
      case "%R":
        if (!table) {
          issue2("rowOutsideTable", n, "a row appears before any table");
          return;
        }
        if (cells.length - 1 > table.fields.length)
          issue2("rowTooLong", n, `a row of ${table.name} has ${cells.length - 1} values for ${table.fields.length} fields`);
        table.rows.push(cells.slice(1));
        return;
      case "%E":
        file.ended = true;
        return;
      default:
        if (line !== "") issue2("unknownLine", n, `a line starts with ${JSON.stringify(mark)}, which is not a record mark`);
    }
  });
  if (!file.ended) issues.push({ code: "noEnd", where: `line ${lines.length}`, message: "the file has no end mark %E" });
  return { file, issues };
}
function tableRecords(t) {
  return t.rows.map((row) => {
    const rec = {};
    t.fields.forEach((f, i) => {
      rec[f] = row[i] ?? "";
    });
    return rec;
  });
}

// ../../../hesiod-checks-api/src/schedule/formats/xer/calendar.ts
function parseCalendarBlob(text) {
  const s = text.replace(/\x7f/g, "");
  let i = 0;
  const ws = () => {
    while (i < s.length && /\s/.test(s[i])) i++;
  };
  const node = () => {
    ws();
    if (s[i] !== "(") return void 0;
    i++;
    const sep = s.indexOf("||", i);
    const open = s.indexOf("(", i);
    if (sep < 0 || open < 0 || sep > open) return void 0;
    const name = s.slice(sep + 2, open).trim();
    i = open + 1;
    const close = s.indexOf(")", i);
    if (close < 0) return void 0;
    const parts = s.slice(i, close).split("|");
    const attrs = {};
    for (let k = 0; k + 1 < parts.length; k += 2) attrs[parts[k].trim()] = parts[k + 1].trim();
    i = close + 1;
    ws();
    if (s[i] !== "(") return void 0;
    i++;
    const children = [];
    for (; ; ) {
      ws();
      if (s[i] === ")") {
        i++;
        break;
      }
      const c = node();
      if (!c) return void 0;
      children.push(c);
    }
    ws();
    if (s[i] !== ")") return void 0;
    i++;
    return { name, attrs, children };
  };
  const root = node();
  ws();
  return root && i === s.length ? root : void 0;
}
var FILE_DAYS = { "1": "sun", "2": "mon", "3": "tue", "4": "wed", "5": "thu", "6": "fri", "7": "sat" };
var MODEL_ORDER = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
var EPOCH_UTC = Date.UTC(1899, 11, 30);
var DAY_MS = 864e5;
function serialToDate(n) {
  return new Date(EPOCH_UTC + n * DAY_MS).toISOString().slice(0, 10);
}
var minutes = (t) => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(t ?? "");
  return m ? Number(m[1]) * 60 + Number(m[2]) : void 0;
};
function shiftHours(day) {
  let total = 0;
  for (const sh of day.children) {
    const s = minutes(sh.attrs.s), f0 = minutes(sh.attrs.f);
    if (s === void 0 || f0 === void 0) continue;
    const f = f0 === 0 && s > 0 ? 24 * 60 : f0;
    if (f > s) total += f - s;
  }
  return total / 60;
}
function calendarWeek(root) {
  const days = root.children.find((c) => c.name === "DaysOfWeek");
  const exc = root.children.find((c) => c.name === "Exceptions");
  const out2 = { exceptions: [], shiftHours: [] };
  if (days) {
    const working = /* @__PURE__ */ new Map();
    for (const d of days.children) {
      const w = FILE_DAYS[d.name];
      if (w && d.children.length > 0) working.set(w, shiftHours(d));
    }
    out2.workweek = MODEL_ORDER.filter((w) => working.has(w));
    out2.shiftHours = out2.workweek.map((w) => working.get(w));
  }
  const seen = /* @__PURE__ */ new Set();
  for (const e of exc?.children ?? []) {
    const n = Number(e.attrs.d);
    if (!Number.isInteger(n)) continue;
    const date = serialToDate(n);
    if (seen.has(date)) continue;
    seen.add(date);
    out2.exceptions.push({ date, working: e.children.length > 0 });
  }
  out2.exceptions.sort((a2, b) => a2.date < b.date ? -1 : a2.date > b.date ? 1 : 0);
  return out2;
}

// ../../../hesiod-checks-api/src/schedule/engine/model.ts
var WEEKDAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
var ACTIVITY_TYPES = [
  "task",
  "resourceDependent",
  "startMilestone",
  "finishMilestone",
  "levelOfEffort",
  "wbsSummary"
];
var DURATION_TYPES = [
  "fixedDurationAndUnitsPerTime",
  "fixedDurationAndUnits",
  "fixedUnits",
  "fixedUnitsPerTime"
];
var PERCENT_COMPLETE_TYPES = ["duration", "units", "physical"];
var RELATIONSHIP_TYPES = ["FS", "SS", "FF", "SF"];
var CONSTRAINT_TYPES = [
  "startOnOrAfter",
  "startOnOrBefore",
  "finishOnOrAfter",
  "finishOnOrBefore",
  "startOn",
  "finishOn",
  "mandatoryStart",
  "mandatoryFinish",
  "asLateAsPossible"
];
var RESOURCE_TYPES = ["labor", "nonlabor", "material"];
var ACCRUAL_TYPES = ["start", "end", "uniform"];
var RATE_TYPES = [1, 2, 3, 4, 5];
var CALENDAR_SCOPES = ["global", "project", "resource"];
var LAG_CALENDARS = ["successor", "predecessor", "twentyFourHour", "projectDefault"];
var PROGRESS_MODES = ["retainedLogic", "progressOverride", "actualDates"];
var CODE_SCOPES = ["global", "eps", "project"];
var EXTRA_PRICES = ["centsPerUnit2", "centsPerUnit3", "centsPerUnit4", "centsPerUnit5"];
var CURVE_POINTS = 21;
var BASELINE_ROLES = ["project", "primary", "secondary", "tertiary"];
var DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
function isDateString(s) {
  if (typeof s !== "string") return false;
  const m = DATE_RE.exec(s);
  if (!m) return false;
  const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1) return false;
  const leap = y % 4 === 0 && y % 100 !== 0 || y % 400 === 0;
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mo - 1];
  return d <= days;
}
var isCents = (n) => typeof n === "number" && Number.isSafeInteger(n);
var isMilestone = (t) => t === "startMilestone" || t === "finishMilestone";
var isDerived = (t) => t === "levelOfEffort" || t === "wbsSummary";
function remainingDurationOf(a2) {
  if (a2.remainingDuration !== void 0) return a2.remainingDuration;
  return a2.actualFinish !== void 0 ? 0 : a2.originalDuration;
}
function suspendProblem(a2) {
  const { suspendDate: sd, resumeDate: rd } = a2;
  if (sd === void 0 && rd === void 0) return void 0;
  if (sd === void 0) return { code: "resumeWithoutSuspend", field: "resumeDate", message: "has a resume date and no suspend date" };
  if (a2.type !== "task" && a2.type !== "resourceDependent")
    return { code: "suspendNotAllowed", field: "suspendDate", message: `is a ${a2.type}; only task and resource dependent activities are suspended` };
  if (a2.actualStart === void 0) return { code: "suspendWithoutStart", field: "suspendDate", message: "is suspended and has no actual start" };
  if (sd <= a2.actualStart) return { code: "suspendNotAfterStart", field: "suspendDate", message: "is suspended on or before its actual start" };
  if (rd === void 0) {
    if (a2.actualFinish !== void 0) return { code: "completeWhileSuspended", field: "resumeDate", message: "is complete and suspended with no resume date" };
    return void 0;
  }
  if (rd <= sd) return { code: "resumeNotAfterSuspend", field: "resumeDate", message: "resumes on or before its suspend date" };
  if (a2.actualFinish !== void 0 && rd > a2.actualFinish)
    return { code: "resumeAfterFinish", field: "resumeDate", message: "resumes after its actual finish" };
  return void 0;
}
var cmp = (a2, b) => a2 < b ? -1 : a2 > b ? 1 : 0;
function validateSchedule(s) {
  const errs = [];
  const err = (code, path, message) => errs.push({ code, path, message });
  const ids = (coll, list) => {
    const seen = /* @__PURE__ */ new Set();
    for (const x of list) {
      if (typeof x.id !== "string" || x.id === "") err("emptyId", `${coll}[]`, `${coll}: a record has no id`);
      else if (seen.has(x.id)) err("duplicateId", `${coll}[${x.id}]`, `${coll}: id ${x.id} is used more than once`);
      seen.add(x.id);
    }
    return seen;
  };
  const date = (path, v, required) => {
    if (v === void 0 && !required) return;
    if (!isDateString(v)) err("badDate", path, `${path} is not a calendar date YYYY-MM-DD`);
  };
  const ref = (path, v, set, what, required = true) => {
    if (v === void 0 && !required) return;
    if (v === void 0 || !set.has(v)) err("unknownRef", path, `${path} names ${what} ${v ?? "(none)"} that does not exist`);
  };
  const oneOf = (path, v, allowed) => {
    if (!allowed.includes(v)) err("badValue", path, `${path} is ${String(v)}; allowed: ${allowed.join(", ")}`);
  };
  const workdays = (path, v, allowNegative) => {
    if (typeof v !== "number" || !Number.isInteger(v)) err("notWholeDays", path, `${path} must be a whole number of workdays`);
    else if (!allowNegative && v < 0) err("negative", path, `${path} must not be negative`);
  };
  const qty = (path, v) => {
    if (typeof v !== "number" || !Number.isFinite(v) || v < 0) err("badQuantity", path, `${path} must be a finite number, zero or more`);
  };
  const cents = (path, v) => {
    if (!isCents(v)) err("notCents", path, `${path} must be a whole number of cents`);
  };
  const tree = (coll, list, set) => {
    const parent = new Map(list.map((x) => [x.id, x.parentId]));
    for (const x of list) {
      if (x.parentId === void 0) continue;
      if (!set.has(x.parentId)) {
        ref(`${coll}[${x.id}].parentId`, x.parentId, set, "a parent");
        continue;
      }
      let at = x.parentId;
      for (let steps = 0; at !== void 0 && steps <= list.length; steps++) {
        if (at === x.id) {
          err("cycle", `${coll}[${x.id}].parentId`, `${coll}: ${x.id} is its own ancestor`);
          break;
        }
        at = parent.get(at);
      }
    }
  };
  const calIds = ids("calendars", s.calendars);
  for (const c of s.calendars) {
    const p = `calendars[${c.id}]`;
    oneOf(`${p}.scope`, c.scope, CALENDAR_SCOPES);
    if (c.workweek.length === 0 && !c.exceptions.some((e) => e.working))
      err("noWorkdays", `${p}.workweek`, `${p} has no workdays`);
    for (const d of c.workweek) oneOf(`${p}.workweek`, d, WEEKDAYS);
    if (new Set(c.workweek).size !== c.workweek.length) err("duplicateWeekday", `${p}.workweek`, `${p}.workweek repeats a day`);
    if (!(typeof c.hoursPerDay === "number" && c.hoursPerDay > 0 && c.hoursPerDay <= 24))
      err("badHoursPerDay", `${p}.hoursPerDay`, `${p}.hoursPerDay must be more than 0 and at most 24`);
    const seen = /* @__PURE__ */ new Set();
    for (const e of c.exceptions) {
      date(`${p}.exceptions[${e.date}]`, e.date, true);
      if (seen.has(e.date)) err("duplicateException", `${p}.exceptions[${e.date}]`, `${p} has two exceptions on ${e.date}`);
      seen.add(e.date);
    }
  }
  const calParents = s.calendars.map((c) => ({ id: c.id, parentId: c.baseCalendarId }));
  tree("calendars", calParents, calIds);
  for (const c of s.calendars) {
    const base = s.calendars.find((b) => b.id === c.baseCalendarId);
    if (base && base.scope === "resource")
      err("badBaseCalendar", `calendars[${c.id}].baseCalendarId`, `calendars[${c.id}] cannot inherit from a resource calendar`);
  }
  const calScope = new Map(s.calendars.map((c) => [c.id, c.scope]));
  const pr = s.project;
  if (!pr.id) err("emptyId", "project.id", "project has no id");
  date("project.start", pr.start, true);
  date("project.dataDate", pr.dataDate, false);
  date("project.mustFinishBy", pr.mustFinishBy, false);
  if (isDateString(pr.start) && isDateString(pr.dataDate) && pr.dataDate < pr.start)
    err("dataDateBeforeStart", "project.dataDate", "project.dataDate is before project.start");
  if (isDateString(pr.start) && isDateString(pr.mustFinishBy) && pr.mustFinishBy < pr.start)
    err("finishBeforeStart", "project.mustFinishBy", "project.mustFinishBy is before project.start");
  ref("project.defaultCalendarId", pr.defaultCalendarId, calIds, "a calendar");
  oneOf("project.lagCalendar", pr.lagCalendar, LAG_CALENDARS);
  oneOf("project.progressMode", pr.progressMode, PROGRESS_MODES);
  const wbsIds = ids("wbs", s.wbs);
  tree("wbs", s.wbs, wbsIds);
  for (const w of s.wbs) if (!Number.isInteger(w.seq)) err("badValue", `wbs[${w.id}].seq`, `wbs[${w.id}].seq must be a whole number`);
  const actIds = ids("activities", s.activities);
  const actById = new Map(s.activities.map((a2) => [a2.id, a2]));
  for (const a2 of s.activities) {
    const p = `activities[${a2.id}]`;
    if (!a2.name) err("emptyName", `${p}.name`, `${p} has no name`);
    ref(`${p}.wbsId`, a2.wbsId, wbsIds, "a WBS element");
    ref(`${p}.calendarId`, a2.calendarId, calIds, "a calendar");
    if (calScope.get(a2.calendarId) === "resource")
      err("resourceCalendarOnActivity", `${p}.calendarId`, `${p} uses a resource calendar`);
    oneOf(`${p}.type`, a2.type, ACTIVITY_TYPES);
    oneOf(`${p}.durationType`, a2.durationType, DURATION_TYPES);
    oneOf(`${p}.percentCompleteType`, a2.percentCompleteType, PERCENT_COMPLETE_TYPES);
    workdays(`${p}.originalDuration`, a2.originalDuration, false);
    if (a2.remainingDuration !== void 0) workdays(`${p}.remainingDuration`, a2.remainingDuration, false);
    if (isMilestone(a2.type) && (a2.originalDuration !== 0 || (a2.remainingDuration ?? 0) !== 0))
      err("milestoneDuration", `${p}.originalDuration`, `${p} is a milestone and must have zero duration`);
    if (!(typeof a2.percentComplete === "number" && a2.percentComplete >= 0 && a2.percentComplete <= 100))
      err("badPercent", `${p}.percentComplete`, `${p}.percentComplete must be from 0 to 100`);
    date(`${p}.actualStart`, a2.actualStart, false);
    date(`${p}.actualFinish`, a2.actualFinish, false);
    if (a2.actualFinish !== void 0 && a2.actualStart === void 0)
      err("finishWithoutStart", `${p}.actualFinish`, `${p} has an actual finish and no actual start`);
    if (isDateString(a2.actualStart) && isDateString(a2.actualFinish) && a2.actualFinish < a2.actualStart)
      err("finishBeforeStart", `${p}.actualFinish`, `${p} actual finish is before its actual start`);
    if (a2.actualFinish !== void 0 && (a2.remainingDuration ?? 0) !== 0)
      err("completeWithRemaining", `${p}.remainingDuration`, `${p} is complete and still has remaining duration`);
    if (isMilestone(a2.type) && a2.actualStart !== void 0 && a2.actualFinish !== void 0 && a2.actualFinish !== a2.actualStart)
      err("milestoneDates", `${p}.actualFinish`, `${p} is a milestone and its actual dates must be the same day`);
    for (const [key, c] of [["constraint", a2.constraint], ["secondaryConstraint", a2.secondaryConstraint]]) {
      if (!c) continue;
      const cp = `${p}.${key}`;
      oneOf(`${cp}.type`, c.type, CONSTRAINT_TYPES);
      if (c.type === "asLateAsPossible") {
        if (c.date !== void 0) err("constraintDate", `${cp}.date`, `${cp} as late as possible takes no date`);
      } else date(`${cp}.date`, c.date, true);
    }
    if (a2.secondaryConstraint && !a2.constraint)
      err("secondaryWithoutPrimary", `${p}.secondaryConstraint`, `${p} has a secondary constraint and no primary`);
    if (a2.constraint && a2.secondaryConstraint && a2.constraint.type === a2.secondaryConstraint.type)
      err("sameConstraintTwice", `${p}.secondaryConstraint`, `${p} has the same constraint type twice`);
    date(`${p}.suspendDate`, a2.suspendDate, false);
    date(`${p}.resumeDate`, a2.resumeDate, false);
    date(`${p}.deadline`, a2.deadline, false);
    if ((a2.suspendDate === void 0 || isDateString(a2.suspendDate)) && (a2.resumeDate === void 0 || isDateString(a2.resumeDate)) && (a2.actualStart === void 0 || isDateString(a2.actualStart)) && (a2.actualFinish === void 0 || isDateString(a2.actualFinish))) {
      const sp = suspendProblem(a2);
      if (sp) err(sp.code, `${p}.${sp.field}`, `${p} ${sp.message}`);
    }
    if ((a2.type === "levelOfEffort" || a2.type === "wbsSummary") && a2.constraint)
      err("constraintNotAllowed", `${p}.constraint`, `${p} is ${a2.type} and cannot carry a constraint`);
  }
  const pairs = /* @__PURE__ */ new Set();
  const succs = /* @__PURE__ */ new Map();
  for (const r of s.relationships) {
    const p = `relationships[${r.predId}>${r.succId}]`;
    ref(`${p}.predId`, r.predId, actIds, "an activity");
    ref(`${p}.succId`, r.succId, actIds, "an activity");
    oneOf(`${p}.type`, r.type, RELATIONSHIP_TYPES);
    workdays(`${p}.lag`, r.lag, true);
    if (r.predId === r.succId) err("selfLink", p, `${p} links an activity to itself`);
    const key = `${r.predId}>${r.succId}>${r.type}`;
    if (pairs.has(key)) err("duplicateLink", p, `${p} links the same two activities with ${r.type} more than once`);
    pairs.add(key);
    for (const id of [r.predId, r.succId]) {
      const t = actById.get(id)?.type;
      if (t === "wbsSummary") err("linkToSummary", p, `${p} links to ${id}, a WBS summary, which takes no logic`);
    }
    if (actIds.has(r.predId) && actIds.has(r.succId) && r.predId !== r.succId)
      succs.set(r.predId, [...succs.get(r.predId) ?? [], r.succId]);
  }
  for (const loop of findLoops(succs))
    err("logicLoop", `activities[${loop[0]}]`, `logic loop: ${[...loop, loop[0]].join(" > ")}`);
  const rsrcIds = ids("resources", s.resources);
  for (const r of s.resources) {
    const p = `resources[${r.id}]`;
    oneOf(`${p}.type`, r.type, RESOURCE_TYPES);
    if (r.calendarId !== void 0) ref(`${p}.calendarId`, r.calendarId, calIds, "a calendar");
    if (r.calendarId !== void 0 && calScope.get(r.calendarId) === "project")
      err("projectCalendarOnResource", `${p}.calendarId`, `${p} uses a project calendar`);
    qty(`${p}.unitsPerDay`, r.unitsPerDay);
    const seen = /* @__PURE__ */ new Set();
    for (const rate of r.rates) {
      const rp = `${p}.rates[${rate.effectiveDate}]`;
      date(rp, rate.effectiveDate, true);
      cents(`${rp}.centsPerUnit`, rate.centsPerUnit);
      if (isCents(rate.centsPerUnit) && rate.centsPerUnit < 0) err("negative", `${rp}.centsPerUnit`, `${rp} price is negative`);
      for (const f of EXTRA_PRICES) {
        const v = rate[f];
        if (v === void 0) continue;
        cents(`${rp}.${f}`, v);
        if (isCents(v) && v < 0) err("negative", `${rp}.${f}`, `${rp} price is negative`);
      }
      if (seen.has(rate.effectiveDate)) err("duplicateRate", rp, `${p} has two rates from ${rate.effectiveDate}`);
      seen.add(rate.effectiveDate);
    }
  }
  const roleIds = ids("roles", s.roles ?? []);
  tree("roles", s.roles ?? [], roleIds);
  const curveIds = ids("curves", s.curves ?? []);
  for (const c of s.curves ?? []) {
    const p = `curves[${c.id}].values`;
    if (!Array.isArray(c.values) || c.values.length !== CURVE_POINTS) {
      err("badCurve", p, `${p} must hold ${CURVE_POINTS} points`);
      continue;
    }
    if (c.values.some((v) => typeof v !== "number" || !Number.isFinite(v) || v < 0)) err("badCurve", p, `${p} must be finite numbers, zero or more`);
    else if (!c.values.some((v) => v > 0)) err("badCurve", p, `${p} must hold a point above zero`);
  }
  const acctIds = ids("costAccounts", s.costAccounts);
  tree("costAccounts", s.costAccounts, acctIds);
  ids("assignments", s.assignments);
  for (const a2 of s.assignments) {
    const p = `assignments[${a2.id}]`;
    ref(`${p}.activityId`, a2.activityId, actIds, "an activity");
    ref(`${p}.resourceId`, a2.resourceId, rsrcIds, "a resource", a2.roleId === void 0);
    ref(`${p}.roleId`, a2.roleId, roleIds, "a role", false);
    ref(`${p}.curveId`, a2.curveId, curveIds, "a resource curve", false);
    ref(`${p}.costAccountId`, a2.costAccountId, acctIds, "a cost account", false);
    const t = actById.get(a2.activityId)?.type;
    if (t !== void 0 && (isMilestone(t) || t === "wbsSummary"))
      err("assignmentNotAllowed", p, `${p} is on ${a2.activityId}, a ${t}, which takes no resources`);
    for (const f of ["budgetedUnits", "actualUnits", "remainingUnits"]) qty(`${p}.${f}`, a2[f]);
    for (const f of ["budgetedCost", "actualCost", "remainingCost"]) cents(`${p}.${f}`, a2[f]);
    if (a2.driving !== void 0 && typeof a2.driving !== "boolean") err("badValue", `${p}.driving`, `${p}.driving must be true or false`);
    if (a2.costLinked !== void 0 && typeof a2.costLinked !== "boolean") err("badValue", `${p}.costLinked`, `${p}.costLinked must be true or false`);
    if (a2.rateType !== void 0 && !RATE_TYPES.includes(a2.rateType)) err("badValue", `${p}.rateType`, `${p}.rateType must be 1 to 5`);
  }
  ids("expenses", s.expenses);
  for (const e of s.expenses) {
    const p = `expenses[${e.id}]`;
    ref(`${p}.activityId`, e.activityId, actIds, "an activity");
    ref(`${p}.costAccountId`, e.costAccountId, acctIds, "a cost account", false);
    for (const f of ["budgetedCost", "actualCost", "remainingCost"]) cents(`${p}.${f}`, e[f]);
    if (e.accrual !== void 0) oneOf(`${p}.accrual`, e.accrual, ACCRUAL_TYPES);
  }
  const typeIds = ids("codeTypes", s.codeTypes);
  const valuesByType = /* @__PURE__ */ new Map();
  for (const t of s.codeTypes) {
    const p = `codeTypes[${t.id}]`;
    oneOf(`${p}.scope`, t.scope, CODE_SCOPES);
    if (t.epsId !== void 0 && (typeof t.epsId !== "string" || t.epsId === ""))
      err("emptyId", `${p}.epsId`, `${p}.epsId is empty`);
    else if (t.epsId !== void 0 && t.scope !== "eps")
      err("epsIdNotEps", `${p}.epsId`, `${p} names an EPS node but its scope is ${t.scope}`);
    const vals = ids(`${p}.values`, t.values);
    tree(`${p}.values`, t.values, vals);
    valuesByType.set(t.id, vals);
  }
  const held = /* @__PURE__ */ new Set();
  for (const c of s.codeAssignments) {
    const p = `codeAssignments[${c.activityId}/${c.codeTypeId}]`;
    ref(`${p}.activityId`, c.activityId, actIds, "an activity");
    ref(`${p}.codeTypeId`, c.codeTypeId, typeIds, "a code type");
    const vals = valuesByType.get(c.codeTypeId);
    if (vals) ref(`${p}.valueId`, c.valueId, vals, `a value of ${c.codeTypeId}`);
    const key = `${c.activityId}/${c.codeTypeId}`;
    if (held.has(key)) err("duplicateCode", p, `${c.activityId} holds more than one value of ${c.codeTypeId}`);
    held.add(key);
  }
  const baseIds = ids("baselines", s.baselines ?? []);
  for (const b of s.baselines ?? []) {
    const p = `baselines[${b.id}]`;
    date(`${p}.dataDate`, b.dataDate, false);
    const seen = /* @__PURE__ */ new Set();
    for (const x of b.activities) {
      const ap = `${p}.activities[${x.id}]`;
      if (typeof x.id !== "string" || x.id === "") err("emptyId", `${p}.activities[]`, `${p}: an activity has no id`);
      else if (seen.has(x.id)) err("duplicateId", ap, `${p}: activity ${x.id} is listed more than once`);
      seen.add(x.id);
      date(`${ap}.start`, x.start, true);
      date(`${ap}.finish`, x.finish, true);
      if (isDateString(x.start) && isDateString(x.finish) && x.finish < x.start)
        err("finishBeforeStart", `${ap}.finish`, `${ap} finishes before it starts`);
      workdays(`${ap}.duration`, x.duration, false);
    }
  }
  for (const [role, id] of Object.entries(s.baselineChoice ?? {})) {
    const p = `baselineChoice.${role}`;
    oneOf(p, role, BASELINE_ROLES);
    if (id !== void 0) ref(p, id, baseIds, "a baseline");
  }
  return errs.sort((a2, b) => cmp(a2.path, b.path) || cmp(a2.code, b.code) || cmp(a2.message, b.message));
}
function findLoops(succs) {
  const nodes = [.../* @__PURE__ */ new Set([...succs.keys(), ...[...succs.values()].flat()])].sort(cmp);
  const next = (n) => [...new Set(succs.get(n) ?? [])].sort(cmp);
  const index = /* @__PURE__ */ new Map(), low = /* @__PURE__ */ new Map();
  const stack = [], on = /* @__PURE__ */ new Set();
  const comps = [];
  let counter = 0;
  for (const root of nodes) {
    if (index.has(root)) continue;
    const work = [];
    const open = (n) => {
      index.set(n, counter);
      low.set(n, counter);
      counter++;
      stack.push(n);
      on.add(n);
      work.push({ n, i: 0, out: next(n) });
    };
    open(root);
    while (work.length) {
      const top = work[work.length - 1];
      if (top.i < top.out.length) {
        const m = top.out[top.i++];
        if (!index.has(m)) open(m);
        else if (on.has(m)) low.set(top.n, Math.min(low.get(top.n), index.get(m)));
        continue;
      }
      work.pop();
      if (work.length) {
        const up = work[work.length - 1];
        low.set(up.n, Math.min(low.get(up.n), low.get(top.n)));
      }
      if (low.get(top.n) === index.get(top.n)) {
        const comp = [];
        let m;
        do {
          m = stack.pop();
          on.delete(m);
          comp.push(m);
        } while (m !== top.n);
        const self = comp.length === 1 && next(comp[0]).includes(comp[0]);
        if (comp.length > 1 || self) comps.push(comp.sort(cmp));
      }
    }
  }
  return comps.map((comp) => {
    const inComp = new Set(comp);
    const start = comp[0];
    const prev = /* @__PURE__ */ new Map();
    const queue = [start];
    let end;
    for (let q = 0; q < queue.length && end === void 0; q++) {
      const n = queue[q];
      for (const m of next(n)) {
        if (!inComp.has(m)) continue;
        if (m === start) {
          end = n;
          break;
        }
        if (!prev.has(m)) {
          prev.set(m, n);
          queue.push(m);
        }
      }
    }
    const path = [];
    for (let n = end; n !== void 0 && n !== start; n = prev.get(n)) path.unshift(n);
    return [start, ...path];
  }).sort((a2, b) => cmp(a2[0], b[0]));
}

// ../../../hesiod-checks-api/src/schedule/formats/xer/read.ts
var ACTIVITY_TYPE_CODES = {
  TT_Task: "task",
  TT_Rsrc: "resourceDependent",
  TT_Mile: "startMilestone",
  TT_FinMile: "finishMilestone",
  TT_LOE: "levelOfEffort",
  TT_WBS: "wbsSummary"
};
var DURATION_TYPE_CODES = {
  DT_FixedDrtn: "fixedDurationAndUnitsPerTime",
  DT_FixedDUR2: "fixedDurationAndUnits",
  DT_FixedQty: "fixedUnits",
  DT_FixedRate: "fixedUnitsPerTime"
};
var PERCENT_TYPE_CODES = {
  CP_Drtn: "duration",
  CP_Units: "units",
  CP_Phys: "physical"
};
var RELATIONSHIP_CODES = { PR_FS: "FS", PR_SS: "SS", PR_FF: "FF", PR_SF: "SF" };
var CONSTRAINT_CODES = {
  CS_MSOA: "startOnOrAfter",
  CS_MSOB: "startOnOrBefore",
  CS_MEOA: "finishOnOrAfter",
  CS_MEOB: "finishOnOrBefore",
  CS_MSO: "startOn",
  CS_MEO: "finishOn",
  CS_MANDSTART: "mandatoryStart",
  CS_MANDFIN: "mandatoryFinish",
  CS_ALAP: "asLateAsPossible"
};
var RESOURCE_TYPE_CODES = { RT_Labor: "labor", RT_Equip: "nonlabor", RT_Mat: "material" };
var CALENDAR_TYPE_CODES = { CA_Base: "global", CA_Project: "project", CA_Rsrc: "resource" };
var CODE_SCOPE_CODES = { AS_Global: "global", AS_EPS: "eps", AS_Project: "project" };
var ACCRUAL_CODES = { CL_Start: "start", CL_End: "end", CL_Uniform: "uniform" };
var RATE_TYPE_CODES = {
  COST_PER_QTY: 1,
  COST_PER_QTY2: 2,
  COST_PER_QTY3: 3,
  COST_PER_QTY4: 4,
  COST_PER_QTY5: 5
};
var EXTRA_PRICE_FIELDS = EXTRA_PRICES.map((f, i) => [f, `cost_per_qty${i + 2}`]);
var LAG_CALENDAR_CODES = {
  rcal_Successor: "successor",
  rcal_Predecessor: "predecessor",
  rcal_24Hour: "twentyFourHour",
  rcal_ProjDefault: "projectDefault"
};
var CURVE_FIELDS = Array.from({ length: CURVE_POINTS }, (_, i) => `pct_usage_${i}`);
var READ_FIELDS = {
  PROJECT: ["proj_id", "proj_short_name", "clndr_id", "plan_start_date", "plan_end_date", "last_recalc_date", "export_flag"],
  SCHEDOPTIONS: ["proj_id", "sched_retained_logic", "sched_progress_override", "sched_calendar_on_relationship_lag"],
  CALENDAR: ["clndr_id", "clndr_name", "clndr_type", "base_clndr_id", "proj_id", "day_hr_cnt", "clndr_data"],
  PROJWBS: ["wbs_id", "proj_id", "parent_wbs_id", "wbs_short_name", "wbs_name", "seq_num", "proj_node_flag"],
  TASK: [
    "task_id",
    "proj_id",
    "wbs_id",
    "clndr_id",
    "task_code",
    "task_name",
    "task_type",
    "duration_type",
    "complete_pct_type",
    "phys_complete_pct",
    "target_drtn_hr_cnt",
    "remain_drtn_hr_cnt",
    "act_start_date",
    "act_end_date",
    "act_work_qty",
    "remain_work_qty",
    "cstr_type",
    "cstr_date",
    "cstr_type2",
    "cstr_date2",
    "suspend_date",
    "resume_date"
  ],
  TASKPRED: ["task_pred_id", "task_id", "pred_task_id", "proj_id", "pred_proj_id", "pred_type", "lag_hr_cnt"],
  RSRC: ["rsrc_id", "rsrc_short_name", "rsrc_name", "rsrc_type", "clndr_id", "def_qty_per_hr"],
  ROLES: ["role_id", "parent_role_id", "role_short_name", "role_name"],
  RSRCCURVDATA: ["curv_id", "curv_name", ...CURVE_FIELDS],
  RSRCRATE: ["rsrc_rate_id", "rsrc_id", "start_date", "cost_per_qty", "cost_per_qty2", "cost_per_qty3", "cost_per_qty4", "cost_per_qty5"],
  TASKRSRC: [
    "taskrsrc_id",
    "task_id",
    "proj_id",
    "rsrc_id",
    "acct_id",
    "target_qty",
    "act_reg_qty",
    "act_ot_qty",
    "remain_qty",
    "target_cost",
    "act_reg_cost",
    "act_ot_cost",
    "remain_cost",
    "rollup_dates_flag",
    "cost_qty_link_flag",
    "rate_type",
    "role_id",
    "curv_id"
  ],
  ACCOUNT: ["acct_id", "parent_acct_id", "acct_short_name", "acct_name"],
  PROJCOST: ["cost_item_id", "task_id", "proj_id", "acct_id", "cost_name", "target_cost", "act_cost", "remain_cost", "cost_load_type"],
  ACTVTYPE: ["actv_code_type_id", "actv_code_type", "actv_code_type_scope", "proj_id", "wbs_id"],
  ACTVCODE: ["actv_code_id", "actv_code_type_id", "parent_actv_code_id", "short_name", "actv_code_name"],
  TASKACTV: ["task_id", "actv_code_type_id", "actv_code_id", "proj_id"]
};
var cmp2 = (a2, b) => a2 < b ? -1 : a2 > b ? 1 : 0;
var byKey = (a2, b, k) => {
  const x = Number(a2[k]), y = Number(b[k]);
  return Number.isFinite(x) && Number.isFinite(y) && x !== y ? x - y : cmp2(a2[k] ?? "", b[k] ?? "");
};
function xerDay(v) {
  const d = v.trim().slice(0, 10);
  return isDateString(d) ? d : void 0;
}
function xerFinishDay(v) {
  const d = xerDay(v);
  if (d === void 0) return void 0;
  if (!/^\d{4}-\d{2}-\d{2} 00:00/.test(v.trim())) return d;
  const t = Date.UTC(Number(d.slice(0, 4)), Number(d.slice(5, 7)) - 1, Number(d.slice(8, 10))) - 864e5;
  return new Date(t).toISOString().slice(0, 10);
}
function decimalToCents(v) {
  const m = /^\s*(-)?(\d*)(?:\.(\d*))?\s*$/.exec(v);
  if (!m || m[2] === "" && (m[3] ?? "") === "") return void 0;
  const frac = (m[3] ?? "").padEnd(3, "0");
  let cents = Number(m[2] || "0") * 100 + Number(frac.slice(0, 2));
  if (Number(frac[2]) >= 5) cents += 1;
  if (!Number.isSafeInteger(cents)) return void 0;
  return m[1] && cents !== 0 ? -cents : cents;
}
var num = (v) => {
  if (v === void 0 || v.trim() === "") return void 0;
  const n = Number(v);
  return Number.isFinite(n) ? n : void 0;
};
function readXer(text, options = {}) {
  const parsed = parseXer(text);
  const file = parsed.file;
  const issues = [...parsed.issues];
  const issue2 = (code, where, message) => issues.push({ code, where, message });
  const keys = {
    project: "",
    calendars: {},
    wbs: {},
    activities: {},
    resources: {},
    roles: {},
    curves: {},
    assignments: {},
    costAccounts: {},
    expenses: {},
    codeTypes: {}
  };
  const tables = /* @__PURE__ */ new Map();
  for (const t of file.tables) tables.set(t.name, [...tables.get(t.name) ?? [], ...tableRecords(t)]);
  const rows = (name) => tables.get(name) ?? [];
  const unreadTables = [...new Set(file.tables.map((t) => t.name))].filter((n) => !(n in READ_FIELDS)).sort(cmp2);
  const unreadFields = {};
  for (const t of file.tables) {
    const used = READ_FIELDS[t.name];
    if (!used) continue;
    const extra = t.fields.filter((f) => !used.includes(f));
    if (extra.length) unreadFields[t.name] = [.../* @__PURE__ */ new Set([...unreadFields[t.name] ?? [], ...extra])].sort(cmp2);
  }
  const unread = { tables: unreadTables, fields: unreadFields };
  const finish = (schedule2) => ({
    schedule: schedule2,
    file,
    keys,
    unread,
    issues: issues.sort((a2, b) => cmp2(a2.where, b.where) || cmp2(a2.code, b.code) || cmp2(a2.message, b.message))
  });
  const projects = rows("PROJECT");
  const proj2 = options.project !== void 0 ? projects.find((p) => p.proj_id === options.project || p.proj_short_name === options.project) : projects.find((p) => p.export_flag === "Y") ?? projects[0];
  if (!proj2) {
    issue2("noProject", "PROJECT", options.project !== void 0 ? `no project ${options.project} in the file` : "the file holds no project");
    return finish();
  }
  const pid = proj2.proj_id;
  keys.project = pid;
  const mine = (r) => r.proj_id === void 0 || r.proj_id === "" || r.proj_id === pid;
  const calendars = [];
  const hoursPerDay = /* @__PURE__ */ new Map();
  for (const r of [...rows("CALENDAR")].sort((a2, b) => byKey(a2, b, "clndr_id"))) {
    const id = r.clndr_id;
    const w = `CALENDAR[${id}]`;
    const scope = CALENDAR_TYPE_CODES[r.clndr_type];
    if (!scope) {
      issue2("unknownCode", `${w}.clndr_type`, `calendar type ${r.clndr_type} is not known; read as global`);
    }
    if (scope === "project" && r.proj_id !== pid) continue;
    const blob = r.clndr_data ? parseCalendarBlob(r.clndr_data) : void 0;
    if (r.clndr_data && !blob) issue2("badCalendarData", `${w}.clndr_data`, "the calendar data is not well formed; read as Monday to Friday");
    const week = blob ? calendarWeek(blob) : { exceptions: [], shiftHours: [] };
    if (!week.workweek) issue2("noWorkWeek", `${w}.clndr_data`, "the calendar names no work week; read as Monday to Friday");
    let hpd = num(r.day_hr_cnt);
    if (hpd === void 0 || hpd <= 0 || hpd > 24) {
      hpd = week.shiftHours.length ? Math.max(...week.shiftHours) : 8;
      issue2("noHoursPerDay", `${w}.day_hr_cnt`, `hours per day missing or out of range; read as ${hpd}`);
    }
    hoursPerDay.set(id, hpd);
    const cal = {
      id,
      name: r.clndr_name ?? "",
      scope: scope ?? "global",
      workweek: week.workweek ?? ["mon", "tue", "wed", "thu", "fri"],
      hoursPerDay: hpd,
      exceptions: week.exceptions
    };
    if (r.base_clndr_id) cal.baseCalendarId = r.base_clndr_id;
    calendars.push(cal);
    keys.calendars[id] = id;
  }
  const calIds = new Set(calendars.map((c) => c.id));
  for (const c of calendars)
    if (c.baseCalendarId !== void 0 && !calIds.has(c.baseCalendarId)) {
      issue2("unknownRef", `CALENDAR[${c.id}].base_clndr_id`, `base calendar ${c.baseCalendarId} is not in the file; dropped`);
      delete c.baseCalendarId;
    }
  const opts = rows("SCHEDOPTIONS").find((r) => r.proj_id === pid);
  let lagCalendar = "successor";
  let progressMode = "retainedLogic";
  if (opts) {
    const lc = LAG_CALENDAR_CODES[opts.sched_calendar_on_relationship_lag ?? ""];
    if (lc) lagCalendar = lc;
    else if (opts.sched_calendar_on_relationship_lag)
      issue2("unknownCode", "SCHEDOPTIONS.sched_calendar_on_relationship_lag", `lag calendar ${opts.sched_calendar_on_relationship_lag} is not known; read as successor`);
    if (opts.sched_retained_logic === "Y") progressMode = "retainedLogic";
    else if (opts.sched_progress_override === "Y") progressMode = "progressOverride";
    else progressMode = "actualDates";
  }
  const pw = `PROJECT[${pid}]`;
  const start = xerDay(proj2.plan_start_date ?? "");
  if (!start) issue2("badDate", `${pw}.plan_start_date`, "the project has no readable planned start");
  if (!calIds.has(proj2.clndr_id ?? "")) issue2("unknownRef", `${pw}.clndr_id`, `default calendar ${proj2.clndr_id} is not in the file`);
  const defaultCalendarId = proj2.clndr_id ?? "";
  const wbsRows = rows("PROJWBS").filter((r) => r.proj_id === pid).sort((a2, b) => byKey(a2, b, "wbs_id"));
  const wbsIds = new Set(wbsRows.map((r) => r.wbs_id));
  const wbs = wbsRows.map((r) => {
    const node = { id: r.wbs_id, code: r.wbs_short_name ?? "", name: r.wbs_name ?? "", seq: Math.trunc(num(r.seq_num) ?? 0) };
    if (r.proj_node_flag !== "Y" && r.parent_wbs_id) {
      if (wbsIds.has(r.parent_wbs_id)) node.parentId = r.parent_wbs_id;
      else issue2("unknownRef", `PROJWBS[${r.wbs_id}].parent_wbs_id`, `parent ${r.parent_wbs_id} is not in the project; read as a top node`);
    }
    keys.wbs[node.id] = node.id;
    return node;
  });
  const rootWbs = wbsRows.find((r) => r.proj_node_flag === "Y");
  const actByTask = /* @__PURE__ */ new Map();
  const activities = [];
  const toDays = (hours, hpd, where) => {
    const d = hours / hpd;
    const whole = Math.round(d);
    if (Math.abs(d - whole) > 1e-9) issue2("partDay", where, `${hours} hours is ${d} days at ${hpd} hours a day; read as ${whole}`);
    return whole === 0 ? 0 : whole;
  };
  const constraint = (type, date, where) => {
    if (!type) return void 0;
    const t = CONSTRAINT_CODES[type];
    if (!t) {
      issue2("unknownCode", where, `constraint type ${type} is not known; dropped`);
      return void 0;
    }
    if (t === "asLateAsPossible") return { type: t };
    const finishSide = t === "finishOnOrAfter" || t === "finishOnOrBefore" || t === "finishOn" || t === "mandatoryFinish";
    const d = finishSide ? xerFinishDay(date ?? "") : xerDay(date ?? "");
    if (!d) {
      issue2("badDate", where, `constraint ${type} has no readable date; dropped`);
      return void 0;
    }
    return { type: t, date: d };
  };
  const taskRows = rows("TASK").filter((r) => r.proj_id === pid).sort((a2, b) => cmp2(a2.task_code ?? "", b.task_code ?? "") || byKey(a2, b, "task_id"));
  for (const r of taskRows) {
    const w = `TASK[${r.task_id}]`;
    const id = r.task_code ?? "";
    if (!id) {
      issue2("emptyId", `${w}.task_code`, "an activity has no activity ID; skipped");
      continue;
    }
    if (id in keys.activities) {
      issue2("duplicateId", `${w}.task_code`, `activity ID ${id} is used more than once; the later row is skipped`);
      continue;
    }
    const code = (map, field, fallback) => {
      const v = r[field] ?? "";
      if (v in map) return map[v];
      issue2("unknownCode", `${w}.${field}`, `${field} ${v || "(empty)"} is not known; read as ${String(fallback)}`);
      return fallback;
    };
    const calendarId = r.clndr_id || defaultCalendarId;
    const hpd = hoursPerDay.get(calendarId) ?? 8;
    if (!hoursPerDay.has(calendarId)) issue2("unknownRef", `${w}.clndr_id`, `calendar ${calendarId} is not in the file`);
    const wbsId = r.wbs_id && wbsIds.has(r.wbs_id) ? r.wbs_id : rootWbs?.wbs_id ?? r.wbs_id ?? "";
    if (r.wbs_id && !wbsIds.has(r.wbs_id)) issue2("unknownRef", `${w}.wbs_id`, `WBS ${r.wbs_id} is not in the project; read under the project node`);
    const type = code(ACTIVITY_TYPE_CODES, "task_type", "task");
    const pctType = code(PERCENT_TYPE_CODES, "complete_pct_type", "duration");
    const original = toDays(num(r.target_drtn_hr_cnt) ?? 0, hpd, `${w}.target_drtn_hr_cnt`);
    const remHours = num(r.remain_drtn_hr_cnt);
    const actualStart = xerDay(r.act_start_date ?? "");
    const actualFinish = xerFinishDay(r.act_end_date ?? "");
    const a2 = {
      id,
      name: r.task_name ?? "",
      wbsId,
      calendarId,
      type,
      durationType: code(DURATION_TYPE_CODES, "duration_type", "fixedDurationAndUnits"),
      percentCompleteType: pctType,
      originalDuration: original,
      percentComplete: 0
    };
    if (remHours !== void 0) a2.remainingDuration = actualFinish ? 0 : toDays(remHours, hpd, `${w}.remain_drtn_hr_cnt`);
    if (actualStart) a2.actualStart = actualStart;
    if (actualFinish) a2.actualFinish = actualFinish;
    const suspendDate = xerDay(r.suspend_date ?? ""), resumeDate = xerDay(r.resume_date ?? "");
    if (suspendDate) a2.suspendDate = suspendDate;
    if (resumeDate) a2.resumeDate = resumeDate;
    const sp = suspendProblem(a2);
    if (sp) {
      issue2("badSuspend", `${w}.suspend_date`, `the activity ${sp.message}; suspend and resume dates dropped`);
      delete a2.suspendDate;
      delete a2.resumeDate;
    }
    a2.percentComplete = percentOf(a2, r);
    const c1 = constraint(r.cstr_type, r.cstr_date, `${w}.cstr_type`);
    const c2 = constraint(r.cstr_type2, r.cstr_date2, `${w}.cstr_type2`);
    if (c1) a2.constraint = c1;
    if (c2) {
      if (c1) a2.secondaryConstraint = c2;
      else a2.constraint = c2;
    }
    activities.push(a2);
    actByTask.set(r.task_id, a2);
    keys.activities[id] = r.task_id;
  }
  const calById = new Map(calendars.map((c) => [c.id, c]));
  const lagHpd = (pred, succ) => {
    switch (lagCalendar) {
      case "twentyFourHour":
        return 24;
      case "predecessor":
        return calById.get(pred.calendarId)?.hoursPerDay ?? 8;
      case "projectDefault":
        return calById.get(defaultCalendarId)?.hoursPerDay ?? 8;
      default:
        return calById.get(succ.calendarId)?.hoursPerDay ?? 8;
    }
  };
  const relationships = [];
  for (const r of rows("TASKPRED").filter((x) => x.proj_id === pid).sort((a2, b) => byKey(a2, b, "task_pred_id"))) {
    const w = `TASKPRED[${r.task_pred_id}]`;
    const pred = actByTask.get(r.pred_task_id ?? ""), succ = actByTask.get(r.task_id ?? "");
    if (r.pred_proj_id && r.pred_proj_id !== pid || !pred || !succ) {
      issue2("externalLink", w, "the link reaches an activity outside the project; kept in the file only");
      continue;
    }
    const type = RELATIONSHIP_CODES[r.pred_type ?? ""];
    if (!type) {
      issue2("unknownCode", `${w}.pred_type`, `relationship type ${r.pred_type} is not known; skipped`);
      continue;
    }
    relationships.push({ predId: pred.id, succId: succ.id, type, lag: toDays(num(r.lag_hr_cnt) ?? 0, lagHpd(pred, succ), `${w}.lag_hr_cnt`) });
  }
  relationships.sort((a2, b) => cmp2(a2.predId, b.predId) || cmp2(a2.succId, b.succId) || cmp2(a2.type, b.type));
  const rateRows = rows("RSRCRATE");
  const resByKey = /* @__PURE__ */ new Map();
  const resources = [];
  for (const r of [...rows("RSRC")].sort((a2, b) => cmp2(a2.rsrc_short_name ?? "", b.rsrc_short_name ?? "") || byKey(a2, b, "rsrc_id"))) {
    const w = `RSRC[${r.rsrc_id}]`;
    const id = r.rsrc_short_name ?? "";
    if (!id) {
      issue2("emptyId", `${w}.rsrc_short_name`, "a resource has no resource ID; skipped");
      continue;
    }
    if (id in keys.resources) {
      issue2("duplicateId", `${w}.rsrc_short_name`, `resource ID ${id} is used more than once; the later row is skipped`);
      continue;
    }
    const type = RESOURCE_TYPE_CODES[r.rsrc_type ?? ""];
    if (!type) issue2("unknownCode", `${w}.rsrc_type`, `resource type ${r.rsrc_type || "(empty)"} is not known; read as labor`);
    const calendarId = r.clndr_id && calIds.has(r.clndr_id) ? r.clndr_id : void 0;
    if (r.clndr_id && !calendarId) issue2("unknownRef", `${w}.clndr_id`, `calendar ${r.clndr_id} is not in the file; dropped`);
    const hpd = calById.get(calendarId ?? defaultCalendarId)?.hoursPerDay ?? 8;
    const rates = rateRows.filter((x) => x.rsrc_id === r.rsrc_id).flatMap((x) => {
      const effectiveDate = xerDay(x.start_date ?? "");
      const centsPerUnit = decimalToCents(x.cost_per_qty ?? "");
      if (!effectiveDate || centsPerUnit === void 0) {
        issue2("badRate", `RSRCRATE[${x.rsrc_rate_id}]`, "a rate has no readable date or price; skipped");
        return [];
      }
      const rate = { effectiveDate, centsPerUnit };
      for (const [f, col] of EXTRA_PRICE_FIELDS) {
        const v = (x[col] ?? "").trim();
        if (v === "") continue;
        const c = decimalToCents(v);
        if (c === void 0 || c < 0) issue2("badNumber", `RSRCRATE[${x.rsrc_rate_id}].${col}`, `${v} is not a price; not read`);
        else rate[f] = c;
      }
      return [rate];
    }).sort((a2, b) => cmp2(a2.effectiveDate, b.effectiveDate));
    const res = { id, name: r.rsrc_name ?? "", type: type ?? "labor", unitsPerDay: (num(r.def_qty_per_hr) ?? 1) * hpd, rates };
    if (calendarId) res.calendarId = calendarId;
    resources.push(res);
    resByKey.set(r.rsrc_id, res);
    keys.resources[id] = r.rsrc_id;
  }
  const roles = [];
  const roleByKey = /* @__PURE__ */ new Map();
  const roleRows = [...rows("ROLES")].sort((a2, b) => cmp2(a2.role_short_name ?? "", b.role_short_name ?? "") || byKey(a2, b, "role_id"));
  for (const r of roleRows) {
    const w = `ROLES[${r.role_id}]`;
    const id = r.role_short_name ?? "";
    if (!id || !r.role_id) {
      issue2("emptyId", `${w}.role_short_name`, "a role has no role ID; skipped");
      continue;
    }
    if (id in keys.roles) {
      issue2("duplicateId", `${w}.role_short_name`, `role ID ${id} is used more than once; the later row is skipped`);
      continue;
    }
    const role = { id, name: r.role_name ?? "" };
    roles.push(role);
    roleByKey.set(r.role_id, role);
    keys.roles[id] = r.role_id;
  }
  for (const r of roleRows) {
    const role = roleByKey.get(r.role_id ?? "");
    if (!role || keys.roles[role.id] !== r.role_id || !r.parent_role_id) continue;
    const parent = roleByKey.get(r.parent_role_id);
    if (parent && parent !== role) role.parentId = parent.id;
    else issue2("unknownRef", `ROLES[${r.role_id}].parent_role_id`, `parent role ${r.parent_role_id} is not in the file; read as a top role`);
  }
  for (const role of roles) {
    const seen = /* @__PURE__ */ new Set([role.id]);
    let at = role.parentId;
    while (at !== void 0) {
      if (seen.has(at)) {
        issue2("cycle", `ROLES[${keys.roles[role.id]}].parent_role_id`, "the role is its own ancestor; read as a top role");
        delete role.parentId;
        break;
      }
      seen.add(at);
      at = roles.find((x) => x.id === at)?.parentId;
    }
  }
  const curves = [];
  for (const r of [...rows("RSRCCURVDATA")].sort((a2, b) => byKey(a2, b, "curv_id"))) {
    const w = `RSRCCURVDATA[${r.curv_id}]`;
    const id = r.curv_id ?? "";
    if (!id || id in keys.curves) {
      issue2(id ? "duplicateId" : "emptyId", w, "a curve has no key or repeats one; skipped");
      continue;
    }
    const values = CURVE_FIELDS.map((f) => num(r[f]));
    if (values.some((v) => v === void 0 || v < 0) || !values.some((v) => v > 0)) {
      issue2("badCurve", w, "the curve's points are not 21 numbers, zero or more, with one above zero; skipped");
      continue;
    }
    curves.push({ id, name: r.curv_name ?? "", values });
    keys.curves[id] = id;
  }
  const acctRows = [...rows("ACCOUNT")].sort((a2, b) => byKey(a2, b, "acct_id"));
  const acctIds = new Set(acctRows.map((r) => r.acct_id));
  const costAccounts = acctRows.map((r) => {
    const a2 = { id: r.acct_id, code: r.acct_short_name ?? "", name: r.acct_name ?? "" };
    if (r.parent_acct_id && acctIds.has(r.parent_acct_id)) a2.parentId = r.parent_acct_id;
    keys.costAccounts[a2.id] = a2.id;
    return a2;
  });
  const acct = (v, where) => {
    if (!v) return void 0;
    if (acctIds.has(v)) return v;
    issue2("unknownRef", where, `cost account ${v} is not in the file; dropped`);
    return void 0;
  };
  const cents = (v, where) => {
    if (v === void 0 || v.trim() === "") return 0;
    const c = decimalToCents(v);
    if (c === void 0) {
      issue2("badNumber", where, `${v} is not a number; read as 0`);
      return 0;
    }
    return c;
  };
  const assignments = [];
  for (const r of rows("TASKRSRC").filter((x) => x.proj_id === pid).sort((a2, b) => byKey(a2, b, "taskrsrc_id"))) {
    const w = `TASKRSRC[${r.taskrsrc_id}]`;
    const act2 = actByTask.get(r.task_id ?? ""), res = resByKey.get(r.rsrc_id ?? "");
    const role = r.role_id ? roleByKey.get(r.role_id) : void 0;
    if (!act2 || !res && (r.rsrc_id || !role)) {
      issue2("unreadAssignment", w, "the assignment names no activity, resource or role the model holds; kept in the file only");
      continue;
    }
    const a2 = {
      id: r.taskrsrc_id,
      activityId: act2.id,
      ...res ? { resourceId: res.id } : {},
      budgetedUnits: num(r.target_qty) ?? 0,
      actualUnits: (num(r.act_reg_qty) ?? 0) + (num(r.act_ot_qty) ?? 0),
      remainingUnits: num(r.remain_qty) ?? 0,
      budgetedCost: cents(r.target_cost, `${w}.target_cost`),
      actualCost: cents(r.act_reg_cost, `${w}.act_reg_cost`) + cents(r.act_ot_cost, `${w}.act_ot_cost`),
      remainingCost: cents(r.remain_cost, `${w}.remain_cost`)
    };
    if (role) a2.roleId = role.id;
    else if (r.role_id) issue2("unknownRef", `${w}.role_id`, `role ${r.role_id} is not in the file; dropped`);
    if (r.curv_id) {
      if (r.curv_id in keys.curves) a2.curveId = r.curv_id;
      else issue2("unknownRef", `${w}.curv_id`, `curve ${r.curv_id} is not in the file; read as an even spread`);
    }
    const ca = acct(r.acct_id, `${w}.acct_id`);
    if (ca) a2.costAccountId = ca;
    if (r.rollup_dates_flag === "Y") a2.driving = true;
    else if (r.rollup_dates_flag === "N") a2.driving = false;
    if (r.cost_qty_link_flag === "Y") a2.costLinked = true;
    else if (r.cost_qty_link_flag === "N") a2.costLinked = false;
    if (r.rate_type) {
      const rt = RATE_TYPE_CODES[r.rate_type];
      if (rt === void 0) issue2("unknownCode", `${w}.rate_type`, `rate type ${r.rate_type} is not known; read as the first price`);
      else a2.rateType = rt;
    }
    assignments.push(a2);
    keys.assignments[a2.id] = a2.id;
  }
  const expenses = [];
  for (const r of rows("PROJCOST").filter(mine).sort((a2, b) => byKey(a2, b, "cost_item_id"))) {
    const w = `PROJCOST[${r.cost_item_id}]`;
    const act2 = actByTask.get(r.task_id ?? "");
    if (!act2) {
      issue2("unreadExpense", w, "the expense names no activity in the project; kept in the file only");
      continue;
    }
    const e = {
      id: r.cost_item_id,
      activityId: act2.id,
      name: r.cost_name ?? "",
      budgetedCost: cents(r.target_cost, `${w}.target_cost`),
      actualCost: cents(r.act_cost, `${w}.act_cost`),
      remainingCost: cents(r.remain_cost, `${w}.remain_cost`)
    };
    const ca = acct(r.acct_id, `${w}.acct_id`);
    if (ca) e.costAccountId = ca;
    if (r.cost_load_type) {
      const ac = ACCRUAL_CODES[r.cost_load_type];
      if (ac === void 0) issue2("unknownCode", `${w}.cost_load_type`, `accrual type ${r.cost_load_type} is not known; read as uniform`);
      else e.accrual = ac;
    }
    expenses.push(e);
    keys.expenses[e.id] = e.id;
  }
  const codeTypes = [];
  const valueRows = rows("ACTVCODE");
  for (const r of [...rows("ACTVTYPE")].sort((a2, b) => byKey(a2, b, "actv_code_type_id"))) {
    const w = `ACTVTYPE[${r.actv_code_type_id}]`;
    const scope = CODE_SCOPE_CODES[r.actv_code_type_scope ?? ""];
    if (!scope) issue2("unknownCode", `${w}.actv_code_type_scope`, `code scope ${r.actv_code_type_scope || "(empty)"} is not known; read as global`);
    if (r.actv_code_type_scope === "AS_Project" && r.proj_id !== pid) continue;
    const mineValues = valueRows.filter((v) => v.actv_code_type_id === r.actv_code_type_id).sort((a2, b) => byKey(a2, b, "actv_code_id"));
    const valIds = new Set(mineValues.map((v) => v.actv_code_id));
    const ct = {
      id: r.actv_code_type_id,
      name: r.actv_code_type ?? "",
      scope: scope ?? "global",
      values: mineValues.map((v) => {
        const cv = { id: v.actv_code_id, code: v.short_name ?? "", name: v.actv_code_name ?? "" };
        if (v.parent_actv_code_id && valIds.has(v.parent_actv_code_id)) cv.parentId = v.parent_actv_code_id;
        return cv;
      })
    };
    if (scope === "eps" && r.wbs_id) ct.epsId = r.wbs_id;
    codeTypes.push(ct);
    keys.codeTypes[r.actv_code_type_id] = r.actv_code_type_id;
  }
  const typeIds = new Set(codeTypes.map((t) => t.id));
  const codeAssignments = rows("TASKACTV").filter(mine).flatMap((r) => {
    const act2 = actByTask.get(r.task_id ?? "");
    if (!act2 || !typeIds.has(r.actv_code_type_id ?? "")) {
      issue2("unreadCodeAssignment", `TASKACTV[${r.task_id}/${r.actv_code_type_id}]`, "the code assignment names no activity or code type the model holds; kept in the file only");
      return [];
    }
    return [{ activityId: act2.id, codeTypeId: r.actv_code_type_id, valueId: r.actv_code_id ?? "" }];
  }).sort((a2, b) => cmp2(a2.activityId, b.activityId) || cmp2(a2.codeTypeId, b.codeTypeId) || cmp2(a2.valueId, b.valueId));
  const schedule = {
    project: {
      id: proj2.proj_short_name ?? pid,
      name: rootWbs?.wbs_name || proj2.proj_short_name || pid,
      start: start ?? "",
      defaultCalendarId,
      lagCalendar,
      progressMode
    },
    calendars,
    wbs,
    activities,
    relationships,
    resources,
    assignments,
    costAccounts,
    expenses,
    codeTypes,
    codeAssignments
  };
  if (roles.length) schedule.roles = roles;
  if (curves.length) schedule.curves = curves;
  const dataDate = xerDay(proj2.last_recalc_date ?? "");
  if (dataDate) schedule.project.dataDate = dataDate;
  const mustFinishBy = xerFinishDay(proj2.plan_end_date ?? "");
  if (mustFinishBy) schedule.project.mustFinishBy = mustFinishBy;
  return finish(schedule);
}
function percentOf(a2, r) {
  if (a2.actualFinish) return 100;
  const round = (x) => Math.round(Math.min(100, Math.max(0, x)) * 100) / 100;
  if (a2.percentCompleteType === "physical") return round(num(r.phys_complete_pct) ?? 0);
  if (!a2.actualStart) return 0;
  if (a2.percentCompleteType === "units") {
    const act2 = num(r.act_work_qty) ?? 0, rem2 = num(r.remain_work_qty) ?? 0;
    return act2 + rem2 > 0 ? round(act2 / (act2 + rem2) * 100) : 0;
  }
  const rem = a2.remainingDuration ?? a2.originalDuration;
  return a2.originalDuration > 0 ? round((a2.originalDuration - rem) / a2.originalDuration * 100) : 0;
}

// ../../../hesiod-checks-api/src/schedule/formats/mspdi/xml.ts
var ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function decodeText(raw) {
  return raw.replace(/&(#x[0-9a-fA-F]+|#\d+|[A-Za-z]+);/g, (m, ref) => {
    if (ref[0] === "#") {
      const n = ref[1] === "x" ? parseInt(ref.slice(2), 16) : parseInt(ref.slice(1), 10);
      return Number.isFinite(n) && n >= 0 && n <= 1114111 ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[ref] ?? m;
  });
}
var local = (n) => n.slice(n.indexOf(":") + 1);
function parseXml(text) {
  const issues = [];
  const top = [];
  const stack = [];
  const add = (n) => (stack.length ? stack[stack.length - 1].children : top).push(n);
  const lineOf = (at) => String(text.slice(0, at).split("\n").length);
  let i = 0;
  while (i < text.length) {
    const lt = text.indexOf("<", i);
    if (lt < 0 || lt > i) {
      const end = lt < 0 ? text.length : lt;
      add({ kind: "text", raw: text.slice(i, end) });
      i = end;
      continue;
    }
    const rawUntil = (marker) => {
      const e = text.indexOf(marker, i);
      const end = e < 0 ? text.length : e + marker.length;
      if (e < 0) issues.push({ code: "unclosed", where: `line ${lineOf(i)}`, message: `no ${marker} after ${text.slice(i, i + 9)}` });
      add({ kind: "raw", raw: text.slice(i, end) });
      i = end;
    };
    if (text.startsWith("<!--", i)) {
      rawUntil("-->");
      continue;
    }
    if (text.startsWith("<![CDATA[", i)) {
      rawUntil("]]>");
      continue;
    }
    if (text.startsWith("<?", i)) {
      rawUntil("?>");
      continue;
    }
    if (text.startsWith("<!", i)) {
      rawUntil(">");
      continue;
    }
    let j = i + 1, quote = "";
    for (; j < text.length; j++) {
      const c = text[j];
      if (quote) {
        if (c === quote) quote = "";
      } else if (c === '"' || c === "'") quote = c;
      else if (c === ">") break;
    }
    if (j >= text.length) {
      issues.push({ code: "unclosed", where: `line ${lineOf(i)}`, message: "a tag has no closing >" });
      add({ kind: "text", raw: text.slice(i) });
      break;
    }
    const tag = text.slice(i, j + 1);
    i = j + 1;
    if (tag[1] === "/") {
      const name2 = tag.slice(2, -1).trim();
      const at = stack.map((e) => e.name).lastIndexOf(name2);
      if (at < 0) {
        issues.push({ code: "strayEndTag", where: `line ${lineOf(i)}`, message: `end tag ${name2} closes nothing; kept as text` });
        add({ kind: "raw", raw: tag });
        continue;
      }
      while (stack.length - 1 > at) {
        const e = stack.pop();
        issues.push({ code: "unclosedElement", where: e.name, message: `${e.name} is not closed before ${name2}` });
        e.close = "";
      }
      stack.pop().close = tag;
      continue;
    }
    const name = /^<([^\s/>]+)/.exec(tag)?.[1] ?? "";
    const el = { kind: "element", name, open: tag, children: [] };
    add(el);
    if (!tag.endsWith("/>")) stack.push(el);
  }
  for (const e of stack) {
    issues.push({ code: "unclosedElement", where: e.name, message: `${e.name} is not closed at the end of the file` });
    e.close = "";
  }
  return { doc: { nodes: top }, issues };
}
var rootOf = (doc) => doc.nodes.find((n) => n.kind === "element");
var elements = (e, name) => e.children.filter((c) => c.kind === "element" && (name === void 0 || local(c.name) === name));
var child = (e, name) => e ? elements(e, name)[0] : void 0;
var itemsOf = (e, collection, item) => {
  const c = child(e, collection);
  return c ? elements(c, item) : [];
};
function textOf(e) {
  if (!e) return void 0;
  return e.children.map((c) => {
    if (c.kind === "text") return decodeText(c.raw);
    if (c.kind === "raw" && c.raw.startsWith("<![CDATA[")) return c.raw.slice(9, c.raw.endsWith("]]>") ? -3 : void 0);
    return "";
  }).join("");
}
var valueOf = (e, name) => textOf(child(e, name))?.trim();

// ../../../hesiod-checks-api/src/schedule/formats/mspdi/read.ts
var TASK_TYPE_CODES = {
  "0": "fixedUnitsPerTime",
  "1": "fixedDurationAndUnits",
  "2": "fixedUnits"
};
var LINK_TYPE_CODES = { "0": "FF", "1": "FS", "2": "SF", "3": "SS" };
var CONSTRAINT_TYPE_CODES = {
  "0": void 0,
  "1": "asLateAsPossible",
  "2": "startOn",
  "3": "finishOn",
  "4": "startOnOrAfter",
  "5": "startOnOrBefore",
  "6": "finishOnOrAfter",
  "7": "finishOnOrBefore"
};
var DAY_TYPES = { "1": "sun", "2": "mon", "3": "tue", "4": "wed", "5": "thu", "6": "fri", "7": "sat" };
var ELAPSED_FORMATS = /* @__PURE__ */ new Set(["4", "6", "8", "10", "12", "36", "38", "40", "42", "44"]);
var PERCENT_FORMATS = /* @__PURE__ */ new Set(["19", "20", "51", "52"]);
var OUTLINE_CODE_FIELDS = ["188744096", "188744098", "188744100", "188744102", "188744104", "188744106", "188744108", "188744110", "188744112", "188744114"];
var ID_ALIAS = "Activity ID";
var NO_RESOURCE = "-65535";
var READ_ELEMENTS = {
  Project: ["Name", "Title", "StartDate", "StatusDate", "BaselineForEarnedValue", "CalendarUID", "MinutesPerDay", "DefaultTaskType", "ExtendedAttributes", "OutlineCodes", "Calendars", "Tasks", "Resources", "Assignments"],
  Calendar: ["UID", "Name", "IsBaseCalendar", "BaseCalendarUID", "WeekDays", "Exceptions"],
  Task: [
    "UID",
    "Name",
    "Type",
    "IsNull",
    "WBS",
    "OutlineNumber",
    "OutlineLevel",
    "Duration",
    "DurationFormat",
    "Milestone",
    "Summary",
    "ExternalTask",
    "PercentComplete",
    "ActualStart",
    "ActualFinish",
    "RemainingDuration",
    "ConstraintType",
    "CalendarUID",
    "ConstraintDate",
    "Deadline",
    "PhysicalPercentComplete",
    "EarnedValueMethod",
    "PredecessorLink",
    "ExtendedAttribute",
    "OutlineCode",
    "Baseline"
  ],
  Resource: ["UID", "Name", "Type", "IsNull", "Code", "MaxUnits", "StandardRate", "CalendarUID", "IsCostResource", "Rates"],
  Assignment: ["UID", "TaskUID", "ResourceUID", "ActualCost", "ActualWork", "Cost", "RemainingCost", "RemainingWork", "Work"]
};
var cmp3 = (a2, b) => a2 < b ? -1 : a2 > b ? 1 : 0;
var byNum = (a2, b) => {
  const x = Number(a2), y = Number(b);
  return Number.isFinite(x) && Number.isFinite(y) && x !== y ? x - y : cmp3(a2, b);
};
function mspdiDay(v) {
  const d = (v ?? "").trim().slice(0, 10);
  return isDateString(d) ? d : void 0;
}
var addDays = (d, n) => new Date(Date.UTC(Number(d.slice(0, 4)), Number(d.slice(5, 7)) - 1, Number(d.slice(8, 10)) + n)).toISOString().slice(0, 10);
function mspdiFinishDay(v) {
  const d = mspdiDay(v);
  if (d === void 0) return void 0;
  return /^\d{4}-\d{2}-\d{2}T00:00(:00(\.0+)?)?$/.test((v ?? "").trim()) ? addDays(d, -1) : d;
}
function statusDay(v) {
  const d = mspdiDay(v);
  if (!d) return void 0;
  const t = (v ?? "").trim();
  return t.length === 10 || /T00:00(:00(\.0+)?)?$/.test(t) ? d : addDays(d, 1);
}
function durationHours(v) {
  const m = /^\s*(-)?P(?:(\d+(?:\.\d*)?)D)?(?:T(?:(\d+(?:\.\d*)?)H)?(?:(\d+(?:\.\d*)?)M)?(?:(\d+(?:\.\d*)?)S)?)?\s*$/.exec(v ?? "");
  if (!m || (v ?? "").trim() === "P" || /T\s*$/.test(v ?? "")) return void 0;
  const h = Number(m[2] ?? 0) * 24 + Number(m[3] ?? 0) + Number(m[4] ?? 0) / 60 + Number(m[5] ?? 0) / 3600;
  const r = Math.round(h * 1e9) / 1e9;
  return m[1] && r !== 0 ? -r : r;
}
function decimalToWhole(v) {
  const m = /^\s*([-+])?(\d*)(?:\.(\d*))?(?:[eE][-+]?\d+)?\s*$/.exec(v ?? "");
  if (!m || m[2] === "" && (m[3] ?? "") === "") return void 0;
  if (/[eE]/.test(v ?? "")) {
    const n2 = Math.round(Math.abs(Number(v)));
    return Number.isSafeInteger(n2) ? Number(v) < 0 && n2 !== 0 ? -n2 : n2 : void 0;
  }
  let n = Number(m[2] || "0");
  if (Number((m[3] ?? "0")[0] ?? "0") >= 5) n += 1;
  if (!Number.isSafeInteger(n)) return void 0;
  return m[1] === "-" && n !== 0 ? -n : n;
}
function currencyToCents(v) {
  const m = /^\s*([-+])?(\d*)(?:\.(\d*))?\s*$/.exec(v ?? "");
  if (!m || m[2] === "" && (m[3] ?? "") === "") return void 0;
  const frac = (m[3] ?? "").padEnd(3, "0");
  return decimalToWhole(`${m[1] ?? ""}${m[2] || "0"}${frac.slice(0, 2)}.${frac.slice(2)}`);
}
var num2 = (v) => {
  if (v === void 0 || v.trim() === "") return void 0;
  const n = Number(v);
  return Number.isFinite(n) ? n : void 0;
};
var flag = (v) => v === "1" || v === "true";
var minutes2 = (t) => {
  const m = /^\s*(\d{2}):(\d{2})(?::(\d{2}))?/.exec(t ?? "");
  return m ? Number(m[1]) * 60 + Number(m[2]) + Number(m[3] ?? 0) / 60 : void 0;
};
function workingHours(e) {
  if (!e) return void 0;
  let total = 0, any = false;
  for (const w of elements(e, "WorkingTime")) {
    const f = minutes2(valueOf(w, "FromTime")), t = minutes2(valueOf(w, "ToTime"));
    if (f === void 0 || t === void 0) continue;
    total += (t <= f ? t + 24 * 60 : t) - f;
    any = true;
  }
  return any ? Math.round(total / 60 * 1e6) / 1e6 : void 0;
}
function periodDays(from, to, limit = 3660) {
  const f = mspdiDay(from), t = mspdiFinishDay(to) ?? f;
  if (!f || !t || t < f) return f && t ? [f] : void 0;
  const out2 = [];
  for (let d = f; d <= t && out2.length <= limit; d = addDays(d, 1)) out2.push(d);
  return out2.length > limit ? void 0 : out2;
}
function plainException(x) {
  const type = valueOf(x, "Type");
  return (type === void 0 || type === "1" || type === "9") && (num2(valueOf(x, "Period")) ?? 1) === 1;
}
function readCalendarElement(c, issue2) {
  const uid = valueOf(c, "UID") ?? "";
  const w = `Calendar[${uid}]`;
  const baseUid = valueOf(c, "BaseCalendarUID");
  const isBaseText = valueOf(c, "IsBaseCalendar");
  const out2 = {
    uid,
    name: valueOf(c, "Name") ?? "",
    isBase: isBaseText === void 0 ? !baseUid || baseUid === "-1" : flag(isBaseText),
    days: {},
    exceptions: []
  };
  if (baseUid && baseUid !== "-1") out2.baseUid = baseUid;
  const byDate = /* @__PURE__ */ new Map();
  const addException = (days, working, name, times) => {
    const h = working ? workingHours(times) : void 0;
    if (h !== void 0 && h > 0) out2.exceptionHours = Math.max(out2.exceptionHours ?? 0, h);
    for (const date of days) {
      const e = { date, working };
      if (name) e.name = name;
      byDate.set(date, e);
    }
  };
  for (const d of itemsOf(c, "WeekDays", "WeekDay")) {
    const type = valueOf(d, "DayType") ?? "";
    const working = flag(valueOf(d, "DayWorking"));
    if (type === "0") {
      const tp = child(d, "TimePeriod");
      const days = periodDays(valueOf(tp, "FromDate"), valueOf(tp, "ToDate"));
      if (!days) {
        issue2("badException", `${w}.WeekDays`, "an exception day has no readable period; skipped");
        continue;
      }
      addException(days, working, void 0, child(d, "WorkingTimes"));
      continue;
    }
    const day = DAY_TYPES[type];
    if (!day) {
      issue2("unknownCode", `${w}.WeekDays`, `day type ${type || "(empty)"} is not known; skipped`);
      continue;
    }
    const hours = working ? workingHours(child(d, "WorkingTimes")) : void 0;
    out2.days[day] = hours === void 0 ? { working } : { working, hours };
  }
  for (const x of itemsOf(c, "Exceptions", "Exception")) {
    const name = valueOf(x, "Name");
    const tp = child(x, "TimePeriod");
    if (!plainException(x)) {
      issue2(
        "recurringException",
        `${w}.Exceptions[${name ?? valueOf(tp, "FromDate") ?? ""}]`,
        "a recurring exception is not read; only exceptions over a plain period are"
      );
      continue;
    }
    const days = periodDays(valueOf(tp, "FromDate"), valueOf(tp, "ToDate"));
    if (!days) {
      issue2("badException", `${w}.Exceptions[${name ?? ""}]`, "an exception has no readable period; skipped");
      continue;
    }
    addException(days, flag(valueOf(x, "DayWorking")), name, child(x, "WorkingTimes"));
  }
  if (child(c, "WorkWeeks")) issue2("workWeeksNotRead", `${w}.WorkWeeks`, "work weeks for date ranges are not read; the default week is used");
  out2.exceptions = [...byDate.values()].sort((a2, b) => cmp3(a2.date, b.date));
  return out2;
}
function resolveCalendars(reads, defaultHours, issue2) {
  const byUid = new Map(reads.map((r) => [r.uid, r]));
  const chain = (r) => {
    const out2 = [r];
    for (let at = r.baseUid; at !== void 0 && out2.length <= reads.length; ) {
      const b = byUid.get(at);
      if (!b || out2.includes(b)) break;
      out2.push(b);
      at = b.baseUid;
    }
    return out2;
  };
  const order = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  return reads.map((r) => {
    const w = `Calendar[${r.uid}]`;
    const ch = chain(r);
    const day = (d) => ch.map((x) => x.days[d]).find((x) => x !== void 0);
    const known = order.some((d) => day(d) !== void 0);
    if (!known) issue2("noWorkWeek", `${w}.WeekDays`, "the calendar names no work week; read as Monday to Friday");
    const workweek = known ? order.filter((d) => day(d)?.working) : order.slice(0, 5);
    const hours = workweek.map((d) => day(d)?.hours).filter((h) => h !== void 0 && h > 0);
    const listed = ch.map((x) => x.exceptionHours).find((x) => x !== void 0);
    let hoursPerDay = hours.length ? Math.max(...hours) : listed ?? defaultHours;
    if (!(hoursPerDay > 0 && hoursPerDay <= 24)) hoursPerDay = 8;
    const cal = {
      id: r.uid,
      name: r.name,
      scope: r.isBase ? "global" : "resource",
      workweek,
      hoursPerDay,
      exceptions: r.exceptions
    };
    if (r.baseUid !== void 0) {
      if (byUid.has(r.baseUid)) cal.baseCalendarId = r.baseUid;
      else issue2("unknownRef", `${w}.BaseCalendarUID`, `base calendar ${r.baseUid} is not in the file; dropped`);
    }
    return cal;
  });
}
var outlineLevel = (t) => {
  const l = num2(valueOf(t, "OutlineLevel"));
  if (l !== void 0 && Number.isInteger(l) && l >= 0) return l;
  const n = valueOf(t, "OutlineNumber");
  return n ? n.split(".").length : 1;
};
var taskKind = (t) => {
  if (valueOf(t, "UID") === "0" || outlineLevel(t) === 0) return "project";
  if (flag(valueOf(t, "IsNull"))) return "blank";
  if (flag(valueOf(t, "ExternalTask"))) return "external";
  if (flag(valueOf(t, "Summary"))) return "summary";
  return "activity";
};
var extendedValue = (t, fieldId) => fieldId === void 0 ? void 0 : valueOf(elements(t, "ExtendedAttribute").find((x) => valueOf(x, "FieldID") === fieldId), "Value");
var ownCode = (wbs, parentWbs, outlineNumber) => {
  if (wbs === void 0 || wbs === "") return outlineNumber?.split(".").pop() ?? "";
  if (parentWbs && wbs.startsWith(`${parentWbs}.`)) return wbs.slice(parentWbs.length + 1);
  return wbs;
};
function constraintOf(type, date) {
  if (type === void 0 || type === "") return void 0;
  if (!(type in CONSTRAINT_TYPE_CODES)) return null;
  const t = CONSTRAINT_TYPE_CODES[type];
  if (!t) return void 0;
  if (t === "asLateAsPossible") return { type: t };
  const d = t.startsWith("finish") ? mspdiFinishDay(date) : mspdiDay(date);
  return d ? { type: t, date: d } : null;
}
function percentFor(a2, physical) {
  if (a2.actualFinish) return 100;
  const round = (x) => Math.round(Math.min(100, Math.max(0, x)) * 100) / 100;
  if (a2.percentCompleteType === "physical") return round(physical ?? 0);
  if (!a2.actualStart) return 0;
  const rem = a2.remainingDuration ?? a2.originalDuration;
  return a2.originalDuration > 0 ? round((a2.originalDuration - rem) / a2.originalDuration * 100) : 0;
}
function hoursToDays(hours, hpd, where, issue2) {
  const d = hours / hpd;
  const whole = Math.round(d);
  if (Math.abs(d - whole) > 1e-6) issue2("partDay", where, `${hours} hours is ${Math.round(d * 1e4) / 1e4} days at ${hpd} hours a day; read as ${whole}`);
  return whole === 0 ? 0 : whole;
}
var units = (v) => {
  const h = durationHours(v);
  return h === void 0 ? 0 : Math.round(h * 1e6) / 1e6;
};
function readMspdi(text) {
  const parsed = parseXml(text);
  const doc = parsed.doc;
  const issues = [...parsed.issues];
  const issue2 = (code, where, message) => issues.push({ code, where, message });
  const keys = {
    calendars: {},
    wbs: {},
    activities: {},
    resources: {},
    costResources: {},
    assignments: {},
    expenses: {},
    codeTypes: {},
    baselines: {}
  };
  const unreadSets = {};
  const noteUnread = (kind2, e) => {
    const used = READ_ELEMENTS[kind2];
    for (const c of elements(e)) {
      const n = c.name.slice(c.name.indexOf(":") + 1);
      if (!used.includes(n)) (unreadSets[kind2] ??= /* @__PURE__ */ new Set()).add(n);
    }
  };
  const finish = (schedule2) => {
    const unread = {};
    for (const k of Object.keys(unreadSets).sort(cmp3)) unread[k] = [...unreadSets[k]].sort(cmp3);
    return { schedule: schedule2, doc, keys, unread, issues: issues.sort((a2, b) => cmp3(a2.where, b.where) || cmp3(a2.code, b.code) || cmp3(a2.message, b.message)) };
  };
  const root = rootOf(doc);
  if (!root || root.name.slice(root.name.indexOf(":") + 1) !== "Project") {
    issue2("noProject", "Project", "the file has no Project element");
    return finish();
  }
  noteUnread("Project", root);
  const projectId = valueOf(root, "Name") || valueOf(root, "Title") || "1";
  if (!valueOf(root, "Name")) issue2("noProjectName", "Project.Name", `the project has no name; its id is read as ${projectId}`);
  const projectName = valueOf(root, "Title") || projectId;
  const start = mspdiDay(valueOf(root, "StartDate"));
  if (!start) issue2("badDate", "Project.StartDate", "the project has no readable start");
  const minutesPerDay = num2(valueOf(root, "MinutesPerDay")) ?? 480;
  const defaultHours = minutesPerDay > 0 && minutesPerDay <= 1440 ? minutesPerDay / 60 : 8;
  const defaultTaskType = valueOf(root, "DefaultTaskType") ?? "0";
  const idField = valueOf(itemsOf(root, "ExtendedAttributes", "ExtendedAttribute").find((x) => valueOf(x, "Alias") === ID_ALIAS), "FieldID");
  if (idField) keys.idField = idField;
  const codeTypes = [];
  const codeFieldToType = /* @__PURE__ */ new Map();
  for (const oc of itemsOf(root, "OutlineCodes", "OutlineCode")) {
    const fid = valueOf(oc, "FieldID") ?? "";
    const slot = OUTLINE_CODE_FIELDS.indexOf(fid);
    if (slot < 0) {
      issue2("outlineCodeNotRead", `OutlineCode[${fid}]`, "only task outline codes 1 to 10 are read as activity codes");
      continue;
    }
    const id = String(slot + 1);
    const vals = itemsOf(oc, "Values", "Value");
    const valIds = new Set(vals.map((v) => valueOf(v, "ValueID") ?? ""));
    const t = {
      id,
      name: valueOf(oc, "Alias") || valueOf(oc, "FieldName") || `Outline Code${id}`,
      scope: "global",
      values: vals.map((v) => {
        const cv = { id: valueOf(v, "ValueID") ?? "", code: valueOf(v, "Value") ?? "", name: valueOf(v, "Description") ?? "" };
        const p = valueOf(v, "ParentValueID");
        if (p && p !== "0" && valIds.has(p) && p !== cv.id) cv.parentId = p;
        return cv;
      }).sort((a2, b) => byNum(a2.id, b.id))
    };
    codeTypes.push(t);
    codeFieldToType.set(fid, t);
    keys.codeTypes[id] = fid;
  }
  codeTypes.sort((a2, b) => byNum(a2.id, b.id));
  const calEls = itemsOf(root, "Calendars", "Calendar");
  const calReads = calEls.map((c) => {
    noteUnread("Calendar", c);
    return readCalendarElement(c, issue2);
  }).filter((r) => {
    if (r.uid === "") {
      issue2("emptyId", "Calendar", "a calendar has no UID; skipped");
      return false;
    }
    return true;
  }).sort((a2, b) => byNum(a2.uid, b.uid));
  const calendars = resolveCalendars(calReads, defaultHours, issue2);
  for (const c of calendars) keys.calendars[c.id] = c.id;
  const calById = new Map(calendars.map((c) => [c.id, c]));
  let defaultCalendarId = valueOf(root, "CalendarUID") ?? "";
  if (!calById.has(defaultCalendarId)) {
    const fallback = calendars.find((c) => c.scope === "global")?.id ?? "";
    issue2("unknownRef", "Project.CalendarUID", `default calendar ${defaultCalendarId || "(none)"} is not in the file; read as ${fallback || "(none)"}`);
    defaultCalendarId = fallback;
  }
  const taskEls = itemsOf(root, "Tasks", "Task");
  const wbs = [];
  const activities = [];
  const actByUid = /* @__PURE__ */ new Map();
  const actTaskEl = /* @__PURE__ */ new Map();
  const wbsWbsText = /* @__PURE__ */ new Map();
  const stack = [];
  const siblings = /* @__PURE__ */ new Map();
  let projectTask;
  const orphans = [];
  const baselineActs = /* @__PURE__ */ new Map();
  const idOf = (t, uid) => {
    const v = extendedValue(t, keys.idField);
    return v !== void 0 && v !== "" ? v : uid;
  };
  for (const t of taskEls) {
    const uid = valueOf(t, "UID") ?? "";
    const w = `Task[${uid}]`;
    noteUnread("Task", t);
    const kind2 = taskKind(t);
    if (uid === "") {
      issue2("emptyId", "Task", "a task has no UID; skipped");
      continue;
    }
    if (kind2 === "project") {
      projectTask = t;
      continue;
    }
    if (kind2 === "blank") continue;
    if (kind2 === "external") {
      issue2("externalTask", w, "an external task stands for another project's task; kept in the file only");
      continue;
    }
    const level = outlineLevel(t);
    while (stack.length && stack[stack.length - 1].level >= level) stack.pop();
    const parent = stack[stack.length - 1]?.node;
    const id = idOf(t, uid);
    if (kind2 === "summary") {
      if (id in keys.wbs) {
        issue2("duplicateId", w, `WBS id ${id} is used more than once; the later task is skipped`);
        continue;
      }
      const parentKey = parent?.id ?? "";
      const seq = (siblings.get(parentKey) ?? 0) + 1;
      siblings.set(parentKey, seq);
      const wbsText = valueOf(t, "WBS");
      const node = {
        id,
        code: ownCode(wbsText, parent ? wbsWbsText.get(parent.id) : void 0, valueOf(t, "OutlineNumber")),
        name: valueOf(t, "Name") ?? "",
        seq
      };
      if (parent) node.parentId = parent.id;
      wbsWbsText.set(id, wbsText);
      wbs.push(node);
      keys.wbs[id] = uid;
      stack.push({ level, node });
      if (elements(t, "PredecessorLink").length) issue2("summaryLink", w, "links on a summary task are not read; kept in the file only");
      continue;
    }
    if (id in keys.activities) {
      issue2("duplicateId", w, `activity ID ${id} is used more than once; the later task is skipped`);
      continue;
    }
    let calendarId = valueOf(t, "CalendarUID") ?? "";
    if (calendarId === "" || calendarId === "-1") calendarId = defaultCalendarId;
    else if (!calById.has(calendarId)) {
      issue2("unknownRef", `${w}.CalendarUID`, `calendar ${calendarId} is not in the file; read as the project calendar`);
      calendarId = defaultCalendarId;
    } else if (calById.get(calendarId).scope === "resource") {
      issue2("resourceCalendarOnTask", `${w}.CalendarUID`, `calendar ${calendarId} is a resource calendar; read as the project calendar`);
      calendarId = defaultCalendarId;
    }
    const hpd = calById.get(calendarId)?.hoursPerDay ?? defaultHours;
    const milestone = flag(valueOf(t, "Milestone"));
    const type = milestone ? "finishMilestone" : "task";
    const typeCode = valueOf(t, "Type") ?? defaultTaskType;
    let durationType = TASK_TYPE_CODES[typeCode];
    if (!durationType) {
      issue2("unknownCode", `${w}.Type`, `task type ${typeCode} is not known; read as fixed duration`);
      durationType = "fixedDurationAndUnits";
    }
    const fmt = valueOf(t, "DurationFormat");
    if (fmt && ELAPSED_FORMATS.has(fmt)) issue2("elapsedDuration", `${w}.DurationFormat`, "an elapsed duration is read as working time");
    const durText = valueOf(t, "Duration");
    const durHours = durationHours(durText);
    if (durText !== void 0 && durHours === void 0) issue2("badDuration", `${w}.Duration`, `duration ${durText} is not readable; read as 0`);
    const original = milestone ? 0 : hoursToDays(Math.max(0, durHours ?? 0), hpd, `${w}.Duration`, issue2);
    const a2 = {
      id,
      name: valueOf(t, "Name") ?? "",
      wbsId: parent?.id ?? "",
      calendarId,
      type,
      durationType,
      percentCompleteType: valueOf(t, "EarnedValueMethod") === "1" ? "physical" : "duration",
      originalDuration: original,
      percentComplete: 0
    };
    const actualStart = mspdiDay(valueOf(t, "ActualStart"));
    const actualFinish = mspdiFinishDay(valueOf(t, "ActualFinish"));
    const remText = valueOf(t, "RemainingDuration");
    if (remText !== void 0) {
      const rh = durationHours(remText);
      a2.remainingDuration = actualFinish || milestone ? 0 : hoursToDays(Math.max(0, rh ?? 0), hpd, `${w}.RemainingDuration`, issue2);
    }
    if (actualStart) a2.actualStart = actualStart;
    if (actualFinish) {
      a2.actualFinish = actualFinish;
      if (!actualStart) {
        a2.actualStart = actualFinish;
        issue2("finishWithoutStart", `${w}.ActualStart`, "an actual finish with no actual start; the start is read as the finish day");
      }
    }
    a2.percentComplete = percentFor(a2, num2(valueOf(t, "PhysicalPercentComplete")));
    const c1 = constraintOf(valueOf(t, "ConstraintType"), valueOf(t, "ConstraintDate"));
    if (c1 === null) issue2("badConstraint", `${w}.ConstraintType`, "the constraint has an unknown type or no readable date; dropped");
    if (c1) a2.constraint = c1;
    const dlText = valueOf(t, "Deadline");
    const deadline = mspdiFinishDay(dlText);
    if (deadline) a2.deadline = deadline;
    else if (dlText !== void 0 && dlText !== "" && !/^NA$/i.test(dlText)) issue2("badDeadline", `${w}.Deadline`, `deadline ${dlText} is not a readable date; dropped`);
    for (const x of readTaskBaselines(t, hpd, w, issue2, milestone)) {
      const list = baselineActs.get(x.number) ?? [];
      list.push({ id, start: x.start, finish: x.finish, duration: x.duration });
      baselineActs.set(x.number, list);
    }
    activities.push(a2);
    actByUid.set(uid, a2);
    actTaskEl.set(a2, t);
    keys.activities[id] = uid;
    if (!parent) orphans.push(a2);
  }
  if (orphans.length) {
    const pid = projectTask ? idOf(projectTask, "0") : "0";
    const id = pid in keys.wbs ? `${pid}-project` : pid;
    wbs.unshift({ id, code: projectId, name: projectTask ? valueOf(projectTask, "Name") || projectName : projectName, seq: 0 });
    for (const a2 of orphans) a2.wbsId = id;
    keys.projectNode = id;
    if (projectTask) keys.wbs[id] = valueOf(projectTask, "UID") ?? "0";
  }
  const relationships = [];
  for (const [succ, t] of actTaskEl) {
    for (const l of elements(t, "PredecessorLink")) {
      const predUid = valueOf(l, "PredecessorUID") ?? "";
      const w = `Task[${keys.activities[succ.id]}].PredecessorLink[${predUid}]`;
      const pred = actByUid.get(predUid);
      if (flag(valueOf(l, "CrossProject")) || !pred) {
        issue2("externalLink", w, "the link reaches a task that is not an activity of this project; kept in the file only");
        continue;
      }
      const tc = valueOf(l, "Type") ?? "1";
      const type = LINK_TYPE_CODES[tc];
      if (!type) {
        issue2("unknownCode", `${w}.Type`, `link type ${tc} is not known; skipped`);
        continue;
      }
      const fmt = valueOf(l, "LagFormat") ?? "7";
      let lag = 0;
      const raw = num2(valueOf(l, "LinkLag")) ?? 0;
      if (PERCENT_FORMATS.has(fmt)) {
        if (raw !== 0) issue2("percentLag", `${w}.LagFormat`, "a lag given as a percent of duration is not read; read as 0");
      } else {
        const hpd = ELAPSED_FORMATS.has(fmt) ? 24 : calById.get(succ.calendarId)?.hoursPerDay ?? defaultHours;
        if (ELAPSED_FORMATS.has(fmt)) issue2("elapsedLag", `${w}.LagFormat`, "an elapsed lag is counted at 24 hours a day of working time");
        lag = hoursToDays(raw / 600, hpd, `${w}.LinkLag`, issue2);
      }
      relationships.push({ predId: pred.id, succId: succ.id, type, lag });
    }
  }
  relationships.sort((a2, b) => cmp3(a2.predId, b.predId) || cmp3(a2.succId, b.succId) || cmp3(a2.type, b.type));
  const resEls = itemsOf(root, "Resources", "Resource");
  const resources = [];
  const resByUid = /* @__PURE__ */ new Map();
  const costNameByUid = /* @__PURE__ */ new Map();
  for (const r of resEls) {
    const uid = valueOf(r, "UID") ?? "";
    const w = `Resource[${uid}]`;
    noteUnread("Resource", r);
    if (uid === "") {
      issue2("emptyId", "Resource", "a resource has no UID; skipped");
      continue;
    }
    const name = valueOf(r, "Name") ?? "";
    if (flag(valueOf(r, "IsNull")) || uid === "0" && name === "") continue;
    if (flag(valueOf(r, "IsCostResource")) || valueOf(r, "Type") === "2") {
      costNameByUid.set(uid, name);
      if (!(name in keys.costResources)) keys.costResources[name] = uid;
      continue;
    }
    const id = valueOf(r, "Code") || uid;
    if (id in keys.resources) {
      issue2("duplicateId", `${w}.Code`, `resource ID ${id} is used more than once; the later resource is skipped`);
      continue;
    }
    const typeCode = valueOf(r, "Type") ?? "1";
    if (typeCode !== "0" && typeCode !== "1") issue2("unknownCode", `${w}.Type`, `resource type ${typeCode} is not known; read as labor`);
    let calendarId = valueOf(r, "CalendarUID");
    if (calendarId === "-1" || calendarId === "") calendarId = void 0;
    if (calendarId !== void 0 && !calById.has(calendarId)) {
      issue2("unknownRef", `${w}.CalendarUID`, `calendar ${calendarId} is not in the file; dropped`);
      calendarId = void 0;
    }
    if (calendarId !== void 0 && calById.get(calendarId).scope === "project") calendarId = void 0;
    const hpd = calById.get(calendarId ?? defaultCalendarId)?.hoursPerDay ?? defaultHours;
    const rateEls = itemsOf(r, "Rates", "Rate").filter((x) => (valueOf(x, "RateTable") ?? "0") === "0");
    let rates = rateEls.flatMap((x) => {
      const effectiveDate = mspdiDay(valueOf(x, "RatesFrom"));
      const sr = valueOf(x, "StandardRate");
      const centsPerUnit = sr === void 0 ? 0 : currencyToCents(sr);
      if (!effectiveDate || centsPerUnit === void 0) {
        issue2("badRate", `${w}.Rates`, "a rate has no readable start or price; skipped");
        return [];
      }
      return [{ effectiveDate, centsPerUnit }];
    });
    if (!child(r, "Rates")) {
      const sr = currencyToCents(valueOf(r, "StandardRate"));
      if (sr !== void 0 && sr !== 0 && start) rates = [{ effectiveDate: start, centsPerUnit: sr }];
    }
    const seen = /* @__PURE__ */ new Set();
    rates = rates.sort((a2, b) => cmp3(a2.effectiveDate, b.effectiveDate)).filter((x) => {
      if (seen.has(x.effectiveDate)) {
        issue2("duplicateRate", `${w}.Rates`, `two rates start on ${x.effectiveDate}; the later is skipped`);
        return false;
      }
      seen.add(x.effectiveDate);
      return true;
    });
    const maxUnits = num2(valueOf(r, "MaxUnits")) ?? 1;
    const res = {
      id,
      name,
      type: typeCode === "0" ? "material" : "labor",
      unitsPerDay: Math.round(maxUnits * hpd * 1e6) / 1e6,
      rates
    };
    if (calendarId !== void 0) res.calendarId = calendarId;
    resources.push(res);
    resByUid.set(uid, res);
    keys.resources[id] = uid;
  }
  resources.sort((a2, b) => cmp3(a2.id, b.id));
  const assignments = [];
  const expenses = [];
  const cents = (v, where) => {
    if (v === void 0 || v === "") return 0;
    const c = decimalToWhole(v);
    if (c === void 0) {
      issue2("badNumber", where, `${v} is not a number; read as 0`);
      return 0;
    }
    return c;
  };
  for (const x of itemsOf(root, "Assignments", "Assignment")) {
    const uid = valueOf(x, "UID") ?? "";
    const w = `Assignment[${uid}]`;
    noteUnread("Assignment", x);
    const ruid = valueOf(x, "ResourceUID") ?? "";
    const act2 = actByUid.get(valueOf(x, "TaskUID") ?? "");
    if (ruid === NO_RESOURCE) continue;
    const res = resByUid.get(ruid);
    const costName = costNameByUid.get(ruid);
    if (uid === "" || !act2 || !res && costName === void 0) {
      issue2("unreadAssignment", w, "the assignment names no activity or resource the model holds; kept in the file only");
      continue;
    }
    const money = {
      budgetedCost: cents(valueOf(x, "Cost"), `${w}.Cost`),
      actualCost: cents(valueOf(x, "ActualCost"), `${w}.ActualCost`),
      remainingCost: cents(valueOf(x, "RemainingCost"), `${w}.RemainingCost`)
    };
    if (res) {
      assignments.push({
        id: uid,
        activityId: act2.id,
        resourceId: res.id,
        budgetedUnits: units(valueOf(x, "Work")),
        actualUnits: units(valueOf(x, "ActualWork")),
        remainingUnits: units(valueOf(x, "RemainingWork")),
        ...money
      });
      keys.assignments[uid] = uid;
    } else {
      expenses.push({ id: uid, activityId: act2.id, name: costName, ...money });
      keys.expenses[uid] = uid;
    }
  }
  assignments.sort((a2, b) => byNum(a2.id, b.id));
  expenses.sort((a2, b) => byNum(a2.id, b.id));
  const codeAssignments = [...actTaskEl].flatMap(([a2, t]) => elements(t, "OutlineCode").flatMap((oc) => {
    const fid = valueOf(oc, "FieldID") ?? "";
    const type = codeFieldToType.get(fid);
    const vid = valueOf(oc, "ValueID") ?? "";
    if (!type || !type.values.some((v) => v.id === vid)) {
      issue2("unreadCodeAssignment", `Task[${keys.activities[a2.id]}].OutlineCode[${fid}]`, "the outline code names no code type or value the model holds; kept in the file only");
      return [];
    }
    return [{ activityId: a2.id, codeTypeId: type.id, valueId: vid }];
  })).sort((a2, b) => cmp3(a2.activityId, b.activityId) || byNum(a2.codeTypeId, b.codeTypeId) || cmp3(a2.valueId, b.valueId));
  activities.sort((a2, b) => cmp3(a2.id, b.id));
  const schedule = {
    project: {
      id: projectId,
      name: projectName,
      start: start ?? "",
      defaultCalendarId,
      lagCalendar: "successor",
      progressMode: "retainedLogic"
    },
    calendars,
    wbs,
    activities,
    relationships,
    resources,
    assignments,
    costAccounts: [],
    expenses,
    codeTypes,
    codeAssignments
  };
  const dataDate = statusDay(valueOf(root, "StatusDate"));
  if (dataDate) schedule.project.dataDate = dataDate;
  const baselines = [...baselineActs].sort((x, y) => x[0] - y[0]).map(([n, list]) => ({
    id: String(n),
    name: baselineName(n),
    activities: list.sort((x, y) => cmp3(x.id, y.id))
  }));
  for (const b of baselines) keys.baselines[b.id] = b.id;
  if (baselines.length) schedule.baselines = baselines;
  const ev = valueOf(root, "BaselineForEarnedValue");
  const evId = ev === void 0 || ev === "" ? "0" : ev;
  if (evId in keys.baselines) schedule.baselineChoice = { project: evId };
  else if (ev !== void 0 && ev !== "" && baselines.length) issue2("unknownRef", "Project.BaselineForEarnedValue", `baseline ${ev} holds no task dates; the project baseline is read as none`);
  return finish(schedule);
}
var baselineName = (n) => n === 0 ? "Baseline" : `Baseline${n}`;
function readTaskBaselines(t, hpd, where, issue2, milestone) {
  const out2 = [];
  const seen = /* @__PURE__ */ new Set();
  for (const b of elements(t, "Baseline")) {
    const text = valueOf(b, "Number") ?? "";
    const w = `${where}.Baseline[${text}]`;
    const n = /^(?:[0-9]|10)$/.test(text) ? Number(text) : NaN;
    if (Number.isNaN(n)) {
      issue2("baselineNumber", w, `baseline number ${text || "(none)"} is not 0 to 10; kept in the file only`);
      continue;
    }
    if (flag(valueOf(b, "Interim"))) {
      issue2("interimPlan", w, "an interim plan is not a baseline; kept in the file only");
      continue;
    }
    if (seen.has(n)) {
      issue2("duplicateBaseline", w, `the task holds baseline ${n} more than once; the later is kept in the file only`);
      continue;
    }
    const start = mspdiDay(valueOf(b, "Start"));
    let finish = mspdiFinishDay(valueOf(b, "Finish"));
    if (!start || !finish) {
      issue2("baselineDates", w, "the baseline has no readable start or finish; kept in the file only");
      continue;
    }
    if (finish < start) finish = start;
    seen.add(n);
    const h = durationHours(valueOf(b, "Duration"));
    const duration = milestone ? 0 : hoursToDays(Math.max(0, h ?? 0), hpd, `${w}.Duration`, issue2);
    out2.push({ number: n, start, finish, duration });
  }
  return out2.sort((x, y) => x.number - y.number);
}

// ../../../hesiod-checks-api/src/schedule/formats/p6xml/read.ts
var ACTIVITY_TYPES2 = {
  "Task Dependent": "task",
  "Resource Dependent": "resourceDependent",
  "Start Milestone": "startMilestone",
  "Finish Milestone": "finishMilestone",
  "Level of Effort": "levelOfEffort",
  "WBS Summary": "wbsSummary"
};
var DURATION_TYPES2 = {
  "Fixed Duration and Units/Time": "fixedDurationAndUnitsPerTime",
  "Fixed Duration and Units": "fixedDurationAndUnits",
  "Fixed Units": "fixedUnits",
  "Fixed Units/Time": "fixedUnitsPerTime"
};
var PERCENT_TYPES = { Duration: "duration", Units: "units", Physical: "physical" };
var RELATIONSHIP_TYPES2 = {
  "Finish to Start": "FS",
  "Start to Start": "SS",
  "Finish to Finish": "FF",
  "Start to Finish": "SF"
};
var CONSTRAINT_TYPES2 = {
  "Start On or After": "startOnOrAfter",
  "Start On or Before": "startOnOrBefore",
  "Finish On or After": "finishOnOrAfter",
  "Finish On or Before": "finishOnOrBefore",
  "Start On": "startOn",
  "Finish On": "finishOn",
  "Mandatory Start": "mandatoryStart",
  "Mandatory Finish": "mandatoryFinish",
  "As Late As Possible": "asLateAsPossible"
};
var RESOURCE_TYPES2 = { Labor: "labor", Nonlabor: "nonlabor", Material: "material" };
var CALENDAR_TYPES = { Global: "global", Project: "project", Resource: "resource" };
var LAG_CALENDARS2 = {
  "Successor Activity Calendar": "successor",
  "Predecessor Activity Calendar": "predecessor",
  "24 Hour Calendar": "twentyFourHour",
  "Project Default Calendar": "projectDefault"
};
var PROGRESS_MODES2 = {
  "Retained Logic": "retainedLogic",
  "Progress Override": "progressOverride",
  "Actual Dates": "actualDates"
};
var DAY_NAMES = [
  ["Sunday", "sun"],
  ["Monday", "mon"],
  ["Tuesday", "tue"],
  ["Wednesday", "wed"],
  ["Thursday", "thu"],
  ["Friday", "fri"],
  ["Saturday", "sat"]
];
var ACCRUAL_NAMES = { "Start of Activity": "start", "End of Activity": "end", "Uniform Over Activity": "uniform" };
var RATE_TYPE_NAMES = {
  "Price / Unit": 1,
  "Price / Unit 2": 2,
  "Price / Unit 3": 3,
  "Price / Unit 4": 4,
  "Price / Unit 5": 5
};
var EXTRA_PRICE_ELEMENTS = EXTRA_PRICES.map((f, i) => [f, `PricePerUnit${i + 2}`]);
var CURVE_VALUE_ELEMENTS = Array.from({ length: CURVE_POINTS }, (_, i) => `Value${i * 5}`);
var PROJECT_RECORDS = ["WBS", "Activity", "Relationship", "ResourceAssignment", "ActivityExpense"];
var READ_ELEMENTS2 = {
  Project: [
    "ActivityDefaultCalendarObjectId",
    "CurrentBaselineProjectObjectId",
    "DataDate",
    "Id",
    "MustFinishByDate",
    "Name",
    "ObjectId",
    "PlannedStartDate",
    "RelationshipLagCalendar",
    "WBSObjectId",
    "Calendar",
    "WBS",
    "ActivityCodeType",
    "ActivityCode",
    "Activity",
    "ResourceAssignment",
    "ActivityExpense",
    "Relationship",
    "ScheduleOptions"
  ],
  ScheduleOptions: ["OutOfSequenceScheduleType", "ProjectObjectId", "RelationshipLagCalendar"],
  Calendar: ["BaseCalendarObjectId", "HoursPerDay", "IsDefault", "Name", "ObjectId", "ProjectObjectId", "Type", "StandardWorkWeek", "HolidayOrExceptions"],
  WBS: ["Code", "Name", "ObjectId", "ParentObjectId", "ProjectObjectId", "SequenceNumber"],
  Activity: [
    "ActualFinishDate",
    "ActualLaborUnits",
    "ActualNonLaborUnits",
    "ActualStartDate",
    "CalendarObjectId",
    "DurationType",
    "Id",
    "Name",
    "ObjectId",
    "PercentCompleteType",
    "PhysicalPercentComplete",
    "PlannedDuration",
    "PrimaryConstraintDate",
    "PrimaryConstraintType",
    "ProjectObjectId",
    "RemainingDuration",
    "RemainingLaborUnits",
    "RemainingNonLaborUnits",
    "ResumeDate",
    "SecondaryConstraintDate",
    "SecondaryConstraintType",
    "Status",
    "SuspendDate",
    "Type",
    "UnitsPercentComplete",
    "WBSObjectId",
    "Code"
  ],
  Relationship: ["Lag", "ObjectId", "PredecessorActivityObjectId", "PredecessorProjectObjectId", "SuccessorActivityObjectId", "SuccessorProjectObjectId", "Type"],
  Resource: ["CalendarObjectId", "DefaultUnitsPerTime", "Id", "MaxUnitsPerTime", "Name", "ObjectId", "ResourceType"],
  Role: ["Id", "Name", "ObjectId", "ParentObjectId"],
  ResourceCurve: ["Name", "ObjectId", "Values"],
  ResourceRate: ["EffectiveDate", "ObjectId", "PricePerUnit", "PricePerUnit2", "PricePerUnit3", "PricePerUnit4", "PricePerUnit5", "ResourceObjectId"],
  CostAccount: ["Id", "Name", "ObjectId", "ParentObjectId"],
  ResourceAssignment: [
    "ActivityObjectId",
    "ActualCost",
    "ActualOvertimeCost",
    "ActualOvertimeUnits",
    "ActualRegularCost",
    "ActualRegularUnits",
    "ActualUnits",
    "CostAccountObjectId",
    "DrivingActivityDatesFlag",
    "IsCostUnitsLinked",
    "ObjectId",
    "PlannedCost",
    "PlannedUnits",
    "ProjectObjectId",
    "RateType",
    "RemainingCost",
    "RemainingUnits",
    "ResourceCurveObjectId",
    "ResourceObjectId",
    "RoleObjectId"
  ],
  ActivityExpense: ["AccrualType", "ActivityObjectId", "ActualCost", "CostAccountObjectId", "ExpenseItem", "ObjectId", "PlannedCost", "ProjectObjectId", "RemainingCost"],
  ActivityCodeType: ["EPSObjectId", "Name", "ObjectId", "ProjectObjectId", "Scope"],
  ActivityCode: ["CodeTypeObjectId", "CodeValue", "Description", "ObjectId", "ParentObjectId"],
  BaselineProject: ["Activity", "DataDate", "Id", "Name", "ObjectId", "OriginalProjectObjectId"],
  BaselineActivity: [
    "CalendarObjectId",
    "FinishDate",
    "Id",
    "ObjectId",
    "PlannedDuration",
    "PlannedFinishDate",
    "PlannedStartDate",
    "StartDate",
    "Type"
  ]
};
var cmp4 = (a2, b) => a2 < b ? -1 : a2 > b ? 1 : 0;
var byNum2 = (a2, b) => {
  const x = Number(a2), y = Number(b);
  return Number.isFinite(x) && Number.isFinite(y) && x !== y ? x - y : cmp4(a2, b);
};
var localName = (n) => n.slice(n.indexOf(":") + 1);
var p6Day = mspdiDay;
var p6FinishDay = mspdiFinishDay;
var minutes3 = (t) => {
  const m = /^\s*(\d{2}):(\d{2})(?::(\d{2}))?/.exec(t ?? "");
  return m ? Number(m[1]) * 60 + Number(m[2]) + Number(m[3] ?? 0) / 60 : void 0;
};
function workSpan(w) {
  const f = minutes3(valueOf(w, "Start")), t = minutes3(valueOf(w, "Finish"));
  if (f === void 0 || t === void 0) return void 0;
  return [f, t + 1];
}
function exceptionWorks(x) {
  const spans = elements(x, "WorkTime").map(workSpan);
  if (spans.length === 1 && (!spans[0] || spans[0][0] === 0 && spans[0][1] === 1440)) return false;
  return spans.some((s) => s !== void 0 && s[1] > s[0]);
}
var dayHours = (e) => {
  const total = elements(e, "WorkTime").map(workSpan).reduce((t, s) => t + (s && s[1] > s[0] ? s[1] - s[0] : 0), 0);
  return Math.round(total / 60 * 1e6) / 1e6;
};
function readWeek(c, issue2, where) {
  const week = child(c, "StandardWorkWeek");
  if (!week) return {};
  const days = /* @__PURE__ */ new Map();
  for (const h of elements(week, "StandardWorkHours")) {
    const name = valueOf(h, "DayOfWeek") ?? "";
    const k = Number(name);
    const day = DAY_NAMES.find(([n]) => n === name)?.[1] ?? (Number.isInteger(k) && k >= 1 && k <= 7 ? DAY_NAMES[k - 1][1] : void 0);
    if (!day) {
      issue2("unknownCode", `${where}.StandardWorkWeek`, `day ${name || "(empty)"} is not known; skipped`);
      continue;
    }
    days.set(day, dayHours(h));
  }
  if (days.size === 0) return {};
  const order = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  const workweek = order.filter((d) => days.has(d) ? days.get(d) > 0 : d !== "sat" && d !== "sun");
  const hours = [...days.values()].filter((h) => h > 0);
  return { workweek, longest: hours.length ? Math.max(...hours) : void 0 };
}
function readExceptions(c, issue2, where) {
  const byDate = /* @__PURE__ */ new Map();
  const list = child(c, "HolidayOrExceptions");
  for (const x of list ? elements(list, "HolidayOrException") : []) {
    const date = p6Day(valueOf(x, "Date"));
    if (!date) {
      issue2("badException", `${where}.HolidayOrExceptions`, "an exception has no readable date; skipped");
      continue;
    }
    byDate.set(date, { date, working: exceptionWorks(x) });
  }
  return [...byDate.values()].sort((a2, b) => cmp4(a2.date, b.date));
}
var calendarHours = (c, week) => {
  const h = num2(valueOf(c, "HoursPerDay"));
  if (h !== void 0 && h > 0 && h <= 24) return h;
  return week.longest !== void 0 && week.longest > 0 && week.longest <= 24 ? week.longest : 8;
};
function constraintOf2(type, date) {
  if (type === void 0 || type === "" || type === "<None>" || type === "None") return void 0;
  const t = CONSTRAINT_TYPES2[type];
  if (!t) return null;
  if (t === "asLateAsPossible") return { type: t };
  const finishSide = t === "finishOnOrAfter" || t === "finishOnOrBefore" || t === "finishOn" || t === "mandatoryFinish";
  const d = finishSide ? p6FinishDay(date) : p6Day(date);
  return d ? { type: t, date: d } : null;
}
function percentOf2(a2, physical, units2, actualWork, remainingWork) {
  if (a2.actualFinish) return 100;
  const round = (x) => Math.round(Math.min(100, Math.max(0, x)) * 100) / 100;
  if (a2.percentCompleteType === "physical") return round((physical ?? 0) * 100);
  if (!a2.actualStart) return 0;
  if (a2.percentCompleteType === "units") {
    if (units2 !== void 0) return round(units2 * 100);
    return actualWork + remainingWork > 0 ? round(actualWork / (actualWork + remainingWork) * 100) : 0;
  }
  const rem = a2.remainingDuration ?? a2.originalDuration;
  return a2.originalDuration > 0 ? round((a2.originalDuration - rem) / a2.originalDuration * 100) : 0;
}
function pickProject(root, want) {
  const projects = elements(root, "Project");
  const p = want === void 0 ? projects[0] : projects.find((x) => valueOf(x, "Id") === want || valueOf(x, "ObjectId") === want);
  return { projects, project: p };
}
function scheduleOptionsOf(root, project2) {
  const pid = valueOf(project2, "ObjectId");
  return child(project2, "ScheduleOptions") ?? elements(root, "ScheduleOptions").find((o) => valueOf(o, "ProjectObjectId") === pid);
}
function projectNodeId(project2, wbsIds) {
  const base = valueOf(project2, "WBSObjectId") || valueOf(project2, "ObjectId") || "0";
  return wbsIds.has(base) ? `${base}-project` : base;
}
var calendarInProject = (c, pid) => {
  const t = valueOf(c, "Type");
  return t !== "Project" || valueOf(c, "ProjectObjectId") === pid || valueOf(c, "ProjectObjectId") === void 0;
};
var codeScopeOf = (text) => text === "Project" ? "project" : text === "EPS" ? "eps" : "global";
var codeTypeInProject = (t, pid) => valueOf(t, "Scope") !== "Project" || valueOf(t, "ProjectObjectId") === pid;
function readP6Xml(text, options = {}) {
  const parsed = parseXml(text);
  const doc = parsed.doc;
  const issues = [...parsed.issues];
  const issue2 = (code2, where, message) => issues.push({ code: code2, where, message });
  const keys = {
    project: "",
    projectNode: "",
    calendars: {},
    wbs: {},
    activities: {},
    resources: {},
    roles: {},
    curves: {},
    assignments: {},
    expenses: {},
    costAccounts: {},
    codeTypes: {},
    codeValues: {},
    baselines: {}
  };
  const unreadSets = {};
  const noteUnread = (kind2, e) => {
    const used = READ_ELEMENTS2[kind2];
    for (const c of elements(e)) {
      const n = localName(c.name);
      if (!used.includes(n)) (unreadSets[kind2] ??= /* @__PURE__ */ new Set()).add(n);
    }
  };
  const finish = (schedule2) => {
    const unread = {};
    for (const k of Object.keys(unreadSets).sort(cmp4)) unread[k] = [...unreadSets[k]].sort(cmp4);
    return { schedule: schedule2, doc, keys, unread, issues: issues.sort((a2, b) => cmp4(a2.where, b.where) || cmp4(a2.code, b.code) || cmp4(a2.message, b.message)) };
  };
  const root = rootOf(doc);
  const rootName = root ? localName(root.name) : "";
  if (!root || rootName !== "APIBusinessObjects" && rootName !== "BusinessObjects") {
    issue2("noRoot", "APIBusinessObjects", "the file has no APIBusinessObjects element");
    return finish();
  }
  const { projects, project: project2 } = pickProject(root, options.project);
  if (!project2) {
    issue2("noProject", "Project", options.project === void 0 ? "the file holds no project" : `the file holds no project ${options.project}`);
    return finish();
  }
  noteUnread("Project", project2);
  const pid = valueOf(project2, "ObjectId") ?? "";
  keys.project = pid;
  const pw = `Project[${pid}]`;
  if (projects.length > 1) issue2("otherProjects", "Project", `the file holds ${projects.length} projects; ${valueOf(project2, "Id") ?? pid} is read and the rest are kept as written`);
  for (const name of PROJECT_RECORDS) {
    const n = elements(root, name).length;
    if (n) issue2("outsideProject", name, `${n} ${name} record(s) sit outside any project; kept in the file only`);
  }
  const currentBaseline = valueOf(project2, "CurrentBaselineProjectObjectId") || void 0;
  const baseEls = elements(root, "BaselineProject");
  const mineEls = baseEls.filter((b) => valueOf(b, "OriginalProjectObjectId") === pid || currentBaseline !== void 0 && valueOf(b, "ObjectId") === currentBaseline);
  if (baseEls.length > mineEls.length)
    issue2("baselineProjects", "BaselineProject", `${baseEls.length - mineEls.length} baseline project(s) belong to no project read; kept as written`);
  const calEls = [...elements(root, "Calendar").filter((c) => calendarInProject(c, pid)), ...elements(project2, "Calendar")];
  const calendars = [];
  const isDefault = /* @__PURE__ */ new Set();
  for (const c of calEls) {
    noteUnread("Calendar", c);
    const id = valueOf(c, "ObjectId") ?? "";
    const w = `Calendar[${id}]`;
    if (id === "") {
      issue2("emptyId", "Calendar", "a calendar has no ObjectId; skipped");
      continue;
    }
    if (id in keys.calendars) {
      issue2("duplicateId", w, `calendar ${id} is listed more than once; the later one is skipped`);
      continue;
    }
    const t = valueOf(c, "Type");
    let scope = t === void 0 || t === "" ? "global" : CALENDAR_TYPES[t];
    if (!scope) {
      issue2("unknownCode", `${w}.Type`, `calendar type ${t} is not known; read as global`);
      scope = "global";
    }
    const week = readWeek(c, issue2, w);
    if (!week.workweek) issue2("noWorkWeek", `${w}.StandardWorkWeek`, "the calendar names no work week; read as Monday to Friday");
    const cal = {
      id,
      name: valueOf(c, "Name") ?? "",
      scope,
      workweek: week.workweek ?? ["mon", "tue", "wed", "thu", "fri"],
      hoursPerDay: calendarHours(c, week),
      exceptions: readExceptions(c, issue2, w)
    };
    const base = valueOf(c, "BaseCalendarObjectId");
    if (base) cal.baseCalendarId = base;
    if (flag(valueOf(c, "IsDefault"))) isDefault.add(id);
    calendars.push(cal);
    keys.calendars[id] = id;
  }
  for (const c of calendars) {
    if (c.baseCalendarId !== void 0 && !(c.baseCalendarId in keys.calendars)) {
      issue2("unknownRef", `Calendar[${c.id}].BaseCalendarObjectId`, `base calendar ${c.baseCalendarId} is not in the file; dropped`);
      delete c.baseCalendarId;
    }
  }
  calendars.sort((a2, b) => byNum2(a2.id, b.id));
  const calById = new Map(calendars.map((c) => [c.id, c]));
  let defaultCalendarId = valueOf(project2, "ActivityDefaultCalendarObjectId") ?? "";
  if (!calById.has(defaultCalendarId) || calById.get(defaultCalendarId).scope === "resource") {
    const fallback = calendars.find((c) => isDefault.has(c.id) && c.scope !== "resource")?.id ?? calendars.find((c) => c.scope !== "resource")?.id ?? "";
    issue2("unknownRef", `${pw}.ActivityDefaultCalendarObjectId`, `default calendar ${defaultCalendarId || "(none)"} is not a calendar of the project; read as ${fallback || "(none)"}`);
    defaultCalendarId = fallback;
  }
  const hpdOf = (calId) => calById.get(calId ?? defaultCalendarId)?.hoursPerDay ?? 8;
  const opts = scheduleOptionsOf(root, project2);
  if (opts) noteUnread("ScheduleOptions", opts);
  let lagCalendar = "successor";
  const lagText = opts && valueOf(opts, "RelationshipLagCalendar") || valueOf(project2, "RelationshipLagCalendar");
  if (lagText) {
    if (LAG_CALENDARS2[lagText]) lagCalendar = LAG_CALENDARS2[lagText];
    else issue2("unknownCode", `${pw}.RelationshipLagCalendar`, `lag calendar ${lagText} is not known; read as successor`);
  }
  let progressMode = "retainedLogic";
  const modeText = opts ? valueOf(opts, "OutOfSequenceScheduleType") : void 0;
  if (modeText) {
    if (PROGRESS_MODES2[modeText]) progressMode = PROGRESS_MODES2[modeText];
    else issue2(
      "unknownCode",
      "ScheduleOptions.OutOfSequenceScheduleType",
      `progress mode ${modeText} is not held; read as retained logic`
    );
  }
  const projectId = valueOf(project2, "Id") || pid;
  if (!valueOf(project2, "Id")) issue2("noProjectId", `${pw}.Id`, `the project has no Id; read as ${projectId}`);
  const projectName = valueOf(project2, "Name") || projectId;
  let start = p6Day(valueOf(project2, "PlannedStartDate"));
  if (!start) {
    start = p6Day(valueOf(project2, "StartDate"));
    issue2("badDate", `${pw}.PlannedStartDate`, start ? "the project has no planned start; its start date is read" : "the project has no readable planned start");
  }
  const wbsEls = elements(project2, "WBS");
  const wbsIds = new Set(wbsEls.map((e) => valueOf(e, "ObjectId") ?? ""));
  const nodeId = projectNodeId(project2, wbsIds);
  keys.projectNode = nodeId;
  const wbs = [{ id: nodeId, code: projectId, name: projectName, seq: 0 }];
  for (const e of wbsEls) {
    noteUnread("WBS", e);
    const id = valueOf(e, "ObjectId") ?? "";
    const w = `WBS[${id}]`;
    if (id === "") {
      issue2("emptyId", "WBS", "a WBS element has no ObjectId; skipped");
      continue;
    }
    if (id in keys.wbs) {
      issue2("duplicateId", w, `WBS ${id} is listed more than once; the later one is skipped`);
      continue;
    }
    const parent = valueOf(e, "ParentObjectId");
    const seqText = valueOf(e, "SequenceNumber");
    const node = {
      id,
      code: valueOf(e, "Code") ?? "",
      name: valueOf(e, "Name") ?? "",
      seq: Math.trunc(num2(seqText) ?? 0),
      parentId: parent && parent !== id && wbsIds.has(parent) ? parent : nodeId
    };
    wbs.push(node);
    keys.wbs[id] = id;
  }
  wbs.sort((a2, b) => byNum2(a2.id, b.id));
  const activities = [];
  const actByObj = /* @__PURE__ */ new Map();
  const actEl = /* @__PURE__ */ new Map();
  const code = (map, v, fallback, where, what) => {
    if (v === void 0 || v === "") return fallback;
    if (v in map) return map[v];
    issue2("unknownCode", where, `${what} ${v} is not known; read as ${String(fallback)}`);
    return fallback;
  };
  for (const e of elements(project2, "Activity")) {
    noteUnread("Activity", e);
    const obj = valueOf(e, "ObjectId") ?? "";
    const w = `Activity[${obj}]`;
    if (obj === "") {
      issue2("emptyId", "Activity", "an activity has no ObjectId; skipped");
      continue;
    }
    const id = valueOf(e, "Id") ?? "";
    if (id === "") {
      issue2("emptyId", `${w}.Id`, "an activity has no activity ID; skipped");
      continue;
    }
    if (id in keys.activities) {
      issue2("duplicateId", `${w}.Id`, `activity ID ${id} is used more than once; the later activity is skipped`);
      continue;
    }
    if (actByObj.has(obj)) {
      issue2("duplicateId", w, `activity ${obj} is listed more than once; the later one is skipped`);
      continue;
    }
    let calendarId = valueOf(e, "CalendarObjectId") ?? "";
    if (!calById.has(calendarId) || calById.get(calendarId).scope === "resource") {
      if (calendarId !== "") issue2("unknownRef", `${w}.CalendarObjectId`, `calendar ${calendarId} is not a calendar of the project; read as the default`);
      calendarId = defaultCalendarId;
    }
    const hpd = hpdOf(calendarId);
    const wbsObj = valueOf(e, "WBSObjectId");
    const type = code(ACTIVITY_TYPES2, valueOf(e, "Type"), "task", `${w}.Type`, "activity type");
    const milestone = type === "startMilestone" || type === "finishMilestone";
    const pctText = valueOf(e, "PercentCompleteType");
    const pctType = pctText === "Scope" ? "physical" : code(PERCENT_TYPES, pctText, "duration", `${w}.PercentCompleteType`, "percent complete type");
    if (pctText === "Scope") issue2("scopePercent", `${w}.PercentCompleteType`, "scope percent complete is not held; read as physical");
    const hours = (name) => {
      const t = valueOf(e, name);
      const h = num2(t);
      if (t !== void 0 && t !== "" && h === void 0) issue2("badNumber", `${w}.${name}`, `${t} is not a number; read as 0`);
      return h;
    };
    const original = milestone ? 0 : hoursToDays(Math.max(0, hours("PlannedDuration") ?? 0), hpd, `${w}.PlannedDuration`, issue2);
    const a2 = {
      id,
      name: valueOf(e, "Name") ?? "",
      wbsId: wbsObj && wbsIds.has(wbsObj) ? wbsObj : nodeId,
      calendarId,
      type,
      durationType: code(DURATION_TYPES2, valueOf(e, "DurationType"), "fixedDurationAndUnits", `${w}.DurationType`, "duration type"),
      percentCompleteType: pctType,
      originalDuration: original,
      percentComplete: 0
    };
    const actualStart = p6Day(valueOf(e, "ActualStartDate"));
    const actualFinish = p6FinishDay(valueOf(e, "ActualFinishDate"));
    const rem = hours("RemainingDuration");
    if (rem !== void 0) a2.remainingDuration = actualFinish || milestone ? 0 : hoursToDays(Math.max(0, rem), hpd, `${w}.RemainingDuration`, issue2);
    if (actualStart) a2.actualStart = actualStart;
    if (actualFinish) {
      a2.actualFinish = actualFinish;
      if (!actualStart) {
        a2.actualStart = actualFinish;
        issue2("finishWithoutStart", `${w}.ActualStartDate`, "an actual finish with no actual start; the start is read as the finish day");
      }
    }
    const suspendDate = p6Day(valueOf(e, "SuspendDate")), resumeDate = p6Day(valueOf(e, "ResumeDate"));
    if (suspendDate) a2.suspendDate = suspendDate;
    if (resumeDate) a2.resumeDate = resumeDate;
    const sp = suspendProblem(a2);
    if (sp) {
      issue2("badSuspend", `${w}.SuspendDate`, `the activity ${sp.message}; suspend and resume dates dropped`);
      delete a2.suspendDate;
      delete a2.resumeDate;
    }
    const work = (...names) => names.reduce((t, n) => t + (num2(valueOf(e, n)) ?? 0), 0);
    a2.percentComplete = percentOf2(
      a2,
      num2(valueOf(e, "PhysicalPercentComplete")),
      num2(valueOf(e, "UnitsPercentComplete")),
      work("ActualLaborUnits", "ActualNonLaborUnits"),
      work("RemainingLaborUnits", "RemainingNonLaborUnits")
    );
    const c1 = constraintOf2(valueOf(e, "PrimaryConstraintType"), valueOf(e, "PrimaryConstraintDate"));
    const c2 = constraintOf2(valueOf(e, "SecondaryConstraintType"), valueOf(e, "SecondaryConstraintDate"));
    if (c1 === null) issue2("badConstraint", `${w}.PrimaryConstraintType`, "the constraint has an unknown type or no readable date; dropped");
    if (c2 === null) issue2("badConstraint", `${w}.SecondaryConstraintType`, "the constraint has an unknown type or no readable date; dropped");
    if (c1) a2.constraint = c1;
    if (c2) {
      if (c1) a2.secondaryConstraint = c2;
      else a2.constraint = c2;
    }
    activities.push(a2);
    actByObj.set(obj, a2);
    actEl.set(a2, e);
    keys.activities[id] = obj;
  }
  const lagHpd = (pred, succ) => {
    switch (lagCalendar) {
      case "twentyFourHour":
        return 24;
      case "predecessor":
        return hpdOf(pred.calendarId);
      case "projectDefault":
        return hpdOf(defaultCalendarId);
      default:
        return hpdOf(succ.calendarId);
    }
  };
  const relationships = [];
  const seenLinks = /* @__PURE__ */ new Set();
  for (const e of elements(project2, "Relationship")) {
    noteUnread("Relationship", e);
    const obj = valueOf(e, "ObjectId") ?? "";
    const w = `Relationship[${obj}]`;
    const pred = actByObj.get(valueOf(e, "PredecessorActivityObjectId") ?? "");
    const succ = actByObj.get(valueOf(e, "SuccessorActivityObjectId") ?? "");
    const other = [valueOf(e, "PredecessorProjectObjectId"), valueOf(e, "SuccessorProjectObjectId")].some((p) => p !== void 0 && p !== pid);
    if (!pred || !succ || other) {
      issue2("externalLink", w, "the link reaches an activity outside the project; kept in the file only");
      continue;
    }
    const tt = valueOf(e, "Type") ?? "Finish to Start";
    const type = RELATIONSHIP_TYPES2[tt];
    if (!type) {
      issue2("unknownCode", `${w}.Type`, `link type ${tt} is not known; skipped`);
      continue;
    }
    const k = `${pred.id}>${succ.id}>${type}`;
    if (seenLinks.has(k)) {
      issue2("duplicateLink", w, `${pred.id} and ${succ.id} are linked ${type} more than once; the later link is kept in the file only`);
      continue;
    }
    seenLinks.add(k);
    const lagH = num2(valueOf(e, "Lag")) ?? 0;
    relationships.push({ predId: pred.id, succId: succ.id, type, lag: hoursToDays(lagH, lagHpd(pred, succ), `${w}.Lag`, issue2) });
  }
  relationships.sort((a2, b) => cmp4(a2.predId, b.predId) || cmp4(a2.succId, b.succId) || cmp4(a2.type, b.type));
  const resources = [];
  const resByObj = /* @__PURE__ */ new Map();
  for (const e of elements(root, "Resource")) {
    noteUnread("Resource", e);
    const obj = valueOf(e, "ObjectId") ?? "";
    const w = `Resource[${obj}]`;
    if (obj === "") {
      issue2("emptyId", "Resource", "a resource has no ObjectId; skipped");
      continue;
    }
    const id = valueOf(e, "Id") || obj;
    if (id in keys.resources) {
      issue2("duplicateId", `${w}.Id`, `resource ID ${id} is used more than once; the later resource is skipped`);
      continue;
    }
    let calendarId = valueOf(e, "CalendarObjectId");
    if (calendarId === "") calendarId = void 0;
    if (calendarId !== void 0 && (!calById.has(calendarId) || calById.get(calendarId).scope === "project")) {
      issue2("unknownRef", `${w}.CalendarObjectId`, `calendar ${calendarId} is not a global or resource calendar of the file; dropped`);
      calendarId = void 0;
    }
    const perHour = num2(valueOf(e, "DefaultUnitsPerTime")) ?? num2(valueOf(e, "MaxUnitsPerTime")) ?? 1;
    const r = {
      id,
      name: valueOf(e, "Name") ?? "",
      type: code(RESOURCE_TYPES2, valueOf(e, "ResourceType"), "labor", `${w}.ResourceType`, "resource type"),
      unitsPerDay: Math.round(perHour * hpdOf(calendarId) * 1e6) / 1e6,
      rates: []
    };
    if (calendarId !== void 0) r.calendarId = calendarId;
    resources.push(r);
    resByObj.set(obj, r);
    keys.resources[id] = obj;
  }
  for (const e of elements(root, "ResourceRate")) {
    noteUnread("ResourceRate", e);
    const r = resByObj.get(valueOf(e, "ResourceObjectId") ?? "");
    const w = `ResourceRate[${valueOf(e, "ObjectId") ?? ""}]`;
    if (!r) {
      issue2("unknownRef", `${w}.ResourceObjectId`, "the rate names no resource in the file; kept in the file only");
      continue;
    }
    const effectiveDate = p6Day(valueOf(e, "EffectiveDate"));
    const price = valueOf(e, "PricePerUnit");
    const centsPerUnit = price === void 0 || price === "" ? 0 : currencyToCents(price);
    if (!effectiveDate || centsPerUnit === void 0) {
      issue2("badRate", w, "a rate has no readable date or price; skipped");
      continue;
    }
    if (r.rates.some((x) => x.effectiveDate === effectiveDate)) {
      issue2("duplicateRate", w, `two rates start on ${effectiveDate}; the later is skipped`);
      continue;
    }
    const rate = { effectiveDate, centsPerUnit };
    for (const [f, name] of EXTRA_PRICE_ELEMENTS) {
      const v = valueOf(e, name);
      if (v === void 0 || v.trim() === "") continue;
      const c = currencyToCents(v);
      if (c === void 0 || c < 0) issue2("badNumber", `${w}.${name}`, `${v} is not a price; not read`);
      else rate[f] = c;
    }
    r.rates.push(rate);
  }
  for (const r of resources) r.rates.sort((a2, b) => cmp4(a2.effectiveDate, b.effectiveDate));
  resources.sort((a2, b) => cmp4(a2.id, b.id));
  const roles = [];
  const roleByObj = /* @__PURE__ */ new Map();
  const roleEls = elements(root, "Role");
  for (const e of roleEls) {
    noteUnread("Role", e);
    const obj = valueOf(e, "ObjectId") ?? "";
    const w = `Role[${obj}]`;
    if (obj === "") {
      issue2("emptyId", "Role", "a role has no ObjectId; skipped");
      continue;
    }
    const id = valueOf(e, "Id") || obj;
    if (id in keys.roles) {
      issue2("duplicateId", `${w}.Id`, `role ID ${id} is used more than once; the later role is skipped`);
      continue;
    }
    const role = { id, name: valueOf(e, "Name") ?? "" };
    roles.push(role);
    roleByObj.set(obj, role);
    keys.roles[id] = obj;
  }
  for (const e of roleEls) {
    const obj = valueOf(e, "ObjectId") ?? "";
    const role = roleByObj.get(obj);
    const p = valueOf(e, "ParentObjectId");
    if (!role || keys.roles[role.id] !== obj || !p) continue;
    const parent = roleByObj.get(p);
    if (parent && parent !== role) role.parentId = parent.id;
    else issue2("unknownRef", `Role[${obj}].ParentObjectId`, `parent role ${p} is not in the file; read as a top role`);
  }
  for (const role of roles) {
    const seen = /* @__PURE__ */ new Set([role.id]);
    let at = role.parentId;
    while (at !== void 0) {
      if (seen.has(at)) {
        issue2("cycle", `Role[${keys.roles[role.id]}].ParentObjectId`, "the role is its own ancestor; read as a top role");
        delete role.parentId;
        break;
      }
      seen.add(at);
      at = roles.find((x) => x.id === at)?.parentId;
    }
  }
  roles.sort((a2, b) => cmp4(a2.id, b.id));
  const curves = [];
  for (const e of elements(root, "ResourceCurve")) {
    noteUnread("ResourceCurve", e);
    const id = valueOf(e, "ObjectId") ?? "";
    const w = `ResourceCurve[${id}]`;
    if (id === "" || id in keys.curves) {
      issue2(id === "" ? "emptyId" : "duplicateId", w, "a curve has no ObjectId or repeats one; skipped");
      continue;
    }
    const vals = child(e, "Values");
    const values = CURVE_VALUE_ELEMENTS.map((n) => vals ? num2(valueOf(vals, n)) : void 0);
    if (values.some((v) => v === void 0 || v < 0) || !values.some((v) => v > 0)) {
      issue2("badCurve", w, "the curve's values are not 21 numbers, zero or more, with one above zero; skipped");
      continue;
    }
    curves.push({ id, name: valueOf(e, "Name") ?? "", values });
    keys.curves[id] = id;
  }
  curves.sort((a2, b) => byNum2(a2.id, b.id));
  const costAccounts = [];
  const acctEls = elements(root, "CostAccount");
  const acctIds = new Set(acctEls.map((e) => valueOf(e, "ObjectId") ?? ""));
  for (const e of acctEls) {
    noteUnread("CostAccount", e);
    const id = valueOf(e, "ObjectId") ?? "";
    if (id === "" || id in keys.costAccounts) {
      issue2(id === "" ? "emptyId" : "duplicateId", `CostAccount[${id}]`, "a cost account has no ObjectId or repeats one; skipped");
      continue;
    }
    const a2 = { id, code: valueOf(e, "Id") ?? "", name: valueOf(e, "Name") ?? "" };
    const p = valueOf(e, "ParentObjectId");
    if (p && p !== id && acctIds.has(p)) a2.parentId = p;
    costAccounts.push(a2);
    keys.costAccounts[id] = id;
  }
  costAccounts.sort((a2, b) => byNum2(a2.id, b.id));
  const acct = (v, where) => {
    if (v === void 0 || v === "") return void 0;
    if (v in keys.costAccounts) return v;
    issue2("unknownRef", where, `cost account ${v} is not in the file; dropped`);
    return void 0;
  };
  const cents = (e, name, where) => {
    const v = valueOf(e, name);
    if (v === void 0 || v === "") return void 0;
    const c = currencyToCents(v);
    if (c === void 0) issue2("badNumber", `${where}.${name}`, `${v} is not a number; read as 0`);
    return c ?? 0;
  };
  const sum = (a2, b) => (a2 ?? 0) + (b ?? 0);
  const assignments = [];
  for (const e of elements(project2, "ResourceAssignment")) {
    noteUnread("ResourceAssignment", e);
    const id = valueOf(e, "ObjectId") ?? "";
    const w = `ResourceAssignment[${id}]`;
    const act2 = actByObj.get(valueOf(e, "ActivityObjectId") ?? "");
    const resObj = valueOf(e, "ResourceObjectId") ?? "";
    const res = resByObj.get(resObj);
    const roleObj = valueOf(e, "RoleObjectId") ?? "";
    const role = roleByObj.get(roleObj);
    if (id === "" || !act2 || !res && (resObj !== "" || !role) || id in keys.assignments) {
      issue2("unreadAssignment", w, "the assignment names no activity, resource or role the model holds; kept in the file only");
      continue;
    }
    const u = (n) => num2(valueOf(e, n));
    const a2 = {
      id,
      activityId: act2.id,
      ...res ? { resourceId: res.id } : {},
      budgetedUnits: u("PlannedUnits") ?? 0,
      actualUnits: u("ActualUnits") ?? sum(u("ActualRegularUnits"), u("ActualOvertimeUnits")),
      remainingUnits: u("RemainingUnits") ?? 0,
      budgetedCost: cents(e, "PlannedCost", w) ?? 0,
      actualCost: cents(e, "ActualCost", w) ?? sum(cents(e, "ActualRegularCost", w), cents(e, "ActualOvertimeCost", w)),
      remainingCost: cents(e, "RemainingCost", w) ?? 0
    };
    if (role) a2.roleId = role.id;
    else if (roleObj !== "") issue2("unknownRef", `${w}.RoleObjectId`, `role ${roleObj} is not in the file; dropped`);
    const curveObj = valueOf(e, "ResourceCurveObjectId") ?? "";
    if (curveObj in keys.curves) a2.curveId = curveObj;
    else if (curveObj !== "") issue2("unknownRef", `${w}.ResourceCurveObjectId`, `curve ${curveObj} is not in the file; read as an even spread`);
    const ca = acct(valueOf(e, "CostAccountObjectId"), `${w}.CostAccountObjectId`);
    if (ca) a2.costAccountId = ca;
    const driving = p6Flag(valueOf(e, "DrivingActivityDatesFlag"));
    if (driving !== void 0) a2.driving = driving;
    const linked = p6Flag(valueOf(e, "IsCostUnitsLinked"));
    if (linked !== void 0) a2.costLinked = linked;
    const rt = valueOf(e, "RateType");
    if (rt !== void 0 && rt !== "") {
      if (RATE_TYPE_NAMES[rt] === void 0) issue2("unknownCode", `${w}.RateType`, `rate type ${rt} is not known; read as the first price`);
      else a2.rateType = RATE_TYPE_NAMES[rt];
    }
    assignments.push(a2);
    keys.assignments[id] = id;
  }
  assignments.sort((a2, b) => byNum2(a2.id, b.id));
  const expenses = [];
  for (const e of elements(project2, "ActivityExpense")) {
    noteUnread("ActivityExpense", e);
    const id = valueOf(e, "ObjectId") ?? "";
    const w = `ActivityExpense[${id}]`;
    const act2 = actByObj.get(valueOf(e, "ActivityObjectId") ?? "");
    if (id === "" || !act2 || id in keys.expenses) {
      issue2("unreadExpense", w, "the expense names no activity of the project; kept in the file only");
      continue;
    }
    const x = {
      id,
      activityId: act2.id,
      name: valueOf(e, "ExpenseItem") ?? "",
      budgetedCost: cents(e, "PlannedCost", w) ?? 0,
      actualCost: cents(e, "ActualCost", w) ?? 0,
      remainingCost: cents(e, "RemainingCost", w) ?? 0
    };
    const ca = acct(valueOf(e, "CostAccountObjectId"), `${w}.CostAccountObjectId`);
    if (ca) x.costAccountId = ca;
    const ac = valueOf(e, "AccrualType");
    if (ac !== void 0 && ac !== "") {
      if (ACCRUAL_NAMES[ac] === void 0) issue2("unknownCode", `${w}.AccrualType`, `accrual type ${ac} is not known; read as uniform`);
      else x.accrual = ACCRUAL_NAMES[ac];
    }
    expenses.push(x);
    keys.expenses[id] = id;
  }
  expenses.sort((a2, b) => byNum2(a2.id, b.id));
  const typeEls = [...elements(root, "ActivityCodeType").filter((t) => codeTypeInProject(t, pid)), ...elements(project2, "ActivityCodeType")];
  const codeTypes = [];
  const typeById = /* @__PURE__ */ new Map();
  for (const e of typeEls) {
    noteUnread("ActivityCodeType", e);
    const id = valueOf(e, "ObjectId") ?? "";
    if (id === "" || typeById.has(id)) {
      issue2(id === "" ? "emptyId" : "duplicateId", `ActivityCodeType[${id}]`, "a code type has no ObjectId or repeats one; skipped");
      continue;
    }
    const scopeText = valueOf(e, "Scope");
    if (scopeText !== void 0 && scopeText !== "Global" && scopeText !== "EPS" && scopeText !== "Project")
      issue2("unknownCode", `ActivityCodeType[${id}].Scope`, `code scope ${scopeText} is not known; read as global`);
    const t = { id, name: valueOf(e, "Name") ?? "", scope: codeScopeOf(scopeText), values: [] };
    const eps = valueOf(e, "EPSObjectId");
    if (t.scope === "eps" && eps) t.epsId = eps;
    codeTypes.push(t);
    typeById.set(id, t);
    keys.codeTypes[id] = id;
    keys.codeValues[id] = {};
  }
  const valueEls = [...elements(root, "ActivityCode"), ...elements(project2, "ActivityCode")].filter((e) => typeById.has(valueOf(e, "CodeTypeObjectId") ?? ""));
  for (const e of valueEls) {
    noteUnread("ActivityCode", e);
    const t = typeById.get(valueOf(e, "CodeTypeObjectId"));
    const id = valueOf(e, "ObjectId") ?? "";
    if (id === "" || id in keys.codeValues[t.id]) {
      issue2(id === "" ? "emptyId" : "duplicateId", `ActivityCode[${id}]`, "a code value has no ObjectId or repeats one; skipped");
      continue;
    }
    t.values.push({ id, code: valueOf(e, "CodeValue") ?? "", name: valueOf(e, "Description") ?? "", parentId: valueOf(e, "ParentObjectId") });
    keys.codeValues[t.id][id] = id;
  }
  for (const t of codeTypes) {
    const ids = new Set(t.values.map((v) => v.id));
    for (const v of t.values) if (v.parentId === void 0 || v.parentId === "" || v.parentId === v.id || !ids.has(v.parentId)) delete v.parentId;
    t.values.sort((a2, b) => byNum2(a2.id, b.id));
  }
  codeTypes.sort((a2, b) => byNum2(a2.id, b.id));
  const codeAssignments = [...actEl].flatMap(([a2, e]) => elements(e, "Code").flatMap((c) => {
    const tid = valueOf(c, "TypeObjectId") ?? "", vid = valueOf(c, "ValueObjectId") ?? "";
    const t = typeById.get(tid);
    if (!t || !t.values.some((v) => v.id === vid)) {
      issue2("unreadCodeAssignment", `Activity[${keys.activities[a2.id]}].Code[${tid}]`, "the code names no code type or value the model holds; kept in the file only");
      return [];
    }
    return [{ activityId: a2.id, codeTypeId: tid, valueId: vid }];
  })).sort((a2, b) => cmp4(a2.activityId, b.activityId) || byNum2(a2.codeTypeId, b.codeTypeId) || byNum2(a2.valueId, b.valueId));
  const actById = new Map(activities.map((a2) => [a2.id, a2]));
  const baselines = [];
  for (const b of mineEls) {
    noteUnread("BaselineProject", b);
    for (const e of elements(b, "Activity")) noteUnread("BaselineActivity", e);
    const id = valueOf(b, "ObjectId") ?? "";
    if (id === "" || id in keys.baselines) {
      issue2(id === "" ? "emptyId" : "duplicateId", `BaselineProject[${id}]`, "a baseline project has no ObjectId or repeats one; kept in the file only");
      continue;
    }
    const hpdFor = (calKey, actId) => calKey !== void 0 && calById.has(calKey) && calById.get(calKey).scope !== "resource" ? calById.get(calKey).hoursPerDay : hpdOf(actById.get(actId)?.calendarId);
    baselines.push(readBaselineProject(b, hpdFor, issue2));
    keys.baselines[id] = id;
  }
  baselines.sort((a2, b) => byNum2(a2.id, b.id));
  activities.sort((a2, b) => cmp4(a2.id, b.id));
  const schedule = {
    project: { id: projectId, name: projectName, start: start ?? "", defaultCalendarId, lagCalendar, progressMode },
    calendars,
    wbs,
    activities,
    relationships,
    resources,
    assignments,
    costAccounts,
    expenses,
    codeTypes,
    codeAssignments
  };
  const dataDate = p6Day(valueOf(project2, "DataDate"));
  if (dataDate) schedule.project.dataDate = dataDate;
  const mustFinishBy = p6FinishDay(valueOf(project2, "MustFinishByDate"));
  if (mustFinishBy) schedule.project.mustFinishBy = mustFinishBy;
  if (roles.length) schedule.roles = roles;
  if (curves.length) schedule.curves = curves;
  if (baselines.length) schedule.baselines = baselines;
  if (currentBaseline !== void 0) {
    if (currentBaseline in keys.baselines) schedule.baselineChoice = { project: currentBaseline };
    else issue2("unknownRef", `${pw}.CurrentBaselineProjectObjectId`, `baseline project ${currentBaseline} is not in the file; the project baseline is read as none`);
  }
  return finish(schedule);
}
function readBaselineProject(b, hpdFor, issue2) {
  const id = valueOf(b, "ObjectId") ?? "";
  const w = `BaselineProject[${id}]`;
  const out2 = { id, name: valueOf(b, "Name") || valueOf(b, "Id") || id, activities: [] };
  const dataDate = p6Day(valueOf(b, "DataDate"));
  if (dataDate) out2.dataDate = dataDate;
  const seen = /* @__PURE__ */ new Set();
  for (const e of elements(b, "Activity")) {
    const aid = valueOf(e, "Id") ?? "";
    const aw = `${w}.Activity[${valueOf(e, "ObjectId") ?? aid}]`;
    if (aid === "") {
      issue2("emptyId", aw, "a baseline activity has no activity ID; skipped");
      continue;
    }
    if (seen.has(aid)) {
      issue2("duplicateId", aw, `baseline activity ${aid} is listed more than once; the later one is skipped`);
      continue;
    }
    const start = p6Day(valueOf(e, "PlannedStartDate")) ?? p6Day(valueOf(e, "StartDate"));
    let finish = p6FinishDay(valueOf(e, "PlannedFinishDate")) ?? p6FinishDay(valueOf(e, "FinishDate"));
    if (!start || !finish) {
      issue2("baselineDates", aw, `baseline activity ${aid} has no readable planned dates; skipped`);
      continue;
    }
    if (finish < start) {
      issue2("baselineDates", aw, `baseline activity ${aid} finishes before it starts; its finish is read as its start`);
      finish = start;
    }
    seen.add(aid);
    const type = ACTIVITY_TYPES2[valueOf(e, "Type") ?? ""];
    const milestone = type === "startMilestone" || type === "finishMilestone";
    const hours = num2(valueOf(e, "PlannedDuration")) ?? 0;
    const duration = milestone ? 0 : hoursToDays(Math.max(0, hours), hpdFor(valueOf(e, "CalendarObjectId") || void 0, aid), `${aw}.PlannedDuration`, issue2);
    out2.activities.push({ id: aid, start, finish, duration });
  }
  out2.activities.sort((x, y) => cmp4(x.id, y.id));
  return out2;
}
function p6Flag(v) {
  const t = v?.trim().toLowerCase();
  return t === "true" || t === "1" ? true : t === "false" || t === "0" ? false : void 0;
}

// ../../../hesiod-checks-api/src/schedule/io.ts
var FORMAT_NAMES = {
  xer: "Primavera P6 XER",
  p6xml: "Primavera P6 XML",
  mspdi: "Microsoft Project XML (MSPDI)"
};
function toText(input, format) {
  if (typeof input === "string") return input;
  const xerLike = format === "xer" || format === void 0 && looksLikeXer(input);
  return xerLike ? decodeXer(input) : new TextDecoder("utf-8").decode(input).replace(/^﻿/, "");
}
function looksLikeXer(bytes) {
  const start = bytes[0] === 239 && bytes[1] === 187 && bytes[2] === 191 ? 3 : 0;
  return new TextDecoder("latin1").decode(bytes.subarray(start, start + 6)) === "ERMHDR";
}
function detectFormat(input) {
  const head = (typeof input === "string" ? input.slice(0, 4096) : new TextDecoder("latin1").decode(input.subarray(0, 4096))).replace(/^﻿|^ï»¿/, "");
  if (head.startsWith("ERMHDR")) return "xer";
  if (/<APIBusinessObjects[\s>]/.test(head) || /<BusinessObjects[\s>]/.test(head)) return "p6xml";
  if (/<Project[\s>]/.test(head)) return "mspdi";
  return null;
}
function readSchedule(input, options = {}) {
  const format = options.format ?? detectFormat(input);
  if (format === null) throw new Error("not a schedule file this library reads (XER, P6 XML or Microsoft Project XML)");
  const text = toText(input, format);
  const project2 = options.project;
  if (format === "xer") {
    const r2 = readXer(text, project2 === void 0 ? {} : { project: project2 });
    return { format, schedule: r2.schedule, issues: r2.issues.map(issue) };
  }
  if (format === "p6xml") {
    const r2 = readP6Xml(text, project2 === void 0 ? {} : { project: project2 });
    return { format, schedule: r2.schedule, issues: r2.issues.map(issue) };
  }
  const r = readMspdi(text);
  return { format, schedule: r.schedule, issues: r.issues.map(issue) };
}
function issue(i) {
  return i.where === void 0 ? { code: i.code, message: i.message } : { code: i.code, where: i.where, message: i.message };
}

// ../../../hesiod-checks-api/src/schedule/engine/calendar.ts
function dayNumber(date) {
  if (!isDateString(date)) throw new RangeError(`not a calendar date: ${date}`);
  let y = Number(date.slice(0, 4));
  const m = Number(date.slice(5, 7)), d = Number(date.slice(8, 10));
  if (m <= 2) y -= 1;
  const era = Math.floor(y / 400);
  const yoe = y - era * 400;
  const doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1;
  const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  return era * 146097 + doe - 719468;
}
function dateOf(n) {
  if (!Number.isSafeInteger(n)) throw new RangeError(`not a day number: ${n}`);
  const z = n + 719468;
  const era = Math.floor(z / 146097);
  const doe = z - era * 146097;
  const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  const mp = Math.floor((5 * doy + 2) / 153);
  const d = doy - Math.floor((153 * mp + 2) / 5) + 1;
  const m = mp + (mp < 10 ? 3 : -9);
  const y = yoe + era * 400 + (m <= 2 ? 1 : 0);
  if (y < 0 || y > 9999) throw new RangeError(`day number ${n} is outside years 0000 to 9999`);
  return `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
var weekdayOfDay = (n) => WEEKDAYS[((n + 3) % 7 + 7) % 7];
function workCalendar(calendars, id) {
  const byId = new Map(calendars.map((c) => [c.id, c]));
  const own = byId.get(id);
  if (!own) throw new RangeError(`no calendar ${id}`);
  const exceptions = /* @__PURE__ */ new Map();
  const seen = /* @__PURE__ */ new Set();
  for (let c = own; c; c = c.baseCalendarId === void 0 ? void 0 : byId.get(c.baseCalendarId)) {
    if (seen.has(c.id)) throw new RangeError(`calendar ${id} has a loop in its base calendars`);
    seen.add(c.id);
    for (const e of c.exceptions) {
      const n = dayNumber(e.date);
      if (!exceptions.has(n)) exceptions.set(n, e.working);
    }
  }
  const sorted = new Map([...exceptions].sort((a2, b) => a2[0] - b[0]));
  return {
    id,
    hoursPerDay: own.hoursPerDay,
    week: WEEKDAYS.map((w) => own.workweek.includes(w)),
    exceptions: sorted,
    extraWorkdays: [...sorted].filter(([, w]) => w).map(([n]) => n)
  };
}
function workCalendars(calendars) {
  return new Map([...calendars].sort((a2, b) => a2.id < b.id ? -1 : a2.id > b.id ? 1 : 0).map((c) => [c.id, workCalendar(calendars, c.id)]));
}
var weekWorks = (c, n) => c.week[WEEKDAYS.indexOf(weekdayOfDay(n))];
var hasWeek = (c) => c.week.some(Boolean);
function worksOn(c, n) {
  const e = c.exceptions.get(n);
  return e ?? weekWorks(c, n);
}
function nextWorkdayN(c, n) {
  if (!hasWeek(c)) {
    const d = c.extraWorkdays.find((x) => x >= n);
    if (d === void 0) throw new RangeError(`calendar ${c.id} has no workday on or after ${dateOf(n)}`);
    return d;
  }
  while (!worksOn(c, n)) n++;
  return n;
}
function prevWorkdayN(c, n) {
  if (!hasWeek(c)) {
    const d = [...c.extraWorkdays].reverse().find((x) => x <= n);
    if (d === void 0) throw new RangeError(`calendar ${c.id} has no workday on or before ${dateOf(n)}`);
    return d;
  }
  while (!worksOn(c, n)) n--;
  return n;
}
function movePointN(c, p, lag) {
  if (!Number.isInteger(lag)) throw new RangeError(`lag must be whole workdays: ${lag}`);
  if (lag > 0) {
    let n2 = p - 1;
    for (let k = 0; k < lag; k++) n2 = nextWorkdayN(c, n2 + 1);
    return n2 + 1;
  }
  let n = p;
  for (let k = 0; k < -lag; k++) n = prevWorkdayN(c, n - 1);
  return n;
}
function countWorkdaysN(c, from, to) {
  if (to < from) return -countWorkdaysN(c, to, from);
  let k = 0;
  for (let n = from; n < to; n++) if (worksOn(c, n)) k++;
  return k;
}
var wholeDays = (days) => {
  if (!Number.isInteger(days) || days < 1) throw new RangeError(`days must be a whole number of at least 1: ${days}`);
};
function finishFromN(c, start, days) {
  wholeDays(days);
  if (!worksOn(c, start)) throw new RangeError(`${dateOf(start)} is not a workday of calendar ${c.id}`);
  return movePointN(c, start, days) - 1;
}
function startFromN(c, finish, days) {
  wholeDays(days);
  if (!worksOn(c, finish)) throw new RangeError(`${dateOf(finish)} is not a workday of calendar ${c.id}`);
  return movePointN(c, finish + 1, -days);
}
function earliestStartForFinishN(c, finish, days) {
  if (!hasWeek(c)) {
    const first = c.extraWorkdays[0];
    if (first !== void 0 && countWorkdaysN(c, first, finish + 1) < days) return first;
  }
  return startFromN(c, finish, days);
}

// ../../../hesiod-checks-api/src/schedule/engine/cpm.ts
var cmp5 = (a2, b) => a2 < b ? -1 : a2 > b ? 1 : 0;
var typeRank = (t) => RELATIONSHIP_TYPES.indexOf(t);
var linkLabel = (r) => `${r.predId} ${r.type} ${r.lag}`;
var byLink = (x, y) => cmp5(x.predId, y.predId) || cmp5(x.succId, y.succId) || typeRank(x.type) - typeRank(y.type);
var CONSTRAINT_LABELS = {
  startOnOrAfter: "start on or after",
  startOnOrBefore: "start on or before",
  finishOnOrAfter: "finish on or after",
  finishOnOrBefore: "finish on or before",
  startOn: "start on",
  finishOn: "finish on",
  mandatoryStart: "mandatory start",
  mandatoryFinish: "mandatory finish",
  asLateAsPossible: "as late as possible"
};
var ALL_DAYS = workCalendar(
  [{ id: "24h", name: "24h", scope: "global", workweek: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"], hoursPerDay: 24, exceptions: [] }],
  "24h"
);
var lagPoint = (c, p, lag) => lag === 0 ? p : movePointN(c, p, lag);
function latestBeforeLag(c, t, lag) {
  if (lag === 0) return t;
  if (lag > 0) return movePointN(c, t, -lag);
  return movePointN(c, t + 1, -lag) - 1;
}
function startFromStartBound(n, p) {
  if (n.shape === "finishMilestone") return nextWorkdayN(n.cal, p - 1) + 1;
  return nextWorkdayN(n.cal, p);
}
function startFromFinishBound(n, p) {
  if (n.shape !== "span") return startFromStartBound(n, p);
  return earliestStartForFinishN(n.cal, nextWorkdayN(n.cal, p - 1), n.days);
}
function finishFromStartLimit(n, p) {
  if (n.shape === "startMilestone") return prevWorkdayN(n.cal, p);
  if (n.shape === "finishMilestone") return finishFromFinishLimit(n, p);
  return finishFromN(n.cal, prevWorkdayN(n.cal, p), n.days) + 1;
}
function finishFromFinishLimit(n, p) {
  if (n.shape === "startMilestone") return prevWorkdayN(n.cal, p);
  return prevWorkdayN(n.cal, p - 1) + 1;
}
var finishOf = (n, start) => n.shape === "span" ? finishFromN(n.cal, start, n.days) + 1 : start;
var startOf = (n, finish) => n.shape === "span" ? startFromN(n.cal, finish - 1, n.days) : finish;
var startDate = (n, p) => dateOf(n.shape === "finishMilestone" ? p - 1 : p);
var finishDate = (n, p) => dateOf(n.shape === "startMilestone" ? p : p - 1);
var cpm = (s) => cpmNetwork(s).result;
function cpmNetwork(s) {
  const cals = workCalendars(s.calendars);
  const calOf = (id) => {
    const c = cals.get(id);
    if (!c) throw new RangeError(`no calendar ${id}`);
    return c;
  };
  const nodes = /* @__PURE__ */ new Map();
  for (const a2 of [...s.activities].sort((x, y) => cmp5(x.id, y.id))) {
    if (nodes.has(a2.id)) throw new RangeError(`activity ${a2.id} appears twice`);
    const status = a2.actualFinish !== void 0 || a2.actualStart !== void 0 && a2.type === "startMilestone" ? "complete" : a2.actualStart !== void 0 ? "inProgress" : "notStarted";
    const days = status === "inProgress" ? remainingDurationOf(a2) : a2.originalDuration;
    if (!Number.isInteger(days) || days < 0) throw new RangeError(`activity ${a2.id} duration must be whole workdays: ${days}`);
    const shape = a2.type === "startMilestone" ? "startMilestone" : a2.type === "finishMilestone" || days === 0 ? "finishMilestone" : "span";
    const own = calOf(a2.calendarId);
    const resourceCals = a2.type === "resourceDependent" ? drivingCalendars(s, a2.id).map(calOf) : [];
    const first = resourceCals[0] ?? own;
    const n = {
      a: a2,
      cal: status === "inProgress" ? suspended(first, a2) : first,
      ownCal: own,
      resourceCals,
      derived: isDerived(a2.type),
      status,
      actualStartPoint: 0,
      shape,
      days,
      preds: [],
      succs: [],
      es: 0,
      ef: 0,
      ls: 0,
      lf: 0,
      drivenBy: []
    };
    if (a2.actualStart !== void 0) n.actualStartPoint = dayNumber(a2.actualStart);
    if (status === "complete") {
      const start = dayNumber(a2.actualStart);
      const finish = dayNumber(a2.actualFinish ?? a2.actualStart) + 1;
      n.es = shape === "finishMilestone" ? finish : start;
      n.ef = shape === "startMilestone" ? start : finish;
      n.ls = n.es;
      n.lf = n.ef;
    }
    nodes.set(a2.id, n);
  }
  const node = (id) => {
    const n = nodes.get(id);
    if (!n) throw new RangeError(`no activity ${id}`);
    return n;
  };
  const relationships = [...s.relationships].sort(byLink);
  for (const r of relationships) {
    if (r.predId === r.succId) throw new RangeError(`activity ${r.predId} is linked to itself`);
    node(r.predId).succs.push(r);
    node(r.succId).preds.push(r);
  }
  const lagCal = (r) => {
    switch (s.project.lagCalendar) {
      case "predecessor":
        return node(r.predId).ownCal;
      case "twentyFourHour":
        return ALL_DAYS;
      case "projectDefault":
        return calOf(s.project.defaultCalendarId);
      default:
        return node(r.succId).ownCal;
    }
  };
  const fromPoint = (r, p) => r.type[0] === "F" ? p.ef : p.status === "inProgress" ? p.actualStartPoint : p.es;
  const mode = s.project.progressMode;
  const inForward = (r) => {
    const p = node(r.predId), q = node(r.succId);
    if (p.derived || q.derived || q.status === "complete") return false;
    if (q.status === "inProgress") return p.status !== "complete" && mode === "retainedLogic";
    return true;
  };
  const succLimit = (r, late) => {
    const p = node(r.predId), q = node(r.succId);
    if (p.derived || q.derived) return null;
    if (p.status === "complete" || p.status === "inProgress" && r.type[0] === "S") return null;
    if (inForward(r)) return r.type[1] === "S" ? late ? q.ls : q.es : late ? q.lf : q.ef;
    if (mode !== "actualDates" || q.status === "notStarted") return null;
    if (r.type[1] === "S") return q.actualStartPoint;
    return q.status === "complete" || !late ? q.ef : q.lf;
  };
  const inBackward = (r) => succLimit(r, true) !== null;
  const order = topologicalOrder(nodes);
  const network = order.filter((n) => !n.derived);
  const open = network.filter((n) => n.status !== "complete");
  const projectStart = dayNumber(s.project.start);
  const startBound = s.project.dataDate !== void 0 ? { label: "data date", point: dayNumber(s.project.dataDate) } : { label: "project start", point: projectStart };
  const placeEarly = (n) => {
    const constraints = constraintsOf(n);
    const mandatory = constraints.find((c) => c.type === "mandatoryStart" || c.type === "mandatoryFinish");
    const cands = [];
    if (mandatory) {
      const d = dayNumber(mandatory.date);
      const start = mandatory.type === "mandatoryStart" ? startFromStartBound(n, d) : startFromFinishBound(n, d + 1);
      cands.push({ label: CONSTRAINT_LABELS[mandatory.type], start });
    } else {
      cands.push({ label: startBound.label, start: startFromStartBound(n, startBound.point) });
      for (const c of constraints) {
        if (c.type === "startOnOrAfter" || c.type === "startOn")
          cands.push({ label: CONSTRAINT_LABELS[c.type], start: startFromStartBound(n, dayNumber(c.date)) });
        if (c.type === "finishOnOrAfter" || c.type === "finishOn")
          cands.push({ label: CONSTRAINT_LABELS[c.type], start: startFromFinishBound(n, dayNumber(c.date) + 1) });
      }
      for (const r of n.preds) {
        if (!inForward(r)) continue;
        const q = lagPoint(lagCal(r), fromPoint(r, node(r.predId)), r.lag);
        cands.push({ label: linkLabel(r), start: r.type[1] === "S" ? startFromStartBound(n, q) : startFromFinishBound(n, q) });
      }
    }
    n.es = Math.max(...cands.map((c) => c.start));
    n.ef = finishOf(n, n.es);
    n.drivenBy = cands.filter((c) => c.start === n.es).map((c) => c.label);
  };
  for (const n of open) {
    if (n.resourceCals.length < 2) {
      placeEarly(n);
      continue;
    }
    let best;
    for (const c of n.resourceCals) {
      n.cal = n.status === "inProgress" ? suspended(c, n.a) : c;
      placeEarly(n);
      if (!best || n.ef > best.ef) best = { cal: n.cal, es: n.es, ef: n.ef, drivenBy: n.drivenBy };
    }
    Object.assign(n, best);
  }
  const earlyFinishPoint = Math.max(...(open.length ? open : network).map((n) => n.ef), open.length ? -Infinity : projectStart);
  const lateFinishPoint = s.project.mustFinishBy !== void 0 ? dayNumber(s.project.mustFinishBy) + 1 : earlyFinishPoint;
  for (const n of [...open].reverse()) {
    const constraints = constraintsOf(n);
    const mandatory = constraints.find((c) => c.type === "mandatoryStart" || c.type === "mandatoryFinish");
    if (mandatory) {
      n.lf = n.ef;
    } else {
      const lims = [finishFromFinishLimit(n, lateFinishPoint)];
      for (const c of constraints) {
        if (c.type === "startOnOrBefore" || c.type === "startOn") lims.push(finishFromStartLimit(n, dayNumber(c.date)));
        if (c.type === "finishOnOrBefore" || c.type === "finishOn") lims.push(finishFromFinishLimit(n, dayNumber(c.date) + 1));
      }
      for (const r of n.succs) {
        const t = succLimit(r, true);
        if (t === null) continue;
        const p = latestBeforeLag(lagCal(r), t, r.lag);
        lims.push(r.type[0] === "F" ? finishFromFinishLimit(n, p) : finishFromStartLimit(n, p));
      }
      n.lf = Math.min(...lims);
    }
    n.ls = startOf(n, n.lf);
  }
  for (const n of [...open].reverse()) {
    if (!constraintsOf(n).some((c) => c.type === "asLateAsPossible")) continue;
    const lims = [finishFromFinishLimit(n, earlyFinishPoint)];
    for (const r of n.succs) {
      const t = succLimit(r, false);
      if (t === null) continue;
      const p = latestBeforeLag(lagCal(r), t, r.lag);
      lims.push(r.type[0] === "F" ? finishFromFinishLimit(n, p) : finishFromStartLimit(n, p));
    }
    const ef = Math.min(...lims);
    if (ef > n.ef) {
      n.ef = ef;
      n.es = startOf(n, ef);
      n.drivenBy = [CONSTRAINT_LABELS.asLateAsPossible];
    }
  }
  const derivedOpen = [...nodes.values()].filter((n) => n.derived && n.status !== "complete");
  const fallback = (n) => {
    n.es = startFromStartBound(n, startBound.point);
    n.ef = finishOf(n, n.es);
    n.lf = Math.max(n.ef, finishFromFinishLimit(n, lateFinishPoint));
    n.ls = startOf(n, n.lf);
    n.drivenBy = [startBound.label];
  };
  for (const n of derivedOpen.filter((x) => x.a.type === "levelOfEffort")) {
    const early = loeEnds(n, node, lagCal, false), late = loeEnds(n, node, lagCal, true);
    if (early.start === void 0 && early.finish === void 0) {
      fallback(n);
      continue;
    }
    const bound = startFromStartBound(n, startBound.point);
    const lowest = n.status === "inProgress" ? bound : -Infinity;
    const from = (x) => Math.max(x.start ?? bound, lowest);
    const to = (x, start) => x.finish ?? finishOf(n, nextWorkdayN(n.cal, start));
    const es = from(early), ls = from(late);
    span(n, es, to(early, es), ls, to(late, ls));
    n.drivenBy = early.start === void 0 ? [startBound.label] : early.start < lowest ? ["data date"] : early.startBy;
  }
  const wbsUnder = wbsDescendants(s);
  for (const n of derivedOpen.filter((x) => x.a.type === "wbsSummary")) {
    const under = wbsUnder.get(n.a.wbsId) ?? /* @__PURE__ */ new Set([n.a.wbsId]);
    const members = [...nodes.values()].filter((m) => m.a.type !== "wbsSummary" && m.status !== "complete" && under.has(m.a.wbsId));
    if (!members.length) {
      fallback(n);
      continue;
    }
    const es = Math.min(...members.map((m) => m.es));
    span(n, es, Math.max(...members.map((m) => m.ef)), Math.min(...members.map((m) => m.ls)), Math.max(...members.map((m) => m.lf)));
    n.drivenBy = members.filter((m) => m.es === es).map((m) => m.a.id);
  }
  const activities = [...nodes.values()].map((n) => {
    const actualStart = n.a.actualStart ?? null;
    if (n.status === "complete") {
      return {
        id: n.a.id,
        status: n.status,
        actualStart,
        actualFinish: n.a.actualFinish ?? actualStart,
        earlyStart: null,
        earlyFinish: null,
        lateStart: null,
        lateFinish: null,
        totalFloat: null,
        critical: false,
        drivenBy: []
      };
    }
    const totalFloat = countWorkdaysN(n.cal, n.ef, n.lf);
    return {
      id: n.a.id,
      status: n.status,
      actualStart,
      actualFinish: null,
      earlyStart: startDate(n, n.es),
      earlyFinish: finishDate(n, n.ef),
      lateStart: startDate(n, n.ls),
      lateFinish: finishDate(n, n.lf),
      totalFloat: totalFloat === 0 ? 0 : totalFloat,
      critical: totalFloat <= 0,
      drivenBy: n.drivenBy
    };
  });
  const outOfSequence = [];
  for (const r of [...s.relationships].sort((x, y) => cmp5(x.succId, y.succId) || byLink(x, y))) {
    const p = node(r.predId), q = node(r.succId);
    if (q.status === "notStarted" || p.derived || q.derived) continue;
    const succPoint = r.type[1] === "S" ? q.actualStartPoint : q.status === "complete" ? q.ef : void 0;
    if (succPoint === void 0) continue;
    const predPoint = r.type[0] === "F" ? p.status === "complete" ? p.ef : void 0 : p.status === "notStarted" ? void 0 : p.status === "complete" ? p.es : p.actualStartPoint;
    if (predPoint === void 0 || succPoint < lagPoint(lagCal(r), predPoint, r.lag))
      outOfSequence.push({ activityId: r.succId, predId: r.predId, type: r.type, lag: r.lag });
  }
  const result = {
    projectStart: s.project.start,
    dataDate: s.project.dataDate ?? null,
    progressMode: mode,
    earlyFinish: dateOf(earlyFinishPoint - 1),
    lateFinish: dateOf(lateFinishPoint - 1),
    activities,
    outOfSequence
  };
  const fixed = (n) => n.status !== "complete" && constraintsOf(n).some((c) => c.type === "mandatoryStart" || c.type === "mandatoryFinish");
  return { result, nodes, relationships, lagCal, inForward, inBackward, succLimit, fixed, earlyFinishPoint, lateFinishPoint };
}
function drivingCalendars(s, activityId) {
  const resources = new Map(s.resources.map((r) => [r.id, r]));
  const out2 = [];
  for (const x of [...s.assignments].filter((x2) => x2.activityId === activityId).sort((a2, b) => cmp5(a2.id, b.id))) {
    const c = x.driving === false || x.resourceId === void 0 ? void 0 : resources.get(x.resourceId)?.calendarId;
    if (c !== void 0 && !out2.includes(c)) out2.push(c);
  }
  return out2;
}
function wbsDescendants(s) {
  const parent = new Map(s.wbs.map((w) => [w.id, w.parentId]));
  const out2 = new Map(s.wbs.map((w) => [w.id, /* @__PURE__ */ new Set()]));
  for (const w of s.wbs) {
    for (let at = w.id, steps = 0; at !== void 0 && steps <= s.wbs.length; at = parent.get(at), steps++)
      out2.get(at)?.add(w.id);
  }
  return out2;
}
function loeEnds(n, node, lagCal, late) {
  const starts = [], finishes = [];
  for (const r of n.preds) {
    const p = node(r.predId);
    if (p.derived) continue;
    const from = r.type[0] === "F" ? late ? p.lf : p.ef : p.status === "inProgress" ? p.actualStartPoint : late ? p.ls : p.es;
    const at = lagPoint(lagCal(r), from, r.lag);
    if (r.type[1] === "S") starts.push({ at, label: linkLabel(r) });
    else finishes.push(at);
  }
  for (const r of n.succs) {
    const q = node(r.succId);
    if (q.derived) continue;
    const to = r.type[1] === "S" ? q.status !== "notStarted" ? q.actualStartPoint : late ? q.ls : q.es : late ? q.lf : q.ef;
    const at = latestBeforeLag(lagCal(r), to, r.lag);
    if (r.type[0] === "S") starts.push({ at, label: `${r.type} ${r.lag} to ${r.succId}` });
    else finishes.push(at);
  }
  const start = starts.length ? Math.min(...starts.map((x) => x.at)) : void 0;
  const finish = finishes.length ? Math.max(...finishes) : void 0;
  return { start, finish, startBy: starts.filter((x) => x.at === start).map((x) => x.label) };
}
function span(n, es, ef, ls, lf) {
  const startAt = (p) => nextWorkdayN(n.cal, p);
  const finishAt = (p) => prevWorkdayN(n.cal, p - 1) + 1;
  n.es = startAt(es);
  n.ef = finishAt(ef);
  n.shape = n.ef > n.es ? "span" : "startMilestone";
  if (n.shape === "startMilestone") n.ef = n.es;
  n.days = n.shape === "span" ? countWorkdaysN(n.cal, n.es, n.ef) : 0;
  n.ls = startAt(ls);
  n.lf = finishAt(lf);
  if (n.shape === "startMilestone") n.lf = n.ls;
  else if (n.lf <= n.ls) n.ls = startOf(n, n.lf);
}
function suspended(c, a2) {
  if (a2.suspendDate === void 0 || a2.resumeDate === void 0) return c;
  const from = dayNumber(a2.suspendDate), to = dayNumber(a2.resumeDate);
  if (to <= from) return c;
  const exceptions = new Map(c.exceptions);
  for (let d = from; d < to; d++) exceptions.set(d, false);
  return {
    ...c,
    id: `${c.id} suspended ${a2.id}`,
    exceptions,
    extraWorkdays: c.extraWorkdays.filter((d) => d < from || d >= to)
  };
}
var START_CONSTRAINTS = ["startOnOrAfter", "startOnOrBefore", "startOn", "mandatoryStart", "asLateAsPossible"];
var constraintsOf = (n) => [n.a.constraint, n.a.secondaryConstraint].filter((c) => c !== void 0 && !(n.status === "inProgress" && START_CONSTRAINTS.includes(c.type)));
function topologicalOrder(nodes) {
  const waiting = /* @__PURE__ */ new Map();
  for (const [id, n] of nodes) waiting.set(id, n.preds.length);
  const ready = [...nodes.keys()].filter((id) => waiting.get(id) === 0).sort(cmp5);
  const out2 = [];
  while (ready.length) {
    const id = ready.shift();
    const n = nodes.get(id);
    out2.push(n);
    let added = false;
    for (const r of n.succs) {
      const left = waiting.get(r.succId) - 1;
      waiting.set(r.succId, left);
      if (left === 0) {
        ready.push(r.succId);
        added = true;
      }
    }
    if (added) ready.sort(cmp5);
  }
  if (out2.length !== nodes.size) {
    const stuck = [...nodes.keys()].filter((id) => waiting.get(id) > 0).sort(cmp5);
    throw new RangeError(`logic loop through ${stuck.join(", ")}`);
  }
  return out2;
}

// ../../../hesiod-checks-api/src/schedule/engine/float.ts
var cmp6 = (a2, b) => a2 < b ? -1 : a2 > b ? 1 : 0;
var typeRank2 = (t) => RELATIONSHIP_TYPES.indexOf(t);
var noNegZero = (x) => x === 0 ? 0 : x;
var byNumber = (a2, b) => a2 === null ? b === null ? 0 : 1 : b === null ? -1 : a2 - b;
function floatAnalysis(s, options = {}) {
  const from = options.totalFloatFrom ?? "finish";
  const criticalBy = options.criticalBy ?? "totalFloat";
  const criticalFloat = options.criticalFloat ?? 0;
  const nearCriticalFloat = options.nearCriticalFloat ?? 10;
  const pathsBy = options.pathsBy ?? "totalFloat";
  const maxPaths = options.maxPaths ?? Infinity;
  for (const [name, v] of [["criticalFloat", criticalFloat], ["nearCriticalFloat", nearCriticalFloat]])
    if (!Number.isInteger(v)) throw new RangeError(`${name} must be whole workdays: ${v}`);
  if (!(maxPaths === Infinity || Number.isInteger(maxPaths) && maxPaths >= 0))
    throw new RangeError(`maxPaths must be a whole number: ${maxPaths}`);
  const net = cpmNetwork(s);
  const { nodes, relationships, lagCal, inForward, succLimit, fixed } = net;
  const node = (id) => nodes.get(id);
  const open = (n) => n.status !== "complete";
  const dates = new Map(net.result.activities.map((a2) => [a2.id, a2]));
  const latestPredFinish = (r, t) => {
    const p = latestBeforeLag(lagCal(r), t, r.lag);
    const pn = node(r.predId);
    return r.type[0] === "F" ? finishFromFinishLimit(pn, p) : finishFromStartLimit(pn, p);
  };
  const links = relationships.map((r) => {
    const p = node(r.predId), q = node(r.succId);
    const lateAt = succLimit(r, true), earlyAt = succLimit(r, false);
    const early = earlyAt !== null && !fixed(q) ? latestPredFinish(r, earlyAt) : null;
    const late = lateAt !== null ? latestPredFinish(r, lateAt) : null;
    return {
      predId: r.predId,
      succId: r.succId,
      type: r.type,
      lag: r.lag,
      freeFloat: early === null ? null : noNegZero(countWorkdaysN(p.cal, p.ef, early)),
      totalFloat: late === null ? null : noNegZero(countWorkdaysN(p.cal, p.ef, late)),
      driving: inForward(r) && dates.get(r.succId).drivenBy.includes(linkLabel(r))
    };
  });
  const linkKey2 = (predId, succId, type) => `${predId}	${succId}	${type}`;
  const linkOf = new Map(links.map((l) => [linkKey2(l.predId, l.succId, l.type), l]));
  const floatOfLink = (r) => linkOf.get(linkKey2(r.predId, r.succId, r.type));
  const totalOf = /* @__PURE__ */ new Map();
  const freeOf = /* @__PURE__ */ new Map();
  for (const n of nodes.values()) {
    if (!open(n)) continue;
    const startFloat = noNegZero(countWorkdaysN(n.cal, n.es, n.ls));
    const finishFloat = noNegZero(countWorkdaysN(n.cal, n.ef, n.lf));
    totalOf.set(n.a.id, from === "start" ? startFloat : from === "finish" ? finishFloat : Math.min(startFloat, finishFloat));
    let free = countWorkdaysN(n.cal, n.ef, finishFromFinishLimit(n, net.earlyFinishPoint));
    for (const r of n.succs) {
      const l = floatOfLink(r);
      if (l.freeFloat !== null) free = Math.min(free, l.freeFloat);
    }
    freeOf.set(n.a.id, noNegZero(free));
  }
  const onLongest = /* @__PURE__ */ new Set();
  const stack = [...nodes.values()].filter((n) => open(n) && !n.derived && n.ef === net.earlyFinishPoint).map((n) => n.a.id);
  while (stack.length) {
    const id = stack.pop();
    if (onLongest.has(id)) continue;
    onLongest.add(id);
    for (const r of node(id).preds) if (open(node(r.predId)) && floatOfLink(r).driving) stack.push(r.predId);
  }
  const longestPath = [...onLongest].sort((x, y) => {
    const a2 = node(x), b = node(y);
    return a2.es - b.es || a2.ef - b.ef || cmp6(x, y);
  });
  const pathOf = /* @__PURE__ */ new Map();
  const paths = [];
  const left = () => [...nodes.values()].filter((n) => open(n) && !pathOf.has(n.a.id));
  const linkOrder = (x, y) => {
    const a2 = floatOfLink(x), b = floatOfLink(y);
    const first = pathsBy === "freeFloat" ? byNumber(a2.freeFloat, b.freeFloat) || byNumber(a2.totalFloat, b.totalFloat) : byNumber(a2.totalFloat, b.totalFloat) || byNumber(a2.freeFloat, b.freeFloat);
    return first || totalOf.get(x.predId) - totalOf.get(y.predId) || cmp6(x.predId, y.predId) || typeRank2(x.type) - typeRank2(y.type);
  };
  for (let rest = left(); rest.length && paths.length < maxPaths; rest = left()) {
    const end = rest.sort((a2, b) => totalOf.get(a2.a.id) - totalOf.get(b.a.id) || b.ef - a2.ef || cmp6(a2.a.id, b.a.id))[0];
    const number = paths.length + 1;
    const chain = [];
    for (let n = end; n; ) {
      pathOf.set(n.a.id, number);
      chain.push(n.a.id);
      const next = n.preds.filter((r) => floatOfLink(r).totalFloat !== null && open(node(r.predId)) && !pathOf.has(r.predId)).sort(linkOrder)[0];
      n = next && node(next.predId);
    }
    paths.push({ path: number, activityIds: chain.reverse() });
  }
  const bands = { critical: 0, nearCritical: 0, float: 0 };
  const activities = [...nodes.values()].map((n) => {
    const id = n.a.id;
    if (!open(n)) {
      return {
        id,
        status: n.status,
        startFloat: null,
        finishFloat: null,
        totalFloat: null,
        freeFloat: null,
        critical: false,
        longestPath: false,
        band: null,
        path: null
      };
    }
    const totalFloat = totalOf.get(id);
    const critical = criticalBy === "longestPath" ? onLongest.has(id) : totalFloat <= criticalFloat;
    const band = critical ? "critical" : totalFloat <= nearCriticalFloat ? "nearCritical" : "float";
    bands[band]++;
    return {
      id,
      status: n.status,
      startFloat: noNegZero(countWorkdaysN(n.cal, n.es, n.ls)),
      finishFloat: noNegZero(countWorkdaysN(n.cal, n.ef, n.lf)),
      totalFloat,
      freeFloat: freeOf.get(id),
      critical,
      longestPath: onLongest.has(id),
      band,
      path: pathOf.get(id) ?? null
    };
  });
  return { cpm: net.result, activities, links, longestPath, paths, bands };
}

// ../../../hesiod-checks-api/src/schedule/engine/compare.ts
var GROUP = {
  added: "activity",
  deleted: "activity",
  name: "attribute",
  wbs: "attribute",
  type: "attribute",
  calendar: "attribute",
  constraint: "attribute",
  duration: "duration",
  remaining: "duration",
  actualStart: "progress",
  actualFinish: "progress",
  percentComplete: "progress",
  linkAdded: "logic",
  linkDeleted: "logic",
  lag: "logic"
};
var cmp7 = (a2, b) => a2 < b ? -1 : a2 > b ? 1 : 0;
var linkKey = (r) => `${r.predId} ${r.type} ${r.succId}`;
var asLink = (r) => ({ predId: r.predId, succId: r.succId, type: r.type, lag: r.lag });
var constraintText = (c) => c ? c.date ? `${c.type} ${c.date}` : c.type : null;
var constraintsText = (a2) => {
  const p = constraintText(a2.constraint), q = constraintText(a2.secondaryConstraint);
  return p === null && q === null ? null : q === null ? p : `${p ?? "none"}; secondary ${q}`;
};
var shown = (v) => v === null ? "none" : typeof v === "number" ? String(v) : `"${v}"`;
function listChanges(before, after) {
  const out2 = [];
  const push = (kind2, key, activityId, b, a2, message, relationship = null) => out2.push({ kind: kind2, group: GROUP[kind2], key, activityId, relationship, before: b, after: a2, message });
  const wbsB = new Map(before.wbs.map((w) => [w.id, w.code]));
  const wbsA = new Map(after.wbs.map((w) => [w.id, w.code]));
  const prev = new Map(before.activities.map((a2) => [a2.id, a2]));
  const next = new Map(after.activities.map((a2) => [a2.id, a2]));
  for (const a2 of after.activities) {
    const b = prev.get(a2.id);
    const id = a2.id;
    if (!b) {
      push("added", `added ${id}`, id, null, a2.name, `${id} "${a2.name}" is new`);
      continue;
    }
    const field = (kind2, word, x, y, what, unit = "") => {
      if (x !== y) push(kind2, `${word} ${id}`, id, x, y, `${id} ${what} changed from ${shown(x)}${unit} to ${shown(y)}${unit}`);
    };
    field("name", "name", b.name, a2.name, "name");
    field("wbs", "wbs", wbsB.get(b.wbsId) ?? b.wbsId, wbsA.get(a2.wbsId) ?? a2.wbsId, "WBS");
    field("type", "type", b.type, a2.type, "type");
    field("calendar", "calendar", b.calendarId, a2.calendarId, "calendar");
    field("duration", "duration", b.originalDuration, a2.originalDuration, "original duration", " workdays");
    field("remaining", "remaining", remainingDurationOf(b), remainingDurationOf(a2), "remaining duration", " workdays");
    field("constraint", "constraint", constraintsText(b), constraintsText(a2), "constraints");
    field("actualStart", "actual start", b.actualStart ?? null, a2.actualStart ?? null, "actual start");
    field("actualFinish", "actual finish", b.actualFinish ?? null, a2.actualFinish ?? null, "actual finish");
    field("percentComplete", "percent", b.percentComplete, a2.percentComplete, "percent complete");
  }
  for (const b of before.activities)
    if (!next.has(b.id)) push("deleted", `deleted ${b.id}`, b.id, b.name, null, `${b.id} "${b.name}" was deleted`);
  const lagB = new Map(before.relationships.map((r) => [linkKey(r), r.lag]));
  const keysA = new Set(after.relationships.map(linkKey));
  for (const r of after.relationships) {
    const k = linkKey(r), old = lagB.get(k);
    if (old === void 0) push("linkAdded", `link added ${k}`, r.succId, null, r.lag, `link ${k} lag ${r.lag} is new`, asLink(r));
    else if (old !== r.lag) push("lag", `lag ${k}`, r.succId, old, r.lag, `link ${k} lag changed from ${old} to ${r.lag}`, asLink(r));
  }
  for (const r of before.relationships) {
    const k = linkKey(r);
    if (!keysA.has(k)) push("linkDeleted", `link deleted ${k}`, r.succId, r.lag, null, `link ${k} was deleted`, asLink(r));
  }
  return out2.sort((x, y) => cmp7(x.activityId, y.activityId) || cmp7(x.key, y.key));
}

// ../../../hesiod-checks-api/src/schedule/engine/schedule-log.ts
var cmp8 = (a2, b) => a2 < b ? -1 : a2 > b ? 1 : 0;
var HARD_CONSTRAINTS = ["mandatoryStart", "mandatoryFinish"];
var constraintKind = (t) => HARD_CONSTRAINTS.includes(t) ? "hard" : t === "asLateAsPossible" ? "asLateAsPossible" : "soft";
function keeps(type, early, date) {
  if (type === "startOnOrAfter" || type === "finishOnOrAfter") return early >= date;
  if (type === "startOnOrBefore" || type === "finishOnOrBefore") return early <= date;
  return early === date;
}
function constraintEntries(acts, dates) {
  const out2 = [];
  for (const a2 of acts) {
    for (const [slot, c] of [["primary", a2.constraint], ["secondary", a2.secondaryConstraint]]) {
      if (!c) continue;
      const d = dates?.get(a2.id);
      const open = d !== void 0 && d.status !== "complete";
      const early = open ? c.type.startsWith("start") || c.type === "mandatoryStart" ? d.earlyStart : d.earlyFinish : null;
      const label = CONSTRAINT_LABELS[c.type];
      out2.push({
        activityId: a2.id,
        slot,
        type: c.type,
        label,
        date: c.date ?? null,
        kind: constraintKind(c.type),
        early,
        kept: early !== null && c.date !== void 0 ? keeps(c.type, early, c.date) : null,
        drives: open && d.drivenBy.includes(label)
      });
    }
  }
  return out2;
}
function softConstraints(s, result = null) {
  const acts = [...s.activities].sort((x, y) => cmp8(x.id, y.id));
  const dates = result ? new Map(result.activities.map((d) => [d.id, d])) : null;
  return constraintEntries(acts, dates).filter((c) => c.kind === "soft");
}

// ../../../hesiod-checks-api/src/schedule/engine/loading.ts
var floorDiv = (a2, b) => {
  const q = a2 / b;
  return a2 % b !== 0n && a2 < 0n !== b < 0n ? q - 1n : q;
};
function spreadEvenly(total, n) {
  if (!Number.isSafeInteger(total)) throw new RangeError(`spread total must be a whole number: ${total}`);
  if (!Number.isInteger(n) || n < 1) throw new RangeError(`spread needs one day or more: ${n}`);
  const t = BigInt(total), d = BigInt(n);
  const out2 = [];
  for (let i = 0; i < n; i++) out2.push(Number(floorDiv(t * BigInt(i + 1), d) - floorDiv(t * BigInt(i), d)));
  return out2;
}
function spreadDays(c, first, last) {
  if (last < first) return [first];
  const all = [];
  for (let n = first; n <= last; n++) all.push(n);
  const work = all.filter((n) => worksOn(c, n));
  return work.length ? work : all;
}

// ../../../hesiod-checks-api/src/schedule/engine/baselines.ts
function heldBaseline(s, role) {
  const id = s.baselineChoice?.[role];
  return id === void 0 ? null : s.baselines?.find((b) => b.id === id) ?? null;
}
var summaryBaseline = (s) => heldBaseline(s, "project") ?? heldBaseline(s, "primary");
function baselineDates(b) {
  return new Map(b.activities.map((a2) => [a2.id, { start: a2.start, finish: a2.finish, duration: a2.duration }]));
}

// ../../../hesiod-checks-api/src/schedule/engine/checks.ts
var DEFAULT_PROFILE = {
  off: ["SC-04", "SC-06"],
  contractNumber: null,
  contractStart: null,
  contractCompletion: null,
  interimDates: [],
  contractValue: null,
  costLoaded: true,
  categoryCodeType: "category",
  bidItemCodeType: "bidItem",
  allowedFileTypes: ["xer"],
  maxFormatVersion: null,
  fileNameFields: ["contract", "dataDate", "kind"],
  progressMode: "retainedLogic",
  criticalBy: "longestPath",
  durationType: "fixedDurationAndUnits",
  percentCompleteType: "physical",
  sameHoursPerDay: true,
  projectCalendarsOnly: true,
  singleCalendar: false,
  calendarNonWorkdays: null,
  holidays: [],
  maxDuration: 20,
  exemptCategories: ["procurement", "submittal", "curing"],
  durationExemptIds: [],
  procurementCategories: ["procurement"],
  maxProcurementCalendarDays: 60,
  longLeadCalendarDays: 90,
  activityCountRange: null,
  nameLength: 30,
  idLength: 10,
  requiredCodeTypes: ["bidItem", "responsibility", "location", "phase"],
  longLeadItems: [],
  openEndExemptIds: [],
  allowedRelationshipTypes: ["FS", "SS", "FF"],
  lagMode: "approval",
  approvedLags: [],
  lagLimit: 5,
  ownerFloatActivityId: null,
  nearCriticalFloat: 10,
  nearCriticalSharePercent: 50,
  bidItems: [],
  negativeCostCategories: [],
  costFreeCategories: ["submittal"],
  costFreeExemptIds: [],
  frontLoadTenths: 15,
  closeoutShares: [],
  updateCycle: { unit: "month", count: 1 },
  dataDateDay: null,
  outOfSequence: "report",
  approvedChanges: [],
  slipLimit: 10,
  slipPercent: null,
  narrativeSections: { baseline: [3, 4, 9], update: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
  dcmaHighFloat: 44,
  dcmaHighDuration: 44,
  dcmaLimitPercent: 5,
  dcmaFsPercent: 90,
  detailPlanningEnd: null,
  criticalPathTestDelay: 600,
  indexHundredths: 95,
  contractTimes: [],
  workDays: null,
  workHours: null,
  workWindows: [],
  shutdownLimits: [],
  ownerFurnished: [],
  longLeadSubmittals: []
};
var cmp9 = (a2, b) => a2 < b ? -1 : a2 > b ? 1 : 0;
var norm = (x) => x.toLowerCase().replace(/[^a-z0-9]/g, "");
var inList = (v, list) => v !== null && list.some((x) => norm(x) === v);
var isWork = (a2) => a2.type === "task" || a2.type === "resourceDependent";
var isNetwork = (a2) => a2.type !== "levelOfEffort" && a2.type !== "wbsSummary";
var complete = (c, a2) => c.dates.get(a2.id).status === "complete";
var startOf2 = (c, a2) => {
  const d = c.dates.get(a2.id);
  return d.actualStart ?? d.earlyStart;
};
var finishOf2 = (c, a2) => {
  const d = c.dates.get(a2.id);
  return d.actualFinish ?? d.earlyFinish;
};
var rel = (r) => ({ predId: r.predId, succId: r.succId, type: r.type, lag: r.lag });
var relKey = (r) => `${r.predId} ${r.type} ${r.succId}`;
function percentText(count, population) {
  if (population === 0) return `${count} of 0`;
  const tenths = Math.floor((2e3 * count + population) / (2 * population));
  return `${count} of ${population} (${Math.floor(tenths / 10)}.${tenths % 10}%)`;
}
function indexText(num3, den) {
  const sign = num3 < 0 !== den < 0 && num3 !== 0 ? "-" : "";
  const n = Math.abs(num3), d = Math.abs(den);
  const h = Math.floor((200 * n + d) / (2 * d));
  return `${sign}${Math.floor(h / 100)}.${String(h % 100).padStart(2, "0")}`;
}
function addMonths(date, count) {
  const y = Number(date.slice(0, 4)), m = Number(date.slice(5, 7)) - 1 + count, d = Number(date.slice(8, 10));
  const yy = y + Math.floor(m / 12), mm = (m % 12 + 12) % 12;
  const leap = yy % 4 === 0 && yy % 100 !== 0 || yy % 400 === 0;
  const last = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mm];
  return `${String(yy).padStart(4, "0")}-${String(mm + 1).padStart(2, "0")}-${String(Math.min(d, last)).padStart(2, "0")}`;
}
function compareVersions(a2, b) {
  const pa = a2.split(/[^0-9]+/).filter(Boolean).map(Number), pb = b.split(/[^0-9]+/).filter(Boolean).map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d !== 0) return d;
  }
  return 0;
}
var namesId = (text, id) => new RegExp(`(^|[^A-Za-z0-9])${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^A-Za-z0-9])`).test(text);
var act = (a2, message, key = a2.id) => ({ target: "activity", activityId: a2.id, key, message });
var proj = (key, message) => ({ target: "project", key, message });
var link = (r, message) => ({ target: "relationship", activityId: r.succId, relationship: rel(r), key: relKey(r), message });
var HARD = ["startOn", "finishOn", "mandatoryStart", "mandatoryFinish", "startOnOrBefore", "finishOnOrBefore"];
var constraintsOf2 = (a2) => [a2.constraint, a2.secondaryConstraint].filter((x) => x !== void 0);
var SC44_KINDS = /* @__PURE__ */ new Set(["added", "deleted", "name", "calendar", "duration", "constraint", "linkAdded", "linkDeleted", "lag"]);
var changesSince = (prev, cur) => listChanges(prev, cur).filter((k) => SC44_KINDS.has(k.kind)).map((k) => ({
  key: k.key,
  activityId: k.activityId,
  message: k.message,
  ...k.relationship ? { relationship: k.relationship } : {}
}));
var dcmaPopulation = (c) => c.acts.filter((a2) => !complete(c, a2) && isNetwork(a2) && !isMilestone(a2.type) && a2.originalDuration > 0);
var dcmaLinks = (c) => {
  const ids = new Set(dcmaPopulation(c).map((a2) => a2.id));
  return [...c.s.relationships].filter((r) => ids.has(r.succId)).sort((x, y) => cmp9(relKey(x), relKey(y)));
};
function dcmaRatio(c, count, population, limitPercent, items, extra = "", atLeast = false) {
  if (population === 0) return { skip: "no activities or relationships in the DCMA population" };
  const flagged = atLeast ? count * 100 < limitPercent * population : count * 100 > limitPercent * population;
  const metric = { count, population, text: percentText(count, population) };
  const severity = flagged ? "warning" : "info";
  const limit = atLeast ? `at least ${limitPercent}%` : `at most ${limitPercent}%`;
  return {
    metric,
    failed: flagged,
    findings: [
      { ...proj("summary", `${metric.text}; the limit is ${limit}${extra}`), severity, metric },
      ...items.map((f) => ({ ...f, severity }))
    ]
  };
}
var CHECKS = [
  {
    id: "SC-01",
    title: "Native file type",
    applies: ["baseline", "update"],
    run: (c) => {
      const sub = c.input.submission;
      if (!sub) return { skip: "no submission record" };
      const out2 = [];
      const type = sub.fileType.toLowerCase();
      if (!c.p.allowedFileTypes.map((t) => t.toLowerCase()).includes(type))
        out2.push(proj("type", `the file type is ${type}; the specification asks for ${c.p.allowedFileTypes.join(" or ")}`));
      if (c.p.maxFormatVersion !== null && sub.formatVersion !== void 0 && compareVersions(sub.formatVersion, c.p.maxFormatVersion) > 0)
        out2.push(proj("version", `the format version is ${sub.formatVersion}; the owner opens up to ${c.p.maxFormatVersion}`));
      return { findings: out2.map((f) => ({ ...f, severity: "error" })) };
    }
  },
  {
    id: "SC-02",
    title: "File naming",
    applies: ["baseline", "update"],
    run: (c) => {
      const sub = c.input.submission;
      if (!sub) return { skip: "no submission record" };
      const name = sub.fileName.toLowerCase();
      const out2 = [];
      for (const field of [...c.p.fileNameFields].sort()) {
        if (field === "contract" && c.p.contractNumber !== null && !name.includes(c.p.contractNumber.toLowerCase()))
          out2.push(proj("contract", `the file name does not carry the contract number ${c.p.contractNumber}`));
        const dd = c.s.project.dataDate;
        if (field === "dataDate" && dd !== void 0 && ![dd, dd.replace(/-/g, "_"), dd.replace(/-/g, "")].some((x) => name.includes(x)))
          out2.push(proj("dataDate", `the file name does not carry the data date ${dd}`));
        if (field === "kind" && !name.includes(c.kind))
          out2.push(proj("kind", `the file name does not say ${c.kind}`));
      }
      return { findings: out2.map((f) => ({ ...f, severity: "warning" })) };
    }
  },
  {
    id: "SC-03",
    title: "Progress calculation mode",
    applies: ["baseline", "update"],
    run: (c) => c.s.project.progressMode === c.p.progressMode ? {} : {
      findings: [{ ...proj("mode", `progress is calculated with ${c.s.project.progressMode}; the specification asks for ${c.p.progressMode}`), severity: "error" }]
    }
  },
  {
    id: "SC-04",
    title: "Critical path definition",
    applies: ["baseline", "update"],
    run: (c) => {
      const by = c.input.settings?.criticalBy;
      if (by === void 0) return { skip: "the file's critical path setting is not given" };
      return by === c.p.criticalBy ? {} : {
        findings: [{ ...proj("criticalBy", `critical activities are defined by ${by}; the specification asks for ${c.p.criticalBy}`), severity: "warning" }]
      };
    }
  },
  {
    id: "SC-05",
    title: "Calendar rules",
    applies: ["baseline", "update"],
    run: (c) => {
      const out2 = [];
      const def = c.s.project.defaultCalendarId;
      const used = [.../* @__PURE__ */ new Set([def, ...c.acts.map((a2) => a2.calendarId)])].sort(cmp9);
      const byId = new Map(c.s.calendars.map((k) => [k.id, k]));
      const cal = (id, key, severity, message) => ({ target: "calendar", ref: id, key: `${key} ${id}`, severity, message });
      const hours = byId.get(def).hoursPerDay;
      for (const id of used) {
        const k = byId.get(id);
        if (c.p.sameHoursPerDay && k.hoursPerDay !== hours)
          out2.push(cal(id, "a", "warning", `calendar ${id} works ${k.hoursPerDay} hours a day; the default calendar works ${hours}`));
        if (c.p.projectCalendarsOnly && k.scope !== "project")
          out2.push(cal(id, "b", "warning", `calendar ${id} is a ${k.scope} calendar shared from outside the project`));
        if (c.p.singleCalendar && id !== def)
          out2.push(cal(id, "c", "error", `calendar ${id} is in use; the specification allows one calendar`));
      }
      if (c.p.calendarNonWorkdays !== null) {
        const k = byId.get(def), w = c.cal(def);
        for (const d of c.p.calendarNonWorkdays)
          if (k.workweek.includes(d)) out2.push(cal(def, `d ${d}`, "error", `the default calendar works ${d}; the specification makes it a non-work day`));
        for (const h of [...c.p.holidays].sort())
          if (worksOn(w, dayNumber(h))) out2.push(cal(def, `d ${h}`, "error", `the default calendar works ${h}, a holiday in the specification`));
      }
      return { findings: out2 };
    }
  },
  {
    id: "SC-06",
    title: "Duration and percent-complete settings",
    applies: ["baseline", "update"],
    run: (c) => ({
      findings: c.acts.flatMap((a2) => [
        ...a2.durationType !== c.p.durationType ? [{ ...act(a2, `${a2.id} uses duration type ${a2.durationType}; the specification asks for ${c.p.durationType}`, `${a2.id} duration`), severity: "warning" }] : [],
        ...a2.percentCompleteType !== c.p.percentCompleteType ? [{ ...act(a2, `${a2.id} uses ${a2.percentCompleteType} percent complete; the specification asks for ${c.p.percentCompleteType}`, `${a2.id} percent`), severity: "warning" }] : []
      ])
    })
  },
  {
    id: "SC-10",
    title: "Maximum work activity duration",
    applies: ["baseline", "update"],
    run: (c) => ({
      findings: c.acts.filter((a2) => isWork(a2) && a2.originalDuration > c.p.maxDuration && !inList(c.category(a2.id), c.p.exemptCategories) && !c.p.durationExemptIds.includes(a2.id)).map((a2) => ({ ...act(a2, `${a2.id} runs ${a2.originalDuration} workdays; the limit is ${c.p.maxDuration}`), severity: "error" }))
    })
  },
  {
    id: "SC-11",
    title: "Maximum procurement activity duration",
    applies: ["baseline", "update"],
    run: (c) => {
      const out2 = [];
      for (const a2 of c.acts) {
        if (!inList(c.category(a2.id), c.p.procurementCategories) || a2.originalDuration < 1) continue;
        const w = c.cal(a2.calendarId), first = dayNumber(startOf2(c, a2));
        const days = finishFromN(w, nextWorkdayN(w, first), a2.originalDuration) - first + 1;
        if (days > c.p.maxProcurementCalendarDays)
          out2.push({ ...act(a2, `${a2.id} runs ${days} calendar days; the limit is ${c.p.maxProcurementCalendarDays}`), severity: "warning" });
        if (days > c.p.longLeadCalendarDays)
          out2.push({ ...act(a2, `${a2.id} is long lead at ${days} calendar days and should be shown as its own sequence`, `${a2.id} long lead`), severity: "info" });
      }
      return { findings: out2 };
    }
  },
  {
    id: "SC-12",
    title: "Minimum duration",
    applies: ["baseline", "update"],
    run: (c) => ({
      findings: c.acts.filter((a2) => !isMilestone(a2.type) && a2.originalDuration < 1).map((a2) => ({ ...act(a2, `${a2.id} has zero duration and is not a milestone`), severity: "error" }))
    })
  },
  {
    id: "SC-13",
    title: "Activity count",
    applies: ["baseline"],
    run: (c) => {
      const range = c.p.activityCountRange;
      if (range === null) return { skip: "the profile sets no activity count range" };
      const n = c.acts.filter((a2) => isWork(a2) || isMilestone(a2.type)).length;
      const metric = { count: n, population: n, text: `${n} activities` };
      return n >= range[0] && n <= range[1] ? { metric } : {
        metric,
        findings: [{ ...proj("count", `the schedule has ${n} activities; the range is ${range[0]} to ${range[1]}`), severity: "warning" }]
      };
    }
  },
  {
    id: "SC-14",
    title: "Activity names",
    applies: ["baseline", "update"],
    run: (c) => {
      const out2 = [];
      const seen = /* @__PURE__ */ new Map();
      for (const a2 of c.acts) {
        if (!isMilestone(a2.type) && /^\s*(start|continue|complete|completion)(\s*[-#]?\s*\d+)?\s*$/i.test(a2.name))
          out2.push({ ...act(a2, `${a2.id} is named only "${a2.name.trim()}"`, `${a2.id} a`), severity: "error" });
        if (a2.name.length > c.p.nameLength)
          out2.push({ ...act(a2, `${a2.id} name runs ${a2.name.length} characters; check the first ${c.p.nameLength} read alone`, `${a2.id} b`), severity: "warning" });
        const k = `${a2.wbsId}\0${a2.name.trim().toLowerCase()}`;
        seen.set(k, [...seen.get(k) ?? [], a2]);
      }
      for (const group of seen.values())
        if (group.length > 1)
          for (const a2 of group)
            out2.push({ ...act(a2, `${a2.id} shares its name with ${group.filter((x) => x !== a2).map((x) => x.id).join(", ")} under WBS ${a2.wbsId}`, `${a2.id} c`), severity: "warning" });
      return { findings: out2 };
    }
  },
  {
    id: "SC-15",
    title: "Activity id length and form",
    applies: ["baseline", "update"],
    run: (c) => ({
      findings: c.acts.filter((a2) => a2.id.length > c.p.idLength || !/^[A-Za-z0-9.-]+$/.test(a2.id)).map((a2) => ({ ...act(a2, a2.id.length > c.p.idLength ? `${a2.id} is ${a2.id.length} characters; the limit is ${c.p.idLength}` : `${a2.id} has characters other than letters, digits, hyphen and period`), severity: "warning" }))
    })
  },
  {
    id: "SC-16",
    title: "Required activity codes",
    applies: ["baseline", "update"],
    run: (c) => {
      const out2 = [];
      for (const key of c.p.requiredCodeTypes) {
        const severity = norm(key) === norm(c.p.bidItemCodeType) && c.p.costLoaded && !c.p.off.includes("SC-30") ? "error" : "warning";
        const has = c.acts.filter((a2) => a2.type !== "wbsSummary").map((a2) => [a2, c.codeValue(key, a2.id)]);
        if (has[0]?.[1] === null) {
          out2.push({ target: "item", ref: key, key: `type ${key}`, severity, message: `the schedule has no ${key} code` });
          continue;
        }
        for (const [a2, values] of has) {
          if (values.length === 0) out2.push({ ...act(a2, `${a2.id} has no ${key} code`, `${a2.id} ${key}`), severity });
          else if (values.length > 1) out2.push({ ...act(a2, `${a2.id} has ${values.length} ${key} codes`, `${a2.id} ${key}`), severity });
        }
      }
      return { findings: out2 };
    }
  },
  {
    id: "SC-17",
    title: "Required milestones",
    applies: ["baseline", "update"],
    run: (c) => {
      const out2 = [];
      const net = c.acts.filter(isNetwork);
      if (net.length > 0) {
        const first = net.reduce((m, a2) => startOf2(c, a2) < m ? startOf2(c, a2) : m, startOf2(c, net[0]));
        const firsts = net.filter((a2) => startOf2(c, a2) === first && a2.type === "startMilestone");
        if (firsts.length === 0) out2.push(proj("a", `the first activity is not a start milestone`));
        else if (c.p.contractStart !== null && first !== c.p.contractStart)
          out2.push({ ...act(firsts[0], `${firsts[0].id} starts ${first}; the contract starts ${c.p.contractStart}`, "a") });
        const last = net.reduce((m, a2) => finishOf2(c, a2) > m ? finishOf2(c, a2) : m, finishOf2(c, net[0]));
        if (!net.some((a2) => finishOf2(c, a2) === last && a2.type === "finishMilestone"))
          out2.push(proj("b", `the last activity is not a finish milestone`));
      }
      for (const d of [...c.p.interimDates].sort((x, y) => cmp9(x.date, y.date) || cmp9(x.name, y.name))) {
        const ms = d.activityId !== void 0 ? c.acts.filter((a2) => a2.id === d.activityId && isMilestone(a2.type)) : c.acts.filter((a2) => isMilestone(a2.type) && (constraintsOf2(a2).some((k) => k.date === d.date) || startOf2(c, a2) === d.date || finishOf2(c, a2) === d.date));
        if (ms.length === 0) out2.push({ target: "item", ref: d.name, key: `c ${d.name}`, message: `no milestone carries the contract date ${d.name} (${d.date})` });
      }
      if (c.kind === "baseline" && c.p.contractStart !== null && c.s.project.dataDate !== c.p.contractStart)
        out2.push(proj("d", `the baseline data date is ${c.s.project.dataDate ?? "not set"}; the contract starts ${c.p.contractStart}`));
      return { findings: out2.map((f) => ({ ...f, severity: "error" })) };
    }
  },
  {
    id: "SC-18",
    title: "Long-lead procurement shown",
    applies: ["baseline"],
    run: (c) => {
      if (c.p.longLeadItems.length === 0) return { skip: "the profile lists no long-lead items" };
      const out2 = [];
      for (const item of [...c.p.longLeadItems].sort((x, y) => cmp9(x.name, y.name))) {
        const f = { target: "item", ref: item.name, key: item.name, severity: "warning" };
        if (!c.dates.has(item.installActivityId)) {
          out2.push({ ...f, message: `${item.name}: the installing activity ${item.installActivityId} is not in the schedule` });
          continue;
        }
        const seen = /* @__PURE__ */ new Set(), stack = [item.installActivityId];
        let found = false;
        while (stack.length && !found) {
          for (const r of c.preds.get(stack.pop()) ?? []) {
            if (seen.has(r.predId)) continue;
            seen.add(r.predId);
            if (inList(c.category(r.predId), c.p.procurementCategories)) found = true;
            stack.push(r.predId);
          }
        }
        if (!found) out2.push({ ...f, activityId: item.installActivityId, message: `${item.name}: no procurement activity leads to ${item.installActivityId}` });
      }
      return { findings: out2 };
    }
  },
  {
    id: "SC-20",
    title: "Open ends",
    applies: ["baseline", "update"],
    run: (c) => {
      const out2 = [];
      for (const a2 of c.acts) {
        if (!isNetwork(a2) || c.kind === "update" && complete(c, a2) || c.p.openEndExemptIds.includes(a2.id)) continue;
        if (a2 !== c.startMilestone && !c.preds.get(a2.id)?.length)
          out2.push({ ...act(a2, `${a2.id} has no predecessor`, `${a2.id} predecessor`), severity: "error" });
        if (a2 !== c.finishMilestone && !c.succs.get(a2.id)?.length)
          out2.push({ ...act(a2, `${a2.id} has no successor`, `${a2.id} successor`), severity: "error" });
      }
      return { findings: out2 };
    }
  },
  {
    id: "SC-21",
    title: "Dangling activities",
    applies: ["baseline", "update"],
    run: (c) => {
      const out2 = [];
      for (const a2 of c.acts) {
        if (!isNetwork(a2) || isMilestone(a2.type) || c.kind === "update" && complete(c, a2)) continue;
        const ps = c.preds.get(a2.id) ?? [], ss = c.succs.get(a2.id) ?? [];
        if (ps.length && !ps.some((r) => r.type === "FS" || r.type === "SS"))
          out2.push({ ...act(a2, `${a2.id} has no finish-to-start or start-to-start predecessor, so its start is open`, `${a2.id} start`), severity: "error" });
        if (ss.length && !ss.some((r) => r.type === "FS" || r.type === "FF"))
          out2.push({ ...act(a2, `${a2.id} has no finish-to-start or finish-to-finish successor, so its finish is open`, `${a2.id} finish`), severity: "error" });
      }
      return { findings: out2 };
    }
  },
  {
    id: "SC-22",
    title: "Relationship types allowed",
    applies: ["baseline", "update"],
    run: (c) => ({
      findings: c.s.relationships.filter((r) => !c.p.allowedRelationshipTypes.includes(r.type)).map((r) => ({ ...link(r, `${relKey(r)} is a ${r.type} link; the specification allows ${c.p.allowedRelationshipTypes.join(", ")}`), severity: "error" }))
    })
  },
  {
    id: "SC-23",
    title: "Leads (negative lags)",
    applies: ["baseline", "update"],
    run: (c) => ({
      findings: c.s.relationships.filter((r) => r.lag < 0).map((r) => ({ ...link(r, `${relKey(r)} has a lead of ${-r.lag} workdays`), severity: "error" }))
    })
  },
  {
    id: "SC-24",
    title: "Positive lags",
    applies: ["baseline", "update"],
    run: (c) => {
      const approved = new Set(c.p.approvedLags.map(relKey));
      const lags = c.s.relationships.filter((r) => r.lag > 0);
      if (c.p.lagMode === "none")
        return { findings: lags.map((r) => ({ ...link(r, `${relKey(r)} has a lag of ${r.lag} workdays; model the wait as an activity`), severity: "error" })) };
      if (c.p.lagMode === "approval")
        return { findings: lags.filter((r) => !approved.has(relKey(r))).map((r) => ({ ...link(r, `${relKey(r)} has a lag of ${r.lag} workdays that is not approved`), severity: "warning" })) };
      return { findings: lags.filter((r) => r.lag > c.p.lagLimit).map((r) => ({ ...link(r, `${relKey(r)} has a lag of ${r.lag} workdays; the limit is ${c.p.lagLimit}`), severity: "warning" })) };
    }
  },
  {
    id: "SC-25",
    title: "Constraints limited to contract dates",
    applies: ["baseline", "update"],
    run: (c) => {
      const contract = new Set([c.p.contractStart, c.p.contractCompletion, ...c.p.interimDates.map((d) => d.date)].filter((d) => d !== null));
      const out2 = [];
      for (const a2 of c.acts)
        for (const k of constraintsOf2(a2)) {
          if (k.type === "asLateAsPossible") {
            out2.push(act(a2, `${a2.id} is held as late as possible, a zero-float constraint`, `${a2.id} b ${k.type}`));
            continue;
          }
          if (!contract.has(k.date)) out2.push(act(a2, `${a2.id} has a ${k.type} constraint on ${k.date}, which is not a contract date`, `${a2.id} a ${k.type}`));
          if ((k.type === "mandatoryStart" || k.type === "mandatoryFinish") && !(k.type === "mandatoryStart" && a2 === c.startMilestone))
            out2.push(act(a2, `${a2.id} has a ${k.type} constraint, which overrides logic`, `${a2.id} c ${k.type}`));
        }
      return { findings: out2.map((f) => ({ ...f, severity: "error" })) };
    }
  },
  {
    id: "SC-26",
    title: "Contract finish shows float",
    applies: ["baseline", "update"],
    run: (c) => {
      const out2 = [];
      const fm = c.finishMilestone, want = c.p.contractCompletion;
      const limits = (d) => d !== void 0 && (want === null || d === want);
      if (fm === null) out2.push(proj("milestone", `the schedule has no finish milestone to carry the contract completion date`));
      else if (!constraintsOf2(fm).some((k) => (k.type === "finishOnOrBefore" || k.type === "finishOn" || k.type === "mandatoryFinish") && limits(k.date)) && !limits(c.s.project.mustFinishBy))
        out2.push(act(fm, `${fm.id} does not carry the contract completion date${want ? ` ${want}` : ""} as a late-finish limit`));
      if (c.p.ownerFloatActivityId !== null && !c.dates.has(c.p.ownerFloatActivityId))
        out2.push(proj("float", `the owner float activity ${c.p.ownerFloatActivityId} is not in the schedule`));
      return { findings: out2.map((f) => ({ ...f, severity: "error" })) };
    }
  },
  {
    id: "SC-27",
    title: "Baseline within contract time",
    applies: ["baseline"],
    run: (c) => {
      if (c.p.contractCompletion === null) return { skip: "the profile sets no contract completion date" };
      return c.cpm.earlyFinish <= c.p.contractCompletion ? {} : {
        findings: [{ ...proj("finish", `the baseline finishes ${c.cpm.earlyFinish}, after the contract completion date ${c.p.contractCompletion}`), severity: "error" }]
      };
    }
  },
  {
    id: "SC-28",
    title: "Critical and near-critical share",
    applies: ["baseline"],
    run: (c) => {
      const open = c.acts.filter((a2) => isNetwork(a2) && !complete(c, a2));
      if (open.length === 0) return { skip: "no incomplete activities" };
      const near = open.filter((a2) => c.dates.get(a2.id).totalFloat <= c.p.nearCriticalFloat).length;
      const metric = { count: near, population: open.length, text: percentText(near, open.length) };
      return near * 100 <= c.p.nearCriticalSharePercent * open.length ? { metric } : {
        metric,
        findings: [{ ...proj("share", `${metric.text} of incomplete activities have ${c.p.nearCriticalFloat} workdays of float or less; the limit is ${c.p.nearCriticalSharePercent}%`), severity: "warning", metric }]
      };
    }
  },
  {
    id: "SC-29",
    title: "Soft constraints listed for review",
    applies: ["baseline", "update"],
    run: (c) => {
      const byId = new Map(c.acts.map((a2) => [a2.id, a2]));
      const found = softConstraints(c.s, c.cpm).map((k) => {
        const held = k.kept === null ? "it is complete" : k.kept ? k.drives ? "the early dates keep it and it sets them" : "the early dates keep it" : `the early ${k.type.startsWith("start") ? "start" : "finish"} ${k.early} does not keep it`;
        return {
          ...act(byId.get(k.activityId), `${k.activityId} has a ${k.label} constraint on ${k.date}${k.slot === "secondary" ? " (secondary)" : ""}; ${held}`, `${k.activityId} ${k.slot} ${k.type}`),
          severity: "info"
        };
      });
      return { findings: found, failed: false };
    }
  },
  {
    id: "SC-30",
    title: "Cost total equals contract value",
    applies: ["baseline", "update"],
    run: (c) => {
      if (!c.p.costLoaded) return { skip: "the schedule is not cost-loaded" };
      if (c.p.contractValue === null) return { skip: "the profile sets no contract value" };
      const total = [...c.cost.values()].reduce((x, y) => x + y, 0);
      const diff = total - c.p.contractValue;
      return diff === 0 ? {} : {
        findings: [{ ...proj("total", `the schedule carries ${total} cents; the contract value is ${c.p.contractValue} cents, a difference of ${diff}`), severity: "error" }]
      };
    }
  },
  {
    id: "SC-31",
    title: "Cost per bid item equals bid value",
    applies: ["baseline", "update"],
    run: (c) => {
      if (c.p.bidItems.length === 0) return { skip: "the profile lists no bid items" };
      const out2 = [];
      const sums = /* @__PURE__ */ new Map();
      for (const a2 of c.acts) {
        const cost = c.cost.get(a2.id) ?? 0;
        const items = c.codeValue(c.p.bidItemCodeType, a2.id) ?? [];
        if (items.length === 0) {
          if (cost !== 0) out2.push(act(a2, `${a2.id} carries ${cost} cents and no bid item`));
          continue;
        }
        sums.set(items[0], (sums.get(items[0]) ?? 0) + cost);
      }
      for (const item of [...c.p.bidItems].sort((x, y) => cmp9(x.code, y.code))) {
        const sum = sums.get(norm(item.code)) ?? 0;
        if (sum !== item.valueCents)
          out2.push({ target: "item", ref: item.code, key: `item ${item.code}`, message: `bid item ${item.code} carries ${sum} cents; its value is ${item.valueCents}, a difference of ${sum - item.valueCents}` });
      }
      return { findings: out2.map((f) => ({ ...f, severity: "error" })) };
    }
  },
  {
    id: "SC-32",
    title: "No negative cost",
    applies: ["baseline", "update"],
    run: (c) => ({
      findings: c.acts.filter((a2) => (c.cost.get(a2.id) ?? 0) < 0 && !inList(c.category(a2.id), c.p.negativeCostCategories)).map((a2) => ({ ...act(a2, `${a2.id} carries a negative cost of ${c.cost.get(a2.id)} cents`), severity: "error" }))
    })
  },
  {
    id: "SC-33",
    title: "Activities that must not carry cost",
    applies: ["baseline", "update"],
    run: (c) => ({
      findings: c.acts.filter((a2) => (c.cost.get(a2.id) ?? 0) !== 0 && inList(c.category(a2.id), c.p.costFreeCategories) && !c.p.costFreeExemptIds.includes(a2.id)).map((a2) => ({ ...act(a2, `${a2.id} carries ${c.cost.get(a2.id)} cents in a category that must carry none`), severity: "error" }))
    })
  },
  {
    id: "SC-34",
    title: "Work activities carry cost",
    applies: ["baseline"],
    run: (c) => {
      if (!c.p.costLoaded) return { skip: "the schedule is not cost-loaded" };
      return {
        findings: c.acts.filter((a2) => isWork(a2) && (c.cost.get(a2.id) ?? 0) === 0 && !inList(c.category(a2.id), c.p.costFreeCategories)).map((a2) => ({ ...act(a2, `${a2.id} is a work activity with no cost`), severity: "warning" }))
      };
    }
  },
  {
    id: "SC-35",
    title: "Front-end loading",
    applies: ["baseline"],
    run: (c) => {
      const s0 = dayNumber(c.s.project.dataDate ?? c.s.project.start), f0 = dayNumber(c.cpm.earlyFinish);
      const len = f0 - s0 + 1;
      const inQuarter = (n) => (n - s0) * 4 < len;
      let costAll = 0, costQ = 0, workAll = 0, workQ = 0;
      for (const a2 of c.acts) {
        if (!isWork(a2)) continue;
        const days = spreadDays(c.cal(a2.calendarId), dayNumber(startOf2(c, a2)), dayNumber(finishOf2(c, a2)));
        const parts = spreadEvenly(c.cost.get(a2.id) ?? 0, days.length);
        days.forEach((n, i) => {
          workAll++;
          costAll += parts[i];
          if (inQuarter(n)) {
            workQ++;
            costQ += parts[i];
          }
        });
      }
      if (costAll <= 0 || workAll === 0) return { skip: "the schedule carries no cost on work activities" };
      const metric = { count: costQ, population: costAll, text: `cost ${percentText(costQ, costAll)}, work ${percentText(workQ, workAll)}` };
      return costQ * workAll * 10 <= c.p.frontLoadTenths * workQ * costAll ? { metric } : {
        metric,
        findings: [{ ...proj("quarter", `the first quarter earns ${percentText(costQ, costAll)} of the cost and holds ${percentText(workQ, workAll)} of the work days; review the cost loading`), severity: "warning", metric }]
      };
    }
  },
  {
    id: "SC-36",
    title: "Closeout activities carry cost",
    applies: ["baseline"],
    run: (c) => {
      if (c.p.closeoutShares.length === 0) return { skip: "the profile lists no closeout shares" };
      if (c.p.contractValue === null) return { skip: "the profile sets no contract value" };
      const out2 = [];
      for (const k of [...c.p.closeoutShares].sort((x, y) => cmp9(x.activityId, y.activityId))) {
        const cost = c.cost.get(k.activityId) ?? 0;
        if (!c.dates.has(k.activityId))
          out2.push({ target: "item", ref: k.activityId, key: k.activityId, message: `the closeout activity ${k.activityId} is not in the schedule` });
        else if (cost * 1e4 < k.basisPoints * c.p.contractValue)
          out2.push({ target: "activity", activityId: k.activityId, key: k.activityId, message: `${k.activityId} carries ${cost} cents, under ${k.basisPoints / 100}% of the contract value` });
      }
      return { findings: out2.map((f) => ({ ...f, severity: "warning" })) };
    }
  },
  {
    id: "SC-40",
    title: "Update cycle",
    applies: ["update"],
    run: (c) => {
      const dd = c.s.project.dataDate;
      if (dd === void 0) return { skip: "the schedule has no data date" };
      const out2 = [];
      const series = [.../* @__PURE__ */ new Set([...c.input.priorDataDates ?? [], ...c.input.previous?.project.dataDate ? [c.input.previous.project.dataDate] : [], dd])].sort();
      const { unit, count } = c.p.updateCycle;
      for (let i = 1; i < series.length; i++) {
        const a2 = series[i - 1], b = series[i];
        const latest = unit === "month" ? addMonths(a2, count) : null;
        const over = latest !== null ? b > latest : dayNumber(b) - dayNumber(a2) > count;
        if (over) out2.push({ ...proj(`gap ${a2}`, `the update after ${a2} has data date ${b}, more than ${count} ${unit}${count === 1 ? "" : "s"} later; a period is missing`), severity: "error" });
      }
      if (c.p.dataDateDay !== null && Number(dd.slice(8, 10)) !== c.p.dataDateDay)
        out2.push({ ...proj("day", `the data date ${dd} is not on day ${c.p.dataDateDay} of the month`), severity: "warning" });
      return { findings: out2 };
    }
  },
  {
    id: "SC-41",
    title: "Invalid dates",
    applies: ["update"],
    run: (c) => {
      const dd = c.s.project.dataDate;
      if (dd === void 0) return { skip: "the schedule has no data date" };
      return { findings: invalidDates(c, c.acts, dd).map((f) => ({ ...f, severity: "error" })) };
    }
  },
  {
    id: "SC-42",
    title: "Out-of-sequence progress",
    applies: ["update"],
    run: (c) => ({
      findings: c.cpm.outOfSequence.map((o) => {
        const r = c.s.relationships.find((x) => x.predId === o.predId && x.succId === o.activityId && x.type === o.type);
        return { ...link(r, `${o.activityId} progressed before its link from ${o.predId} (${o.type} ${o.lag}) was met`), severity: c.p.outOfSequence === "forbid" ? "error" : "warning" };
      })
    })
  },
  {
    id: "SC-43",
    title: "Unstarted remaining duration",
    applies: ["update"],
    run: (c) => ({
      findings: c.acts.filter((a2) => a2.actualStart === void 0 && remainingDurationOf(a2) !== a2.originalDuration).map((a2) => ({ ...act(a2, `${a2.id} has not started and its remaining duration ${remainingDurationOf(a2)} differs from its original ${a2.originalDuration}`), severity: "error" }))
    })
  },
  {
    id: "SC-44",
    title: "Changes since the previous schedule",
    applies: ["update"],
    run: (c) => {
      const changes = c.changes();
      if (changes === null) return { skip: "no previous schedule" };
      const approved = new Set(c.p.approvedChanges);
      return {
        findings: changes.filter((k) => !approved.has(k.key)).map((k) => ({
          target: k.relationship ? "relationship" : "activity",
          activityId: k.activityId,
          relationship: k.relationship ? rel(k.relationship) : null,
          key: k.key,
          message: k.message,
          severity: "warning"
        }))
      };
    }
  },
  {
    id: "SC-45",
    title: "Revision trigger",
    applies: ["update"],
    run: (c) => {
      const dd = c.s.project.dataDate;
      if (dd === void 0) return { skip: "the schedule has no data date" };
      const w = c.cal(c.s.project.defaultCalendarId);
      const remaining = countWorkdaysN(w, dayNumber(dd), dayNumber(c.cpm.earlyFinish) + 1);
      const limit = c.p.slipPercent === null ? c.p.slipLimit : Math.min(c.p.slipLimit, Math.floor(c.p.slipPercent * remaining / 100));
      const out2 = [];
      const test = (name, contract, forecast, activityId) => {
        const slip = countWorkdaysN(w, dayNumber(contract) + 1, dayNumber(forecast) + 1);
        if (slip > limit)
          out2.push({
            target: activityId ? "activity" : "project",
            activityId,
            key: name,
            severity: "warning",
            message: `${name} is forecast ${forecast}, ${slip} workdays past the contract date ${contract}; the limit is ${limit}, so a revised schedule or recovery plan is due`
          });
      };
      if (c.p.contractCompletion !== null) test("completion", c.p.contractCompletion, c.finishMilestone ? finishOf2(c, c.finishMilestone) : c.cpm.earlyFinish, c.finishMilestone?.id ?? null);
      for (const d of [...c.p.interimDates].sort((x, y) => cmp9(x.name, y.name)))
        if (d.activityId !== void 0 && c.dates.has(d.activityId)) {
          const a2 = c.acts.find((x) => x.id === d.activityId);
          test(d.name, d.date, finishOf2(c, a2), a2.id);
        }
      return { findings: out2 };
    }
  },
  {
    id: "SC-50",
    title: "Narrative report present and complete",
    applies: ["baseline", "update"],
    run: (c) => {
      const sub = c.input.submission;
      if (!sub) return { skip: "no submission record" };
      const sections = c.kind === "baseline" ? c.p.narrativeSections.baseline : c.p.narrativeSections.update;
      const n = sub.narrative;
      if (!n) return { findings: [{ ...proj("narrative", `the submission carries no narrative`), severity: "error" }] };
      const out2 = [];
      const want = /* @__PURE__ */ new Map();
      const dd = c.s.project.dataDate;
      const prevDd = c.input.previous?.project.dataDate ?? [...c.input.priorDataDates ?? []].sort().at(-1);
      if (dd !== void 0 && prevDd !== void 0)
        want.set(1, c.acts.filter((a2) => [a2.actualStart, a2.actualFinish].some((x) => x !== void 0 && x >= prevDd && x < dd)).map((a2) => a2.id));
      want.set(3, c.float().longestPath.filter((id) => c.dates.get(id).status !== "complete"));
      const ch = c.changes();
      if (ch !== null) want.set(6, [...new Set(ch.map((k) => k.activityId))].sort(cmp9));
      want.set(7, [...new Set(c.cpm.outOfSequence.map((o) => o.activityId))].sort(cmp9));
      for (const sec of [...sections].sort((x, y) => x - y)) {
        const text = n[sec];
        if (text === void 0 || text.trim() === "") {
          out2.push({ ...proj(`section ${sec}`, `narrative section ${sec} is missing or empty`), severity: "warning" });
          continue;
        }
        for (const id of want.get(sec) ?? [])
          if (!namesId(text, id))
            out2.push({ target: "activity", activityId: id, key: `section ${sec} ${id}`, severity: "warning", message: `narrative section ${sec} does not name ${id}` });
      }
      return { findings: out2 };
    }
  },
  // The project's own requirements: contract times, work days and hours, work windows, listed items.
  {
    id: "SC-60",
    title: "Contract times met",
    applies: ["baseline", "update"],
    run: (c) => {
      if (c.p.contractTimes.length === 0) return { skip: "the profile sets no contract times" };
      const start = c.p.contractStart ?? (c.startMilestone ? startOf2(c, c.startMilestone) : c.s.project.start);
      const substantial = milestoneFor(c, { milestone: "substantial", name: "Substantial Completion", activityId: c.p.contractTimes.find((t) => t.milestone === "substantial")?.activityId ?? null });
      const out2 = [];
      for (const t of [...c.p.contractTimes].sort((x, y) => cmp9(x.ref, y.ref))) {
        const f = { target: "item", ref: t.ref, key: t.ref, severity: "error" };
        const ms = milestoneFor(c, t);
        if (ms === null) {
          out2.push({ ...f, message: `no milestone carries ${t.name} (${t.ref})` });
          continue;
        }
        if (t.from === "substantial" && substantial === null) {
          out2.push({ ...f, message: `${t.name} counts from Substantial Completion, which no milestone carries` });
          continue;
        }
        const base = dayNumber(t.from === "start" ? start : finishOf2(c, substantial)) + (t.from === "start" ? 0 : 1);
        let end;
        if (t.dayKind === "calendar") end = base + t.days - 1;
        else {
          const k = c.cal(c.s.project.defaultCalendarId);
          end = finishFromN(k, nextWorkdayN(k, base), t.days);
        }
        const forecast = finishOf2(c, ms), allowed = dateOf(end);
        const g = { ...f, target: "activity", activityId: ms.id };
        if (forecast <= allowed) {
          out2.push({ ...g, severity: "info", message: `${ms.id} ${t.name} is forecast ${forecast}, within the contract time ending ${allowed}` });
          continue;
        }
        const late = dayNumber(forecast) - end;
        const ld = t.ldCentsPerDay !== null ? `; liquidated damages at ${moneyText(t.ldCentsPerDay)} a day come to ${moneyText(late * t.ldCentsPerDay)}` : "";
        out2.push({ ...g, message: `${ms.id} ${t.name} is forecast ${forecast}, ${late} calendar days after the contract time ends ${allowed}${ld}` });
      }
      return { findings: out2 };
    }
  },
  {
    id: "SC-61",
    title: "Work days and hours",
    applies: ["baseline", "update"],
    run: (c) => {
      const { workDays, workHours } = c.p;
      if (workDays === null && workHours === null) return { skip: "the profile sets no work days or hours" };
      const out2 = [];
      const used = [...new Set(c.acts.filter(isNetwork).map((a2) => a2.calendarId ?? c.s.project.defaultCalendarId))].sort(cmp9);
      for (const id of used) {
        const k = c.cal(id);
        if (workDays !== null)
          WEEKDAYS.forEach((d, i) => {
            if (k.week[i] && !workDays.days.includes(d))
              out2.push({ target: "calendar", ref: id, key: `${id} ${d}`, severity: "error", message: `calendar ${id} works on ${d}; the specification (${workDays.ref}) allows ${workDays.days.join(", ")}` });
          });
        if (workHours !== null) {
          const span2 = minutes4(workHours.end) - minutes4(workHours.start);
          if (k.hoursPerDay * 60 > span2)
            out2.push({ target: "calendar", ref: id, key: `${id} hours`, severity: "warning", message: `calendar ${id} works ${k.hoursPerDay} hours a day; the specification (${workHours.ref}) allows ${workHours.start} to ${workHours.end}` });
        }
      }
      return { findings: out2 };
    }
  },
  {
    id: "SC-62",
    title: "Work windows and shutdown limits",
    applies: ["baseline", "update"],
    run: (c) => {
      if (c.p.workWindows.length === 0 && c.p.shutdownLimits.length === 0) return { skip: "the profile sets no work windows or shutdown limits" };
      const out2 = [];
      for (const w of [...c.p.workWindows].sort((x, y) => cmp9(x.ref, y.ref))) {
        const acts = matching(c, w.keywords);
        if (acts.length === 0) {
          out2.push({ target: "item", ref: w.ref, key: w.ref, severity: "warning", message: `no activity name holds "${w.keywords.join(" ")}" for the ${w.name} (${w.ref})` });
          continue;
        }
        const inside = (md) => w.from <= w.to ? md >= w.from && md <= w.to : md >= w.from || md <= w.to;
        for (const a2 of acts.filter((x) => !complete(c, x))) {
          const s = startOf2(c, a2), f = finishOf2(c, a2);
          for (let n = dayNumber(s); n <= dayNumber(f); n++) {
            if (inside(dateOf(n).slice(5)) === (w.mode === "inside")) continue;
            out2.push({ ...act(a2, `${a2.id} runs ${s} to ${f}, ${w.mode === "inside" ? "outside" : "inside"} the ${w.name} (${w.from} to ${w.to}) on ${dateOf(n)}`, `${w.ref} ${a2.id}`), severity: "error" });
            break;
          }
        }
      }
      for (const l of [...c.p.shutdownLimits].sort((x, y) => cmp9(x.ref, y.ref))) {
        const acts = matching(c, l.keywords);
        if (acts.length === 0) {
          out2.push({ target: "item", ref: l.ref, key: l.ref, severity: "warning", message: `no activity name holds "${l.keywords.join(" ")}" for the ${l.name} (${l.ref})` });
          continue;
        }
        for (const a2 of acts) {
          const hours = a2.originalDuration * c.cal(a2.calendarId ?? c.s.project.defaultCalendarId).hoursPerDay;
          if (hours > l.maxHours) out2.push({ ...act(a2, `${a2.id} lasts ${hours} hours; the ${l.name} (${l.ref}) is ${l.maxHours} hours`, `${l.ref} ${a2.id}`), severity: "error" });
        }
      }
      return { findings: out2 };
    }
  },
  {
    id: "SC-63",
    title: "Owner-furnished items shown",
    applies: ["baseline", "update"],
    run: (c) => c.p.ownerFurnished.length === 0 ? { skip: "the profile lists no owner-furnished items" } : { findings: listedItems(c, c.p.ownerFurnished, "owner-furnished") }
  },
  {
    id: "SC-64",
    title: "Long-lead submittals shown",
    applies: ["baseline", "update"],
    run: (c) => c.p.longLeadSubmittals.length === 0 ? { skip: "the profile lists no long-lead submittals" } : { findings: listedItems(c, c.p.longLeadSubmittals, "long-lead") }
  },
  // DCMA 14 points (D1 section 4).
  {
    id: "DC-01",
    title: "Logic",
    applies: ["baseline", "update"],
    run: (c) => {
      const pop = dcmaPopulation(c);
      const miss = pop.filter((a2) => !c.preds.get(a2.id)?.length || !c.succs.get(a2.id)?.length);
      return dcmaRatio(c, miss.length, pop.length, c.p.dcmaLimitPercent, miss.map((a2) => {
        const what = [!c.preds.get(a2.id)?.length && "a predecessor", !c.succs.get(a2.id)?.length && "a successor"].filter(Boolean).join(" and ");
        return act(a2, `${a2.id} is missing ${what}`);
      }));
    }
  },
  {
    id: "DC-02",
    title: "Leads",
    applies: ["baseline", "update"],
    run: (c) => {
      const links = dcmaLinks(c), hit = links.filter((r) => r.lag < 0);
      return dcmaRatio(c, hit.length, links.length, 0, hit.map((r) => link(r, `${relKey(r)} has a lead of ${-r.lag} workdays`)));
    }
  },
  {
    id: "DC-03",
    title: "Lags",
    applies: ["baseline", "update"],
    run: (c) => {
      const links = dcmaLinks(c), hit = links.filter((r) => r.lag > 0);
      return dcmaRatio(c, hit.length, links.length, c.p.dcmaLimitPercent, hit.map((r) => link(r, `${relKey(r)} has a lag of ${r.lag} workdays`)));
    }
  },
  {
    id: "DC-04",
    title: "Relationship types",
    applies: ["baseline", "update"],
    run: (c) => {
      const links = dcmaLinks(c);
      const n = (t) => links.filter((r) => r.type === t).length;
      const counts = RELATIONSHIP_TYPES.filter((t) => t !== "FS").map((t) => `${t} ${n(t)}`).join(", ");
      return dcmaRatio(
        c,
        n("FS"),
        links.length,
        c.p.dcmaFsPercent,
        links.filter((r) => r.type !== "FS").map((r) => link(r, `${relKey(r)} is a ${r.type} link`)),
        ` finish-to-start (${counts})`,
        true
      );
    }
  },
  {
    id: "DC-05",
    title: "Hard constraints",
    applies: ["baseline", "update"],
    run: (c) => {
      const pop = dcmaPopulation(c);
      const hit = pop.filter((a2) => constraintsOf2(a2).some((k) => HARD.includes(k.type)));
      return dcmaRatio(
        c,
        hit.length,
        pop.length,
        c.p.dcmaLimitPercent,
        hit.map((a2) => act(a2, `${a2.id} has a hard constraint (${constraintsOf2(a2).filter((k) => HARD.includes(k.type)).map((k) => k.type).join(", ")})`))
      );
    }
  },
  {
    id: "DC-06",
    title: "High float",
    applies: ["baseline", "update"],
    run: (c) => {
      const pop = dcmaPopulation(c);
      const hit = pop.filter((a2) => c.dates.get(a2.id).totalFloat > c.p.dcmaHighFloat);
      return dcmaRatio(
        c,
        hit.length,
        pop.length,
        c.p.dcmaLimitPercent,
        hit.map((a2) => act(a2, `${a2.id} has ${c.dates.get(a2.id).totalFloat} workdays of total float, over ${c.p.dcmaHighFloat}`))
      );
    }
  },
  {
    id: "DC-07",
    title: "Negative float",
    applies: ["baseline", "update"],
    run: (c) => {
      const pop = dcmaPopulation(c);
      const hit = pop.filter((a2) => c.dates.get(a2.id).totalFloat < 0);
      return dcmaRatio(c, hit.length, pop.length, 0, hit.map((a2) => act(a2, `${a2.id} has ${c.dates.get(a2.id).totalFloat} workdays of total float`)));
    }
  },
  {
    id: "DC-08",
    title: "High duration",
    applies: ["baseline", "update"],
    run: (c) => {
      const pop = dcmaPopulation(c);
      const base = c.baseline();
      const hit = pop.filter((a2) => {
        const b = base ? base.get(a2.id) : { start: startOf2(c, a2), duration: a2.originalDuration };
        if (!b) return false;
        return b.duration > c.p.dcmaHighDuration && (c.p.detailPlanningEnd === null || b.start <= c.p.detailPlanningEnd);
      });
      return dcmaRatio(
        c,
        hit.length,
        pop.length,
        c.p.dcmaLimitPercent,
        hit.map((a2) => act(a2, `${a2.id} has a baseline duration of ${base ? base.get(a2.id).duration : a2.originalDuration} workdays, over ${c.p.dcmaHighDuration}`))
      );
    }
  },
  {
    id: "DC-09",
    title: "Invalid dates",
    applies: ["update"],
    run: (c) => {
      const dd = c.s.project.dataDate;
      if (dd === void 0) return { skip: "the schedule has no data date" };
      const pop = dcmaPopulation(c);
      const items = invalidDates(c, pop, dd);
      const count = new Set(items.map((f) => f.activityId)).size;
      return dcmaRatio(c, count, pop.length, 0, items);
    }
  },
  {
    id: "DC-10",
    title: "Resources",
    applies: ["baseline", "update"],
    run: (c) => {
      if (![...c.cost.values(), ...c.units.values()].some((x) => x !== 0)) return { skip: "the schedule carries no cost or hours" };
      const pop = dcmaPopulation(c);
      const hit = pop.filter((a2) => (c.cost.get(a2.id) ?? 0) === 0 && (c.units.get(a2.id) ?? 0) === 0);
      return dcmaRatio(c, hit.length, pop.length, 0, hit.map((a2) => act(a2, `${a2.id} has no cost or hours assigned`)));
    }
  },
  {
    id: "DC-11",
    title: "Missed tasks",
    applies: ["update"],
    run: (c) => {
      const dd = c.s.project.dataDate, base = c.baseline();
      if (dd === void 0) return { skip: "the schedule has no data date" };
      if (base === null) return { skip: "no baseline" };
      const due = c.acts.filter((a2) => isNetwork(a2) && !isMilestone(a2.type) && a2.originalDuration > 0 && base.has(a2.id) && base.get(a2.id).finish < dd);
      const hit = due.filter((a2) => finishOf2(c, a2) > base.get(a2.id).finish);
      return dcmaRatio(
        c,
        hit.length,
        due.length,
        c.p.dcmaLimitPercent,
        hit.map((a2) => act(a2, `${a2.id} was due by ${base.get(a2.id).finish} and ${complete(c, a2) ? "finished" : "is forecast to finish"} ${finishOf2(c, a2)}`))
      );
    }
  },
  {
    id: "DC-12",
    title: "Critical path test",
    applies: ["baseline", "update"],
    run: (c) => {
      const byId = new Map(c.acts.map((a3) => [a3.id, a3]));
      const id = c.float().longestPath.find((x) => c.dates.get(x).status !== "complete" && isWork(byId.get(x)));
      if (id === void 0) return { skip: "no incomplete work activity on the critical path" };
      const a2 = byId.get(id), delay = c.p.criticalPathTestDelay;
      const started = c.dates.get(id).status === "inProgress";
      const delayed = started ? { ...a2, remainingDuration: remainingDurationOf(a2) + delay } : { ...a2, originalDuration: a2.originalDuration + delay, ...a2.remainingDuration !== void 0 ? { remainingDuration: a2.remainingDuration + delay } : {} };
      const delayedFloat = floatAnalysis({ ...c.s, activities: c.s.activities.map((x) => x.id === id ? delayed : x) }, { maxPaths: 0 });
      const after = delayedFloat.cpm;
      const fm = c.finishMilestone;
      const end = (r) => fm ? r.activities.find((x) => x.id === fm.id).earlyFinish ?? r.earlyFinish : r.earlyFinish;
      const w = c.cal(a2.calendarId);
      const moved = countWorkdaysN(w, dayNumber(end(c.cpm)) + 1, dayNumber(end(after)) + 1);
      let reaches;
      if (fm && after.activities.find((x) => x.id === fm.id).status !== "complete") {
        const drivers = /* @__PURE__ */ new Map();
        for (const l of delayedFloat.links)
          if (l.driving) drivers.set(l.succId, [...drivers.get(l.succId) ?? [], { predId: l.predId, fromFinish: l.type[0] === "F" }]);
        const seen = /* @__PURE__ */ new Set([fm.id]);
        const stack = [fm.id];
        reaches = false;
        while (stack.length && !reaches) {
          for (const d of drivers.get(stack.pop()) ?? []) {
            if (d.predId === id) {
              if (d.fromFinish) reaches = true;
              continue;
            }
            if (!seen.has(d.predId)) {
              seen.add(d.predId);
              stack.push(d.predId);
            }
          }
        }
      } else {
        reaches = delayedFloat.longestPath.includes(id);
      }
      const failed = !reaches;
      const metric = { count: moved, population: delay, text: `${moved} of ${delay} workdays` };
      return {
        metric,
        failed,
        findings: [{
          target: "activity",
          activityId: id,
          key: "test",
          severity: failed ? "warning" : "info",
          metric,
          message: `adding ${delay} workdays to ${id} moves the project finish ${moved} workdays${failed ? "; the critical path is broken" : ""}`
        }]
      };
    }
  },
  {
    id: "DC-13",
    title: "Critical Path Length Index",
    applies: ["baseline", "update"],
    run: (c) => {
      const fm = c.finishMilestone;
      const w = c.cal(fm?.calendarId ?? c.s.project.defaultCalendarId);
      const from = dayNumber(c.s.project.dataDate ?? c.s.project.start);
      const finish = fm && !complete(c, fm) ? c.dates.get(fm.id).earlyFinish : c.cpm.earlyFinish;
      const cpl = countWorkdaysN(w, from, dayNumber(finish) + 1);
      if (cpl <= 0) return { skip: "no critical path length left" };
      const tf = fm && !complete(c, fm) ? c.dates.get(fm.id).totalFloat : countWorkdaysN(w, dayNumber(c.cpm.earlyFinish) + 1, dayNumber(c.cpm.lateFinish) + 1);
      const failed = (cpl + tf) * 100 < c.p.indexHundredths * cpl;
      const metric = { count: cpl + tf, population: cpl, text: indexText(cpl + tf, cpl) };
      return {
        metric,
        failed,
        findings: [{
          ...proj("index", `CPLI is ${metric.text} (critical path ${cpl} workdays, finish float ${tf}); the flag is under ${indexText(c.p.indexHundredths, 100)}`),
          ...fm ? { target: "activity", activityId: fm.id } : {},
          severity: failed ? "warning" : "info",
          metric
        }]
      };
    }
  },
  {
    id: "DC-14",
    title: "Baseline Execution Index",
    applies: ["update"],
    run: (c) => {
      const dd = c.s.project.dataDate, base = c.baseline();
      if (dd === void 0) return { skip: "the schedule has no data date" };
      if (base === null) return { skip: "no baseline" };
      const pop = c.acts.filter((a2) => isNetwork(a2) && !isMilestone(a2.type) && a2.originalDuration > 0);
      const den = pop.filter((a2) => !base.has(a2.id) || base.get(a2.id).finish < dd).length;
      if (den === 0) return { skip: "no activities were due by the data date" };
      const done = pop.filter((a2) => a2.actualFinish !== void 0 && a2.actualFinish < dd).length;
      const failed = done * 100 < c.p.indexHundredths * den;
      const metric = { count: done, population: den, text: indexText(done, den) };
      return {
        metric,
        failed,
        findings: [{ ...proj("index", `BEI is ${metric.text} (${done} complete of ${den} due); the flag is under ${indexText(c.p.indexHundredths, 100)}`), severity: failed ? "warning" : "info", metric }]
      };
    }
  }
];
function moneyText(cents) {
  const a2 = Math.abs(cents);
  return `${cents < 0 ? "-" : ""}$${String(Math.floor(a2 / 100)).replace(/\B(?=(\d{3})+$)/g, ",")}.${String(a2 % 100).padStart(2, "0")}`;
}
var minutes4 = (hhmm) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));
var stemWord = (w) => w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w;
var wordsOf = (text) => text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w !== "").map(stemWord);
function matching(c, keywords) {
  const want = keywords.flatMap(wordsOf);
  if (want.length === 0) return [];
  return c.acts.filter((a2) => {
    const have = new Set(wordsOf(a2.name));
    return isNetwork(a2) && want.every((w) => have.has(w));
  });
}
function milestoneFor(c, t) {
  if (t.activityId !== null) return c.acts.find((a2) => a2.id === t.activityId && isMilestone(a2.type)) ?? null;
  if (t.milestone === "final" || t.milestone === "completion") return c.finishMilestone;
  const want = t.milestone === "substantial" ? ["substantial"] : wordsOf(t.name).filter((w) => w !== "milestone");
  return c.acts.filter((a2) => {
    const have = new Set(wordsOf(a2.name));
    return isMilestone(a2.type) && want.length > 0 && want.every((w) => have.has(w));
  }).sort((x, y) => cmp9(finishOf2(c, x), finishOf2(c, y)) || cmp9(x.id, y.id))[0] ?? null;
}
function listedItems(c, items, what) {
  const out2 = [];
  for (const it of [...items].sort((x, y) => cmp9(x.ref, y.ref))) {
    const acts = matching(c, it.keywords);
    if (acts.length === 0) {
      out2.push({ target: "item", ref: it.ref, key: it.ref, severity: "warning", message: `no activity name holds "${it.keywords.join(" ")}" for the ${what} item ${it.item} (${it.ref})` });
      continue;
    }
    if (!acts.some((a2) => c.succs.get(a2.id)?.length))
      out2.push({ ...act(acts[0], `${acts.map((a2) => a2.id).join(", ")} for the ${what} item ${it.item} (${it.ref}) drive no other activity`, it.ref), severity: "warning" });
  }
  return out2;
}
function invalidDates(c, acts, dd) {
  const out2 = [];
  for (const a2 of acts) {
    const d = c.dates.get(a2.id);
    if (a2.actualStart !== void 0 && a2.actualStart >= dd) out2.push(act(a2, `${a2.id} actual start ${a2.actualStart} is not before the data date ${dd}`, `${a2.id} actual start`));
    if (a2.actualFinish !== void 0 && a2.actualFinish >= dd) out2.push(act(a2, `${a2.id} actual finish ${a2.actualFinish} is not before the data date ${dd}`, `${a2.id} actual finish`));
    if (d.status === "complete") continue;
    if (d.status === "notStarted" && d.earlyStart < dd) out2.push(act(a2, `${a2.id} is forecast to start ${d.earlyStart}, before the data date ${dd}`, `${a2.id} forecast start`));
    if (d.earlyFinish < dd) out2.push(act(a2, `${a2.id} is forecast to finish ${d.earlyFinish}, before the data date ${dd}`, `${a2.id} forecast finish`));
  }
  return out2;
}
var CHECK_IDS = CHECKS.map((k) => k.id);
function checkSchedule(s, input = {}) {
  const p = { ...DEFAULT_PROFILE, ...input.profile };
  const acts = [...s.activities].sort((x, y) => cmp9(x.id, y.id));
  const kind2 = input.kind ?? (input.previous !== void 0 || acts.some((a2) => a2.actualStart !== void 0) ? "update" : "baseline");
  const result = cpm(s);
  const dates = new Map(result.activities.map((d) => [d.id, d]));
  const cals = workCalendars(s.calendars);
  const rels = [...s.relationships].sort((x, y) => cmp9(relKey(x), relKey(y)));
  const preds = /* @__PURE__ */ new Map(), succs = /* @__PURE__ */ new Map();
  for (const r of rels) {
    preds.set(r.succId, [...preds.get(r.succId) ?? [], r]);
    succs.set(r.predId, [...succs.get(r.predId) ?? [], r]);
  }
  const cost = /* @__PURE__ */ new Map(), units2 = /* @__PURE__ */ new Map();
  for (const x of [...s.assignments, ...s.expenses]) cost.set(x.activityId, (cost.get(x.activityId) ?? 0) + x.budgetedCost);
  for (const x of s.assignments) units2.set(x.activityId, (units2.get(x.activityId) ?? 0) + x.budgetedUnits);
  const typeFor = (key) => s.codeTypes.find((t) => norm(t.id) === norm(key) || norm(t.name) === norm(key));
  const codeValue = (key, id) => {
    const t = typeFor(key);
    if (!t) return null;
    const values = new Map(t.values.map((v) => [v.id, v]));
    return s.codeAssignments.filter((x) => x.activityId === id && x.codeTypeId === t.id).map((x) => values.get(x.valueId)).filter((v) => v !== void 0).map((v) => norm(v.code)).sort(cmp9);
  };
  const category = (id) => {
    const t = typeFor(p.categoryCodeType);
    if (!t) return null;
    const x = s.codeAssignments.find((k) => k.activityId === id && k.codeTypeId === t.id);
    const v = x && t.values.find((k) => k.id === x.valueId);
    return v ? norm(v.code) : null;
  };
  const ctxBase = { s, kind: kind2, p, input, cpm: result, dates, acts };
  const st = (a2) => {
    const d = dates.get(a2.id);
    return d.actualStart ?? d.earlyStart;
  };
  const fi = (a2) => {
    const d = dates.get(a2.id);
    return d.actualFinish ?? d.earlyFinish;
  };
  const startMilestone = acts.filter((a2) => a2.type === "startMilestone" && !preds.get(a2.id)?.length).sort((x, y) => cmp9(st(x), st(y)) || cmp9(x.id, y.id))[0] ?? null;
  const finishMilestone = acts.filter((a2) => a2.type === "finishMilestone" && !succs.get(a2.id)?.length).sort((x, y) => cmp9(fi(y), fi(x)) || cmp9(x.id, y.id))[0] ?? null;
  let floatMemo;
  let baseMemo;
  let changeMemo;
  const c = {
    ...ctxBase,
    float: () => floatMemo ??= floatAnalysis(s),
    cal: (id) => {
      const k = cals.get(id);
      if (!k) throw new RangeError(`no calendar ${id}`);
      return k;
    },
    preds,
    succs,
    cost,
    units: units2,
    category,
    codeValue,
    startMilestone,
    finishMilestone,
    baseline: () => {
      if (baseMemo !== void 0) return baseMemo;
      if (!input.baseline) {
        const held = summaryBaseline(s);
        return baseMemo = held ? baselineDates(held) : null;
      }
      const b = cpm(input.baseline);
      const byId = new Map(input.baseline.activities.map((a2) => [a2.id, a2]));
      return baseMemo = new Map(b.activities.map((d) => [d.id, {
        start: d.actualStart ?? d.earlyStart,
        finish: d.actualFinish ?? d.earlyFinish,
        duration: byId.get(d.id).originalDuration
      }]));
    },
    changes: () => changeMemo ??= input.previous ? changesSince(input.previous, s) : null
  };
  const results = [];
  const findings = [];
  for (const k of CHECKS) {
    const base = { id: k.id, title: k.title, metric: null, findings: 0 };
    if (p.off.includes(k.id)) {
      results.push({ ...base, status: "off", reason: "turned off in the profile" });
      continue;
    }
    if (!k.applies.includes(kind2)) {
      results.push({ ...base, status: "notApplicable", reason: `applies to ${k.applies.join(" and ")} schedules` });
      continue;
    }
    const o = k.run(c);
    if (o.skip !== void 0) {
      results.push({ ...base, status: "skipped", reason: o.skip });
      continue;
    }
    const fs = (o.findings ?? []).map((f) => ({
      checkId: k.id,
      severity: f.severity ?? "error",
      target: f.target ?? "project",
      activityId: f.activityId ?? null,
      relationship: f.relationship ?? null,
      ref: f.ref ?? null,
      key: f.key ?? "",
      message: f.message ?? "",
      metric: f.metric ?? null
    }));
    fs.sort((x, y) => cmp9(x.activityId ?? "", y.activityId ?? "") || cmp9(x.key, y.key) || cmp9(x.message, y.message));
    const failed = o.failed ?? fs.some((f) => f.severity !== "info");
    results.push({ ...base, status: failed ? "fail" : "pass", reason: null, metric: o.metric ?? null, findings: fs.length });
    findings.push(...fs);
  }
  return { kind: kind2, results, findings };
}

// ../../../hesiod-checks-api/src/schedule/summary.ts
var cmp10 = (a2, b) => a2 < b ? -1 : a2 > b ? 1 : 0;
var tally = (xs) => {
  const out2 = {};
  for (const x of xs.sort(cmp10)) out2[x] = (out2[x] ?? 0) + 1;
  return out2;
};
function summarizeSchedule(s, options = {}) {
  const limit = options.limit ?? 500;
  const validation = validateSchedule(s);
  const result = validation.length === 0 ? cpm(s) : null;
  const dates = new Map(result?.activities.map((d) => [d.id, d]) ?? []);
  const acts = [...s.activities].sort((a2, b) => cmp10(a2.id, b.id));
  const rels = [...s.relationships].sort((a2, b) => cmp10(a2.succId, b.succId) || cmp10(a2.predId, b.predId));
  const perWbs = tally(acts.map((a2) => a2.wbsId));
  const progress = { notStarted: 0, inProgress: 0, complete: 0 };
  for (const a2 of acts) {
    const st = dates.get(a2.id)?.status ?? (a2.actualFinish ? "complete" : a2.actualStart ? "inProgress" : "notStarted");
    progress[st] += 1;
  }
  return {
    project: {
      id: s.project.id,
      name: s.project.name,
      start: s.project.start,
      dataDate: s.project.dataDate ?? null,
      mustFinishBy: s.project.mustFinishBy ?? null,
      defaultCalendarId: s.project.defaultCalendarId,
      finish: result?.earlyFinish ?? null
    },
    counts: {
      activities: acts.length,
      milestones: acts.filter((a2) => a2.type.endsWith("Milestone")).length,
      wbsNodes: s.wbs.length,
      relationships: rels.length,
      calendars: s.calendars.length,
      resources: s.resources.length,
      assignments: s.assignments.length,
      baselines: s.baselines?.length ?? 0
    },
    activityTypes: tally(acts.map((a2) => a2.type)),
    relationshipTypes: tally(rels.map((r) => r.type)),
    progress,
    calendars: [...s.calendars].sort((a2, b) => cmp10(a2.id, b.id)).map((c) => ({
      id: c.id,
      name: c.name,
      scope: c.scope,
      workweek: [...c.workweek],
      hoursPerDay: c.hoursPerDay,
      exceptions: c.exceptions.length,
      baseCalendarId: c.baseCalendarId ?? null
    })),
    wbs: [...s.wbs].sort((a2, b) => cmp10(a2.parentId ?? "", b.parentId ?? "") || a2.seq - b.seq || cmp10(a2.id, b.id)).map((w) => ({
      id: w.id,
      code: w.code,
      name: w.name,
      parentId: w.parentId ?? null,
      activities: perWbs[w.id] ?? 0
    })),
    activities: acts.slice(0, limit).map((a2) => {
      const d = dates.get(a2.id);
      return {
        id: a2.id,
        name: a2.name,
        wbsId: a2.wbsId,
        type: a2.type,
        calendarId: a2.calendarId,
        originalDuration: a2.originalDuration,
        remainingDuration: a2.remainingDuration ?? null,
        percentComplete: a2.percentComplete,
        actualStart: a2.actualStart ?? null,
        actualFinish: a2.actualFinish ?? null,
        earlyStart: d?.earlyStart ?? null,
        earlyFinish: d?.earlyFinish ?? null,
        totalFloat: d?.totalFloat ?? null,
        critical: d?.critical ?? false,
        constraint: a2.constraint ? a2.constraint.date ? `${a2.constraint.type} ${a2.constraint.date}` : a2.constraint.type : null
      };
    }),
    relationships: rels.slice(0, limit).map((r) => ({ predId: r.predId, succId: r.succId, type: r.type, lag: r.lag })),
    truncated: { activities: acts.length > limit, relationships: rels.length > limit },
    validation
  };
}
function scheduleHealth(s, input = {}, options = {}) {
  const limit = options.limit ?? 200;
  const validation = validateSchedule(s);
  const totals = { pass: 0, fail: 0, skipped: 0, notApplicable: 0, off: 0 };
  if (validation.length > 0) {
    return { kind: input.kind ?? "baseline", dcma: [], specification: [], totals, findings: [], truncated: false, validation };
  }
  const report = checkSchedule(s, input);
  const count = /* @__PURE__ */ new Map();
  for (const f of report.findings) count.set(f.checkId, (count.get(f.checkId) ?? 0) + 1);
  const row = (r) => ({
    id: r.id,
    title: r.title,
    status: r.status,
    metric: r.metric?.text ?? null,
    reason: r.reason,
    findings: count.get(r.id) ?? 0
  });
  for (const r of report.results) totals[r.status] += 1;
  return {
    kind: report.kind,
    dcma: report.results.filter((r) => r.id.startsWith("DC-")).map(row),
    specification: report.results.filter((r) => r.id.startsWith("SC-")).map(row),
    totals,
    findings: report.findings.slice(0, limit).map((f) => ({ checkId: f.checkId, severity: f.severity, activityId: f.activityId, message: f.message })),
    truncated: report.findings.length > limit,
    validation
  };
}
function criticalPath(s, options = {}) {
  const validation = validateSchedule(s);
  const criticalBy = options.criticalBy ?? "totalFloat";
  if (validation.length > 0) {
    return {
      projectFinish: null,
      dataDate: s.project.dataDate ?? null,
      criticalBy,
      longestPath: [],
      critical: [],
      bands: { critical: 0, nearCritical: 0, float: 0 },
      paths: [],
      outOfSequence: [],
      validation
    };
  }
  const f = floatAnalysis(s, { maxPaths: 5, ...options });
  const names = new Map(s.activities.map((a2) => [a2.id, a2.name]));
  const dates = new Map(f.cpm.activities.map((d) => [d.id, d]));
  return {
    projectFinish: f.cpm.earlyFinish,
    dataDate: f.cpm.dataDate,
    criticalBy,
    longestPath: f.longestPath.map((id) => {
      const d = dates.get(id);
      return { id, name: names.get(id) ?? "", earlyStart: d.earlyStart, earlyFinish: d.earlyFinish, totalFloat: d.totalFloat, drivenBy: d.drivenBy };
    }),
    critical: f.activities.filter((a2) => a2.critical && a2.status !== "complete").map((a2) => a2.id),
    bands: f.bands,
    paths: f.paths,
    outOfSequence: f.cpm.outOfSequence,
    validation
  };
}

// ../../../hesiod-checks-api/src/schedule/check.ts
var ScheduleInputError = class extends Error {
};
function runScheduleCheck(file, opts = {}) {
  let read;
  try {
    read = readSchedule(file, { ...opts.format ? { format: opts.format } : {}, ...opts.project ? { project: opts.project } : {} });
  } catch (e) {
    throw new ScheduleInputError(e instanceof Error ? e.message : String(e));
  }
  if (!read.schedule) {
    const why = read.issues.slice(0, 5).map((i) => i.message).join("; ");
    throw new ScheduleInputError(`the file holds no project the ${FORMAT_NAMES[read.format]} reader could read${why ? `: ${why}` : ""}`);
  }
  const s = read.schedule;
  let baseline2;
  if (opts.baseline !== void 0) {
    const b = readSchedule(opts.baseline);
    if (!b.schedule) throw new ScheduleInputError("the baseline file holds no readable project");
    baseline2 = b.schedule;
  }
  const summary = summarizeSchedule(s, { limit: opts.activityLimit ?? 200 });
  const health = scheduleHealth(
    s,
    { ...opts.kind ? { kind: opts.kind } : {}, ...baseline2 ? { baseline: baseline2 } : {} },
    { limit: opts.findingsLimit ?? 500 }
  );
  const critical = criticalPath(s);
  return {
    file: { format: read.format, formatName: FORMAT_NAMES[read.format], readIssues: read.issues.length, issues: read.issues.slice(0, 50) },
    project: summary.project,
    counts: summary.counts,
    progress: summary.progress,
    validation: summary.validation,
    criticalPath: critical,
    health,
    activities: summary.activities,
    truncated: { activities: summary.truncated.activities, findings: health.truncated }
  };
}

// entries/schedule.ts
var a = process.argv.slice(2);
var opt = (k) => {
  const i = a.indexOf(k);
  if (i < 0) return void 0;
  const v = a[i + 1];
  a.splice(i, 2);
  return v;
};
var out = opt("--out");
var baseline = opt("--baseline");
var project = opt("--project");
var kind = opt("--kind");
if (!a[0] || a[0] === "-h" || a[0] === "--help") {
  console.error("usage: schedule-check.mjs FILE(.xer|.xml) [--baseline FILE] [--project ID] [--kind baseline|update] [--out OUT.json]");
  process.exit(2);
}
try {
  const r = runScheduleCheck(new Uint8Array(readFileSync(a[0])), { ...baseline ? { baseline: new Uint8Array(readFileSync(baseline)) } : {}, ...project ? { project } : {}, ...kind ? { kind } : {} });
  const s = JSON.stringify({ engine: "schedule-io-0.1.0", ...r }, null, 2);
  if (out) {
    writeFileSync(out, s);
    console.error("wrote " + out);
  } else console.log(s);
} catch (e) {
  console.error("error: " + (e instanceof Error ? e.message : String(e)));
  process.exit(1);
}
