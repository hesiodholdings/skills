# Bid-set equipment check

**by [Hesiod](https://hesiodholdings.com)**. Hesiod Holdings designs, builds and runs custom AI agents and data systems on the software a company already runs.

An [Agent Skill](https://agentskills.io) for Claude, OpenAI Codex, GitHub Copilot, Cursor and any agent that reads
`SKILL.md`. Point it at a water, wastewater or process-plant bid set (spec book, drawings, I/O lists, addenda as
PDFs). It builds a page-cited equipment register and finds the line items that move the number:

- unit counts that disagree between the spec, P&IDs, controls and electrical, with future and spare positions flagged
- new equipment going into existing structures
- what each addendum adds by unit: allowances, witnessed factory tests, spares, training, warranties
- equipment split between contract packages (early works, pre-purchase, owner-furnished)
- submittal and test requirements per unit, before vendor selection

Every value quotes its page. A script checks each quote against the text of the cited page; anything that fails goes
to an Unverified tab and stays out of the findings. Output: an .xlsx workbook (Summary, Register, Mismatches,
Existing-structure items, Addenda adds, Package split, Submittals, Unverified, Sources) and a one-page summary.

**Needs:** Python 3.8+, standard library only. pdftotext (poppler-utils) recommended; pypdf works as a fallback.
OCR optional (tesseract). Runs locally, no network, no API key. A 4,000-page bid set extracts in about a minute.

## Install

- **Claude Code:** `/plugin marketplace add hesiodholdings/skills`, then `/plugin install construction-skills@hesiod` (or copy this folder into `~/.claude/skills/`).
- **Claude desktop / Claude.ai:** download this folder as a zip and upload it under Settings > Capabilities > Skills.
- **OpenAI Codex:** copy this folder into `~/.codex/skills/` (or `.agents/skills/` in a project).

Then ask: "Run the bid-set equipment check on ./bidset."

## Try it

`bash sample/selftest.sh` runs the whole chain on an invented three-file plant bid set (`sample/bidset/`) with four
planted line items and one planted bad citation, and checks that the four verify and the bad one lands on
Unverified.

## How well it works

We ran it with a fresh agent that had only this skill on a public 9 MGD wastewater plant bid set (project manual near
3,000 pages, three drawing volumes, five addenda; 3,992 pages). See `TESTED.md`.

## Licence and support

Apache-2.0 (see `LICENSE.txt`). Questions and issues: contact@hesiodholdings.com or a GitHub issue on this repository. Made by [Hesiod](https://hesiodholdings.com).

The skill produces a screening aid for an estimator. It does not certify quantities or scope; the contract documents govern.
