---
name: pay-app-check
description: Checks a construction pay application (AIA G702/G703 style continuation sheet) to the cent - line and column arithmetic, retainage on work and stored materials, change-order totals, percent complete, overbilling, continuity with the prior application, and over/under billing against cost to date - and returns every finding plus a corrected G702 summary. Use when asked to review, check or audit a pay app, payment application, progress billing, schedule of values billing or continuation sheet, before it is sent or certified.
license: Apache-2.0. See LICENSE.txt.
compatibility: Needs Node.js 18 or later and a code-execution tool. Reads JSON, CSV or XLSX; PDF pay apps must be exported to a spreadsheet first. No network access.
metadata:
  author: Hesiod
  version: "1.0"
---

# Pay application check

The script does every sum, in integer cents. You explain the findings. Never add, multiply or round figures
yourself, and never state a dollar amount the JSON does not hold.

## Run

```
node SKILL_DIR/scripts/pay-app-check.mjs PAY_APP --prior PRIOR_PAY_APP --out WORK/pay-app-check.json
```

`--prior` (strongly recommended) adds continuity checks: application number, previous-work-completed carried from
the prior total, prior certificates. `--cost-to-date N --estimated-total-cost N` (dollars) add a work-in-progress
over/under billing check. Input is JSON, CSV or XLSX; a PDF is refused with a reason. Exit 1 prints why the file
could not be read.

## Read the result

`findings` (each with severity error/warning/info, the line or G702 field, the stated and expected figures and the
difference), `corrected` (the G702 recomputed from the lines), `continuity`, `wip`, `not_checked` and
`reading_notes` (how the sheet was read; mention any that affect a finding).

## Answer

Lead with the current payment due as stated against as recomputed, and the difference. Then errors, then warnings,
each with its line, stated vs expected, and the difference. Then continuity. The corrected G702 recomputes the sheet
arithmetic only; it does not apply judgment items the check flags (for example an unsupported change order or a
stored-material carry-forward): list those as items for the reviewer to decide.

## Try it

`node SKILL_DIR/scripts/pay-app-check.mjs SKILL_DIR/sample/pay-app-07.json --prior SKILL_DIR/sample/pay-app-06.json`
(an invented project with seeded errors).
