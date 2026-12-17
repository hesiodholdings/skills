# Change-order recovery

**by [Hesiod](https://hesiodholdings.com)**. Hesiod Holdings designs, builds and runs custom AI agents and data systems on the software a company already runs.

An [Agent Skill](https://agentskills.io) for Claude, OpenAI Codex, GitHub Copilot, Cursor and any agent that reads
`SKILL.md`. Finds work on a construction project that changed scope, cost or time and was never priced or billed, then drafts the change-order requests. The model reads and judges; Python scripts verify every quote word for word, match the change-order log, compute notice deadlines and price each item in integer cents, and decide when each item is done (ACCEPTED, BLOCKED, REJECTED).

**Needs:** Python 3.9+. Reads PDF (via pdftotext, pypdf or pdfplumber), EML, TXT, CSV, XLSX, DOCX. No network.

## Install

- **Claude Code:** `/plugin marketplace add hesiodholdings/skills`, then `/plugin install construction-skills@hesiod`.
- **Claude.ai / Claude Desktop:** download this folder as a zip and upload it under Settings > Capabilities > Skills.
- **OpenAI Codex, GitHub Copilot, Cursor and other Agent Skills readers:** copy this folder into `.agents/skills/`
  in your project (or `~/.agents/skills/` for all projects).
- **Any agent with a shell:** point it at `SKILL.md`.

## Try it

`sample/records/` is a small invented project (a lift station rehabilitation) with two recoverable changes, one item already on a change order, and one verbal-only request. Ask your agent: *"Use the change-order-recovery skill on sample/records, as of 2027-06-30."*

## How well it works

In internal testing on a public bid set with invented, labelled field records (26 cases), Claude Sonnet and Opus both found every seeded change, made no false acceptances, and every quote verified. Real project records are messier; treat the output as a draft for the project manager.

## Licence and support

Apache-2.0 (see `LICENSE.txt`). Questions and issues: contact@hesiodholdings.com or a GitHub issue on this repository. Made by [Hesiod](https://hesiodholdings.com).
