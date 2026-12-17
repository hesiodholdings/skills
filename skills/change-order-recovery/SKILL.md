---
name: change-order-recovery
description: Finds work on a construction project that changed scope, cost or time and was never priced or billed, then drafts the change-order requests. Reads the project's records (RFIs and responses, daily reports, field orders, work change directives, emails, submittal returns, T&M tickets, the contract change and notice clauses, the schedule of values, and the change-order log) and returns a recovery list with verbatim quoted evidence, the contract basis, each notice deadline, a value priced from the records, and a draft request per item, plus the items that are blocked and the document that would unblock each. Use when a contractor asks to find unbilled changes, missed change orders, scope creep, unpriced extra work or money left on a job, or to audit a project before closeout or a pay application.
license: Apache-2.0. See LICENSE.txt.
compatibility: Needs Python 3.9+ and a code-execution tool. PDF reading uses pdftotext, pypdf or pdfplumber, whichever is present. No network access needed.
metadata:
  author: Hesiod Holdings
  version: "2.0"
---

# Change-order recovery

You are auditing one construction project from the contractor's side. The goal is money the contractor earned and
has not asked for: work performed or directed that changed scope, cost or time, with no change order, no pending
change proposal, and no line on a pay application.

You read and judge. The scripts do everything that must be exact, and **the scripts decide when an item is done**.
You never declare an item finished; `check_findings.py` gives every item one state:

| State | Meaning |
|---|---|
| ACCEPTED | A claim whose quotes all verify word for word, with a contract clause quoted from a contract document, no duplicate in the change-order log, notice dates the records carry, and every valuation line backed by a quote from the records. Only these are counted and get a draft request. |
| BLOCKED | You marked it blocked and named the exact document that would settle it. Evidence quotes still verify. |
| REJECTED | A lead you checked and excluded, with a one-line reason. |
| REPAIR | Defects remain and repair rounds are left. Not finished. |
| EXHAUSTED | Defects remain after the last repair round. Reported, never counted. |

The run is ACCEPTED when every entry is ACCEPTED, BLOCKED or REJECTED; EXHAUSTED when any entry is exhausted;
BLOCKED when the records lack the contract or the change-order log. `SKILL_DIR` is the folder holding this file.
`WORK` is a working folder you choose (for example `work/`); the run state lives in `WORK/run-state.json`.

## Start or resume

Run `python3 SKILL_DIR/scripts/run_state.py WORK` first. If a run state exists, resume from the step it names;
do not redo finished steps. Never edit `run-state.json`, `checked.json` or `defects.json` by hand.

## Inputs

A folder of the project's records, any mix of PDF, EML, TXT/MD, CSV, XLSX, DOCX. It should hold the contract change
and notice clauses, the bid form or schedule of values, the change-order log, and the field records. Ask for, or
infer from the latest record, the **as-of date**.

## Workflow

```
- [ ] 1 Ingest the records
- [ ] 2 Read the contract terms
- [ ] 3 Scan for leads
- [ ] 4 Decide every lead: claim, blocked or excluded
- [ ] 5 Write findings.json
- [ ] 6 Check, then repair from the work order (at most 2 rounds)
- [ ] 7 Build the report and review it
```

**1. Ingest.** `python3 SKILL_DIR/scripts/ingest.py RECORDS_DIR WORK/corpus`
Document ids are paths relative to RECORDS_DIR. Read whole documents in `WORK/corpus/text/*.txt` (pages split by
form feeds). `manifest.json` gives each document's kind; contract-basis quotes must come from kind `contract`.

**2. Contract terms.** Find and quote the clauses that govern changes:
`python3 SKILL_DIR/scripts/scan.py WORK/corpus --grep "change proposal|claim|written notice|field order|work change directive" --kind contract`.
Record who may order changes, how a change is priced (unit prices, lump sum, cost plus the fee percentages), every
notice period and what starts its clock, weather-day and float rules, accord-and-satisfaction language, allowances,
unit price items. Supplementary conditions override general conditions. Check the table of contents: a section
listed there but printed in another volume is **not in the records**. `references/contract-terms.md` has what to
look for by contract form.

**3. Scan.** `python3 SKILL_DIR/scripts/scan.py WORK/corpus --out WORK/scan.json`
Trigger lines in the field records, and every RFI, FO, WCD, CP and submittal number that never appears in the
change-order log or SOV. Read the whole record around each hit and follow the thread through emails, logs and
responses. An orphan number is a lead, not a finding: the same work may sit in the log under another number, so
read the log's descriptions too.

