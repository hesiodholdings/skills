---
name: schedule-check
description: Reads a construction schedule file (Primavera P6 XER, P6 XML or Microsoft Project XML), recalculates it with CPM, and runs the DCMA 14-point assessment and specification checks, returning the finish date, longest path, float, logic and constraint findings exactly as calculated. Use when asked to review, check, audit or score a schedule, a baseline or a monthly update, to find the critical path, negative float, open ends, hard constraints, high float or missed tasks, or to compare an update against its baseline.
license: Apache-2.0. See LICENSE.txt.
compatibility: Needs Node.js 18 or later and a code-execution tool. No network access. Microsoft Project .mpp files must be saved as XML first.
metadata:
  author: Hesiod
  version: "1.0"
---

# Schedule check

The script reads and calculates the schedule. You explain the result. Never compute dates, float or counts yourself:
models get every field of a real schedule right far less often than the engine does, so every number you report
comes from the script's JSON.

## Run

```
node SKILL_DIR/scripts/schedule-check.mjs SCHEDULE_FILE --out WORK/schedule-check.json
```

Options: `--baseline BASELINE_FILE` (adds missed-task and BEI checks, DC-08/DC-11/DC-14), `--project ID` (a file
holding several projects), `--kind baseline|update` (default: update when any activity has an actual date).
`SKILL_DIR` is the folder holding this file. Exit 1 prints a reason the file could not be read; tell the user and
stop.

## Read the result

`WORK/schedule-check.json` holds:
- `file` the format and any read issues (links outside the project, part-day durations). Mention read issues that
  change the answer.
- `project` data date, start, calculated finish; `counts`; `progress`.
- `criticalPath` the longest path, activity by activity.
- `health` the DCMA 14 checks (DC-01 to DC-14) and specification checks (SC-nn), each with pass/fail, the metric,
  the threshold and the offending activities.
- `validation` logic problems the calculation found.

## Answer

Lead with the calculated finish date and whether it moved against the baseline (if given), then the checks that
failed, worst first, each with its metric against the threshold and up to five activity ids and names. Then the
longest path in one short list. Say which checks passed in one line. Quote numbers exactly as the JSON has them.
State that the DCMA 14-point assessment is a screening test, and a failed check is a question for the scheduler.

## Try it

`node SKILL_DIR/scripts/schedule-check.mjs SKILL_DIR/sample/sample-pump-station.xer` (an invented 2027 pump
station schedule).
