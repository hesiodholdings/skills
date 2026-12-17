#!/usr/bin/env python3
"""Show where an audit stands, from WORK/run-state.json, so a rerun resumes instead of starting over.

usage: run_state.py WORK_DIR

Prints the steps done (ingest, scan, check rounds, report), the run state, the items still in REPAIR, and the
next command to run. The state file is written by the scripts themselves; never edit it by hand.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from common import MAX_REPAIR_ROUNDS, load_state  # noqa: E402


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    work = Path(sys.argv[1])
    p = work / "run-state.json"
    if not p.exists():
        print(f"No run state in {work}. Start at step 1 (ingest).")
        return
    st = load_state(p)
    steps = st.get("steps", {})
    for k in ("ingest", "scan", "report"):
        if k in steps:
            print(f"{k}: done {steps[k].get('at')} " + json.dumps({x: y for x, y in steps[k].items() if x != 'at'})[:300])
    rounds = st.get("rounds", [])
    for r in rounds:
        print(f"check round {r['round']}: {r['run_state']} {r['states']} quotes {r['quotes']} ({r['findings']})")
    rs = st.get("run_state", "STARTED")
    print(f"RUN STATE: {rs}")
    if rounds and rs == "REPAIR":
        last = rounds[-1]
        todo = [k for k, v in last["items"].items() if v["state"] == "REPAIR"]
        nxt = (f"repair round {last['round'] + 1} of {MAX_REPAIR_ROUNDS}: fix {work / 'work-order.md'} "
               f"({len(todo)} entries: {', '.join(todo)[:400]}), then rerun check_findings.py")
    elif rounds and steps.get("report", {}).get("checked_round") == rounds[-1]["round"]:
        nxt = "done: report built from the last check round; give the answer"
    elif rounds:
        nxt = "step 7: build the report from checked.json"
    elif "ingest" not in steps:
        nxt = "step 1: ingest the records"
    elif "scan" not in steps:
        nxt = "steps 2-3: read the contract terms, then scan"
    else:
        nxt = "steps 4-6: decide leads, write findings.json, run check_findings.py"
    print(f"NEXT: {nxt}")


if __name__ == "__main__":
    main()
