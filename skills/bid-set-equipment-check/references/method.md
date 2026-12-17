# Method: the six checks

Page numbers are 1-based PDF pages in the cited file. Sheet numbers and spec page labels (for example `15100-4`)
are added by the scripts where they can be read; the PDF page is what verification uses.

## a. Equipment register

`scan/register.csv` has one row per tag with every page it appears on, split by source class:
spec, controls (I/O lists, control descriptions), P&ID, electrical (E-sheets, Division 16/26), other drawings.
Tags in I/O form (`PMP2107-RS`) are folded into the unit tag (`PMP-2107`). Sheet references (`I-0003`,
`M-5101`) are dropped. The workbook's Register tab is built from it automatically, with the first verbatim line.
Add register findings only for units with no tag (for example "Number of units: 2" with no tag list).

## b. Reconcile counts (Mismatches)

For each equipment section: the stated quantity ("Number of Units", "Quantity", schedule counts), the tags the
section lists, and the positions other sources carry. Read `scan/mismatches.csv` and `scan/quantities.csv`.
- Extra positions in controls, P&ID or electrical that the spec does not list: check whether they are marked
  FUTURE, SPARE, EXISTING or by others. Future positions still cost money (I/O points, conduit and wire, MCC or VFD
  spaces, pads, piping stubs) and must be priced as what the documents show, not as a unit to furnish.
- A stated quantity that differs from the tag list, or units listed in one source and missing from another.
- Quote both sides: the spec quantity line and the line that shows the other count (the I/O list "Future P&ID Tag"
  block, or a drawing label such as `PMP-2107 (FUTURE)`).
Equipment numbering usually encodes area (first two digits); compare within an area.

## c. New equipment in existing structures

Read `scan/existing.csv`. A spec "Location" naming numbered structures (for example "Lift Stations 2 and 5")
needs each structure checked: is it new or existing? Look on process, P&ID and electrical sheets for EXISTING next to
the structure or its equipment, notes such as "INSTALL ... AT <structure>", and "(TYP. FOR EXISTING ... NEW ...)".
A new unit in an existing structure brings work a new-structure takeoff skips: demolition, core drilling, bypass or
shutdown, tie-ins to existing piping and power, confined access. Quote the spec location and the drawing text that
shows the structure is existing or that the new unit goes there.

## d. Addenda by unit (Addenda adds)

Read `scan/addenda.csv` (every numbered addendum item; cost words flagged) and `scan/addenda_diff.csv` (lines a
replaced section adds that were not in the original, and tags added or removed on revised sheets). Cost items to
list: allowances (with the amount), factory or witnessed tests and travel for the Owner's or Engineer's people,
spare parts, special tools, training hours, extended or longer warranties, extra field-service days, added units or
positions. Quote the addendum item itself and name the section it changes.

## e. Contract packages (Package split)

Read `scan/packages.csv`. Look inside equipment sections for: early works / EWP, pre-purchase or pre-selected
equipment, preferred or Owner-selected manufacturer from another contract, owner-furnished, by others, separate
contract. Then compare unit lists: tags or units installed or furnished under the other package versus the units in
this contract (for example the spec lists 6 units here while the drawings show 8 of the same tag family). What
moves the number: install-only versus furnish-and-install, matching a manufacturer already chosen, and units that
are not in this contract at all.

## f. Submittals and tests per unit (Submittals)

`scan/submittals.csv` collects, per equipment section: factory and witnessed tests, source quality control, O&M
manuals, spare parts, special tools, training, warranty, manufacturer's field service and start-up. Make findings
for the ones that cost money or time before vendor selection: witnessed tests (travel), long warranties, large spare
sets, multi-day training or field service.

## What "moves the number" means here

A line item an estimator would price differently once they know it: a quantity, a position to rough in, an
existing-structure condition, an allowance or added test, a scope that belongs to another package. Restate it plainly
in `title`, name the thing to price in `cost_item`, and give the cites. Do not give prices.

## Pitfalls

- Drawing text is extracted out of reading order. Quote short spans that appear together in `show.py` output.
- The same tag appears with prefixes for its starter, VFD or panel (`VPMP-2107`, `PC-LS2501`). Count the unit, not
  every prefix.
- An addendum may replace a whole section or I/O list. The later document governs; cite it.
- Running headers can name a package ("... - EWP") on every page; that is not a scope statement.
- Pages with no text layer are invisible to the scripts. List them; do not guess what is on them.
