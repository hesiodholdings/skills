# findings.json format

One JSON object. Dates are `YYYY-MM-DD`. Money is a number or a string like `"1,234.50"`. A quote object is
`{"doc": "<manifest id>", "page": N, "quote": "exact words"}`; every quote anywhere in the file is checked.

```json
{
  "project": "Plant Optimization, Contract 2027-01",
  "contractor": "Contractor name",
  "as_of": "2027-08-31",
  "records_reviewed": "112 documents, 241 pages (daily reports Mar-Aug, 22 RFIs, 4 field orders, ...)",
  "holidays": ["2027-07-05"],
  "items": [
    {
      "id": "R-01",
      "disposition": "claim",
      "title": "Unmarked abandoned water line removed at the valve vault",
      "category": "differing_condition",
      "refs": ["RFI-14", "FO-3"],
      "summary": "Two or three plain sentences: what happened, when, who directed it, why it is a change.",
      "evidence": [
        {"doc": "daily-reports/2027-05.pdf", "page": 7, "quote": "exact words copied from the corpus page",
         "what_it_shows": "Crew found the line and stopped work"}
      ],
      "contract_basis": [
        {"clause": "GC 5.05.B Underground Facilities, notice", "doc": "contract/general-conditions.pdf", "page": 24,
         "quote": "exact words of the clause"}
      ],
      "notice": {
        "events": {"discovered": "2027-05-12", "directed": "2027-05-13"},
        "rules": [
          {"name": "Written notice", "clause": "GC 5.05.B", "days": "promptly", "from": "discovered"},
          {"name": "Change Proposal", "clause": "GC 11.09.B.1", "days": 30, "day_type": "calendar", "from": "discovered"}
        ],
        "given": [
          {"rule": "Written notice", "date": "2027-05-12", "doc": "emails/2027-05-12 line found.eml", "page": 1,
           "quote": "exact words of the notice"}
        ]
      },
      "notice_note": "Optional: facts that bear on a late notice (owner directed the work in writing, etc.).",
      "valuation": {
        "method": "tm",
        "labor": [
          {"desc": "Pipe crew foreman, 5/12 and 5/13", "hours_low": 12, "hours_high": 16, "rate": 112.00,
           "sources": [
             {"doc": "daily-reports/2027-05.pdf", "page": 7, "quote": "Foreman, 3 laborers and the operator stood by from 1:30 p.m. to end of shift"},
             {"doc": "cost/Crew Rates.csv", "page": 1, "quote": "Foreman | labor | 112.00 | 2027 cost report, burdened"}]}
        ],
        "materials": [
          {"desc": "Disposal, invoice 2219", "amount": 6850,
           "sources": [{"doc": "emails/2027-05-22 invoice.eml", "page": 1, "quote": "Amount due: $6,850.00. Net 30."}]}
        ],
        "subcontract": [],
        "markup_pct": {"labor": 15, "materials": 15, "equipment": 0, "subcontract": 5},
        "request": "high",
        "assumptions": "State any assumed rate here."
      },
      "co_log_ack": {"co": "CO-002", "why": "Only when the script flags a CO-log match that is different work: say why."},
      "confidence": "high",
      "risks": "What the engineer will push back on.",
      "request": {"to": "Engineer", "cc": "Owner", "time_days": 0,
                  "narrative": "Plain paragraph for the draft change proposal. No dollar figures the valuation does not compute."}
    },
    {
      "id": "R-02",
      "disposition": "blocked",
      "title": "Added curb at the north drive",
      "category": "owner_requested_change",
      "refs": [],
      "summary": "What happened and why it may be recoverable.",
      "evidence": [{"doc": "...", "page": 3, "quote": "exact words showing the work or direction"}],
      "blocked": {
        "why": "The daily report records 140 LF of added curb; the inspector's quantity sheet records 40 LF for the same day.",
        "needs": [{"document": "The signed curb measurement for the north drive", "why": "Settles which quantity was placed."}]
      },
      "notice": {"events": {"performed": "2027-07-26"},
                 "rules": [{"name": "Change Proposal", "clause": "GC 11.09.B.1", "days": 30, "from": "performed"}]}
    }
  ],
  "excluded": [
    {"title": "Snow days in February", "reason": "Inside the 30 weather-day allowance (SC-11.08.D).",
     "evidence": [{"doc": "...", "page": 2, "quote": "..."}]}
  ]
}
```

## Fields

- `disposition`: `claim` (default) or `blocked`. Rejected leads go in `excluded`, not in `items`.
- `blocked.needs`: one or more `{document, why}`. The document is the exact record that would settle the item.
  A blocked item needs verified evidence; contract basis, notice and valuation are optional (add notice rules when a
  clock is running, so the report shows the deadline).
- `category`: one of `directed_extra_work`, `rfi_response_change`, `submittal_return_change`, `field_order_cost`,
  `wcd_not_converted`, `differing_condition`, `owner_delay`, `uncovering_not_defective`, `quantity_underbilled`,
  `owner_requested_change`, `other`.
- `refs`: every RFI, FO, WCD, CP/PCO, submittal number tied to the item. Used to match the change-order log, which is
  also matched by the wording of its descriptions.
- `co_log_ack`: only to answer a CO_LOG_DUPLICATE or POSSIBLE_DUPLICATE defect when the logged CO is different work
  or priced only part of it. `co` is the log's number for that row.
- `notice.events`: each date must be carried by a document the item cites (evidence, notice or valuation sources).
- `notice.rules[].days`: whole days, or `"promptly"` (checked against `--prompt-days`, default 2, a judgment call).
  `day_type`: `calendar` (default) or `working`. `from`: a key in `notice.events` or a literal date.
- `notice.none_reason`: instead of rules, when no notice applies (a unit-price quantity billed short).
- `notice.given[]`: notices the contractor gave, with the quote; `date` must match the e-mail's sent date.
- `valuation.method`:
  - `unit_price`: `unit_price`, `unit`, `qty_low`, `qty_high` (or `qty`), `sources`.
  - `tm`: lines under `labor`, `equipment`, `materials`, `subcontract`, `other`. A line with `rate` takes
    `hours_low`/`hours_high` (or `hours`); a line without takes `amount` (or `low`/`high`). A credit is a negative
    amount (for example the galvanized price a substitution replaced). `markup_pct` per category from the
    contract's fee clause.
  - `lump`: `low`, `high` (or `amount`), `basis`, `sources`.
  - `time`: `days_low`, `days_high`, `daily_rate`, `rate_basis`, `sources`.
  - `composite`: `parts`, a list of the above.
  - `request`: `low`, `mid` or `high` (default `high`): the figure the draft request asks for.
- `sources` on every line or leaf: verified quotes from the records. The rate, unit price, daily rate or amount
  must be written in those quotes (for a range, the low end). Hours may be summed from several quoted lines.
  `rate_assumed: true` or `amount_assumed: true` lets a figure stand without a record (say why in `assumptions`),
  but if more than half the value is assumed the item is not priced from the records: mark it blocked.
