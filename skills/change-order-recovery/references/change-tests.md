# Is it a change? Tests by lead type

Each test names what the records must show. When the lead fails the test, it goes in `excluded` with the reason.
When the lead may well pass but the records cannot show it, the item is `blocked` and names the record that would
settle it. Do not turn a gap in the records into a guess either way.

| Lead | It is a change when | It is not when |
|---|---|---|
| RFI response | The response requires more, different or better work than the drawings and specs (quote both) | It confirms the documents ("proceed per plans"), or the contractor's own error prompted it |
| Submittal return | The reviewer requires something beyond the spec (upgrade, added item, different product) and the contractor complied | The submittal did not meet the spec and the return enforces it |
| Field order | The work cost labor, equipment or material beyond the base scope, whatever the FO says about price | The change was minor and the records show no added cost |
| Work change directive | Always priceable; check it reached a CO | It is already on an approved CO |
| Owner or engineer email, meeting minutes | Someone with authority directed added or changed work in writing and it was performed | The person had no authority and nobody with authority ratified it |
| Verbal direction logged only in the contractor's own daily report | Blocked until written: needs the written confirmation (FO, WCD, e-mail or the contractor's notice to the engineer) | The work is the contractor's own scope anyway |
| Site condition, unmarked utility | The condition was not shown or differs materially from the contract documents and technical data | The documents showed it, or the contract put the risk on the contractor (check the clause) |
| Delay, standby | An owner-caused event stopped or slowed planned work; records show idle crew or equipment and dates | Contractor-caused, concurrent with contractor delay, weather inside the allowance, inside float |
| Uncovering or re-testing | Engineer ordered it and the work proved compliant | The work was covered contrary to a request, or proved defective |
| Quantity | Measured or as-built quantity of a unit price item exceeds the quantity billed | Billing already reflects the measured quantity |
| Damage repair | Damage caused by others (owner forces, other contractors) | Damage the contractor caused |
| Rework after a failed test | Never, unless the failure came from owner-furnished items or a design error | The contractor's work failed |

## Thread-following

One item usually spans several records. Example: a daily report notes a crew stopped at a buried line; an email that
afternoon notifies the engineer; the engineer's reply says to remove it and track costs; the next two daily reports
log hours and equipment; nothing reaches the CO log. Cite the strongest two to four of those, not all of them.

## Double counting

- One event, one item. Standby during a differing condition belongs in that item, not a separate delay item.
- If an approved CO covered the direct work, check whether it excluded impacts; many contracts make a signed CO
  full accord and satisfaction, which bars a later impact claim for the same change.

## Blocked, not guessed

Mark the item `blocked` and name the document when:
- **The deciding clause is not in the records.** The table of contents lists a section printed in a volume you do
  not have, or a clause refers to an addendum, subcontract or report that is missing. Do not substitute a general
  clause to reach a decision the missing section would make. But when another record states what the missing
  document requires and nothing disputes it (a submittal cover, a notice, an RFI question or response quoting it),
  that record is the evidence: claim the item and name the missing sheet in `risks`.
- **Records contradict each other** on whether the work was directed, deleted or done (the log cites a direction
  that the cited document does not contain). Name the record that resolves it.
- **The only direction is verbal**, or only in the contractor's own notes.
- **Nothing prices it**: no hours, quantities, invoice or quote for the work. Name the time cards, delivery tickets
  or invoices needed. Do not price it from default rates and guessed hours.
- **The change-order log, SOV or contract is missing** from the records (the script blocks the whole run).

Blocked items keep their notice clock. Add the notice rules so the report shows how long the contractor has to get
the document.

## Duplicates under another number

The change-order log may carry the same work under a PCO or CO number the field records never mention. Before
claiming an orphan FO, RFI or WCD, read every log row's description and the SOV change-order lines. Same work, same
place: exclude it as already billed. The script also matches by wording and stops the item until you resolve it.
