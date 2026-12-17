---
name: bid-tab-check
description: Checks a bid tabulation - every bidder's unit price times quantity extensions and totals, corrected ranking after arithmetic fixes, and unbalanced or front-loaded unit prices against the median of the other bidders and the engineer's estimate - and returns findings with the figures. Use when asked to check, verify or analyse a bid tab, bid results, a unit-price bid comparison, the apparent low bidder, mathematically or materially unbalanced bids, or bid-day arithmetic errors.
license: Apache-2.0. See LICENSE.txt.
compatibility: Needs Node.js 18 or later and a code-execution tool. Reads JSON, CSV or XLSX. No network access.
metadata:
  author: Hesiod
  version: "1.0"
---

# Bid tab check

The script does the arithmetic and the statistics. You explain them. Never recompute extensions, totals or ratios
yourself.

## Run

```
node SKILL_DIR/scripts/bid-tab-check.mjs BID_TAB --out WORK/bid-tab-check.json
```

Optional `--options OPTIONS.json` overrides thresholds (the defaults are in the output's `thresholds`). Input is JSON,
CSV or XLSX with one row per bid item and, per bidder, unit price and extension columns; an engineer's estimate column
is used when present. Exit 1 prints why the file could not be read.

## Read the result

`bidders` (stated vs corrected totals), `low_bidder` (stated and corrected, and whether the order changed),
`findings` (extension errors, total errors, unbalanced items with the ratio to the median and to the estimate,
front-loaded early items), `item_stats`, `not_checked`, `reading_notes`.

## Answer

Lead with the apparent low bidder and whether the corrected arithmetic changes the order. Then arithmetic errors by
bidder with stated vs corrected figures. Then unbalanced and front-loaded items with the ratios. Unbalanced pricing
is a flag for the owner's reviewer; whether a bid is materially unbalanced is their call under the bid documents.

## Try it

`node SKILL_DIR/scripts/bid-tab-check.mjs SKILL_DIR/sample/bid-tab-sample.json` (an invented pipeline bid with seeded
errors).
