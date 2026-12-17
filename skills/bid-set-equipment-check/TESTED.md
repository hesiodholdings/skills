# Tested

**Bid set:** a public bid set for a 9 MGD municipal wastewater plant expansion in Texas: project manual (2,965 pages),
three drawing volumes (634 sheets) and five addenda. 9 PDFs, 3,992 pages, 89 of them scans with no text layer.
The bid set is not bundled.

**How:** a fresh `claude -p` session with only this skill installed, in an empty folder holding the PDFs, asked in
plain words to run the equipment check. It was not told what to look for. Four line items found earlier by hand were
the answer key, written down before the first run.

| | Run 1 | Run 2 (released version) |
|---|---|---|
| Time, cost | 3.9 min, $1.76 | 5.5 min, $2.51 |
| Findings verified | 18 of 18 | 29 of 29 |
| Cites checked on the page | 45 of 45 | 58 of 58 |
| Unverified quotes in findings | 0 | 0 |
| Answer-key line items found, with correct pages | 4 of 4 | 4 of 4 |

The four line items: the spec furnishes 10 RAS pumps while drawings and the I/O list carry 12 positions, 2 future;
a new scum pump goes into an existing scum pump station; an addendum adds an allowance for the Owner and Engineer
to attend the blower factory test; the mixer manufacturer is the one selected and installed under the early works
contract, beside the 16 mixers in this contract. Both runs also found items the answer key did not have (for
example an addendum that turns owner-furnished grit pumps into contractor-furnished, and witnessed US shop testing
for imported gates). Every cite was rechecked independently against a separate text extraction: all passed.

`sample/selftest.sh` passes: 4 planted line items verified, the planted wrong-page cite lands on Unverified.
