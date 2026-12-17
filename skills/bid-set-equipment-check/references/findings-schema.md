# findings.json

```json
{
  "project": "Plant name or a neutral label",
  "findings": [
    {
      "id": "M1",
      "tab": "Mismatches",
      "unit": "Transfer pumps PMP-2101 to PMP-2108",
      "title": "Spec lists 6 transfer pumps; the I/O list carries 8 positions, 2 marked future.",
      "detail": "PMP-2104 and PMP-2108 are future positions: I/O, conduit and starter spaces to rough in, no pump.",
      "counts": {"spec": 6, "I/O list": 8, "future": 2},
      "moves_number": true,
      "cost_item": "Rough-in for 2 future transfer pump positions",
      "cites": [
        {"doc": "Specifications", "page": 412, "quote": "Number of units: Six"},
        {"doc": "Addendum_2", "page": 9, "quote": "PMP2108-RS"}
      ]
    }
  ]
}
```

- `tab`: one of `Mismatches`, `Existing-structure items`, `Addenda adds`, `Package split`, `Submittals`, `Register`.
- `doc`: the doc id from `WORK/pages/manifest.json`, or any part of it that is unique.
- `page`: 1-based PDF page of that file (what `show.py` prints after `p.`), not the printed page label.
- `quote`: exact contiguous words from the page. Line breaks may be written as spaces. Case, dashes and curly
  quotes are normalised by the checker; nothing else is.
- `counts`, `detail`, `cost_item` are optional. `moves_number` puts the finding in the one-page summary.
- The quotes in the example are illustrations of format only.
