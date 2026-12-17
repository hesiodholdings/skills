# Valuation

Use the contract's own method first. Give a range: low is what the records prove today; high adds what the
records indicate but do not yet document (for example hours a daily report gives as "most of the day").

## Order of methods

1. **Unit prices** in the contract, when the work is a unit price item. Quantity low = measured in the records,
   high = the higher supported figure. Check any variation clause (often 25%) before claiming a new unit price.
2. **Agreed lump sum**, supported by a supplier quote or a comparable approved CO on the same job.
3. **Cost of the work plus fee** (T&M): labor hours from daily reports times the crew's burdened rate, equipment
   hours times the contract's rate source (often the Blue Book rate for owned equipment), materials from invoices
   or quotes, subcontract invoices; then the contract fee per category.
4. **Time-related cost**: compensable days times the field overhead per day (superintendent, trailer, equipment on
   standby, small tools). Only when the delay is compensable and on the critical path.

## Price from the records

Every valuation line carries `sources`: quotes from the records that show its hours, quantity or amount, and its
rate or price (crew-rate sheet, invoice, quote, bid form). The script checks the figure is written in the quote.
When the records hold no hours, quantity, invoice or quote for the work, the item is not priced: mark it blocked
and name the record that would price it.

## When the records lack only a rate

Hours or quantities are in the records but a rate is not: use a default, set `rate_assumed: true`, and say so in
`assumptions`. If more than half the value rests on assumed figures, the script stops the item; mark it blocked.
Defaults (2026 US union-scale heavy civil; replace with the contractor's cost report rates):

| Input | Low | High |
|---|---|---|
| Laborer / pipe layer, burdened | $78/h | $95/h |
| Operator, burdened | $95/h | $115/h |
| Foreman, burdened | $95/h | $120/h |
| Electrician (sub), burdened | $110/h | $140/h |
| Excavator 30-40 t, operated rate excluded | $120/h | $165/h |
| Field overhead per day, mid-size plant job | $2,500 | $4,500 |

## What not to do

- No profit on top of a unit price; unit prices already carry it.
- No fee on categories the contract excludes from fee.
- Do not price a delay twice (as standby hours and as daily overhead for the same days).
- Do not round the range to look tidy; the script carries cents.