**4. Decide every lead.** Use `references/change-tests.md`. Each lead gets one disposition:
- **claim** when all hold: work was performed or directed in writing, or time was lost; it differs from what the
  contract required (quote the requirement or the response that changed it); it is not the contractor's own
  responsibility; it is not already on an approved, billed or pending change order under any number; and the
  records price it (hours, quantities, invoices, quotes).
- **blocked** when the lead is real but the records cannot settle it. Never guess to fill the gap. Typical causes:
  the deciding clause is in a document not in the records; records contradict each other on whether the work was
  directed or deleted; the only direction is verbal; nothing in the records prices it (no hours, invoice or quote);
  the change-order log or an access record is missing. Name the exact document that would unblock it (for example
  "the Engineer's signed response to RFI-031", "Section 02 41 00 Demolition, which the table of contents places in
  Volume 3", "foreman time cards for the week of June 14"), and why.
  Block only when the decision turns on something no record in the folder speaks to. A missing drawing or spec
  section does not block an item when the records state what it requires and nobody disputes it (a submittal,
  notice or RFI states the requirement and the engineer's reply does not contradict it). Claim it, quote that record as the requirement, and put the gap in `risks` with
  the sheet to attach to the request. Over-blocking drops real money just as surely as over-claiming invents it.
- **excluded** (rejected) when it is not recoverable: the contractor's own fault or risk, inside an allowance, no
  added cost, or already billed. One-line reason.

**5. Write findings.json** in the format in `references/findings-schema.md`. Rules:
- Quotes are copied exactly from the corpus text, one sentence or record line each, 8 to 60 words. Never stitch
  passages. Never fix typos, including OCR errors in scanned pages; when a scan is garbled, quote it as extracted
  and take numbers from a clean record of the same facts.
- Cite the document id exactly as the manifest has it, and the page.
- A claim needs evidence quotes, a contract-basis quote with its clause, notice rules (or `none_reason`), and a
  valuation in which every line has `sources`: quotes that state its hours, quantity, rate or amount.
- Write no dollar figure in prose that the valuation does not compute. No sums in your head.

**6. Check and repair.**
`python3 SKILL_DIR/scripts/check_findings.py WORK/findings.json WORK/corpus --as-of YYYY-MM-DD`
Exit 0: the run is terminal; go to step 7. Exit 2: open `WORK/work-order.md`. It lists, per entry, the exact
defects (quote not found, no contract basis, notice date unsupported, price basis missing, prose arithmetic, duplicate
of a logged CO, and so on) with the fix for each. Edit findings.json for exactly those entries and defects, nothing
else, and rerun the same command. Entries already ACCEPTED, BLOCKED or REJECTED are final; leave them alone.
There are at most 2 repair rounds; after that every remaining defect makes its entry EXHAUSTED. When a defect is
marked REPEATED, your last fix did not work: change approach (reopen the page, quote a different record), or mark
the item blocked with the document that would settle it, or exclude it with the reason. Do not rerun without
changes; an unchanged file does not buy a round.

**7. Report.** `python3 SKILL_DIR/scripts/build_report.py WORK/checked.json OUT_DIR --corpus WORK/corpus`
It refuses while the run is in REPAIR. It writes `recovery-list.md`, `recovery-list.csv` and `requests/<id>.md`
for ACCEPTED items only, a Blocked section with the document each item needs, and the rejected leads. Read the list
once as the contractor's project manager would.

## The answer you give

Lead with the run state, the accepted total range, the accepted items whose deadlines are still open (nearest first),
and what to send this week. Then the blocked items with the document to fetch for each, nearest running clock first.
Then the full list. Keep the language factual: what happened, on what date, what the contract says, what it is worth.
Draft requests are drafts for the contractor to review; never send them anywhere.

## Judgment notes

- A late notice does not kill an item. Claim it, let the script mark it MISSED or LATE, and give the facts that help
  (owner direction in writing, owner presence on site) in `notice_note`. Counsel decides. Never promise recovery.
- An RFI response or submittal return that adds work is a change even when the engineer calls it a clarification.
  Quote the original requirement next to the new one.
- "No change in contract price" on a field order is the engineer's position, not a waiver, if the contract lets the
  contractor object.
- Unit price items: compare measured quantities in the records with the quantity billed.
- Keep time and money separate. A delay inside the float or the weather allowance gets nothing.
- Records are confidential client data. Do not send them, or any part of them, to a web service.
