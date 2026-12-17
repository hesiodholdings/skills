# Pay application check

**by [Hesiod](https://hesiodholdings.com)**. Hesiod Holdings designs, builds and runs custom AI agents and data systems on the software a company already runs.

An [Agent Skill](https://agentskills.io) for Claude, OpenAI Codex, GitHub Copilot, Cursor and any agent that reads
`SKILL.md`. Checks a G702/G703-style pay application to the cent: arithmetic, retainage, change orders, percent complete, overbilling, continuity with the prior application, and over/under billing.

**Needs:** Node.js 18+. JSON, CSV or XLSX in. No network.

## Install

- **Claude Code:** `/plugin marketplace add hesiodholdings/skills`, then `/plugin install construction-skills@hesiod`.
- **Claude.ai / Claude Desktop:** download this folder as a zip and upload it under Settings > Capabilities > Skills.
- **OpenAI Codex, GitHub Copilot, Cursor and other Agent Skills readers:** copy this folder into `.agents/skills/`
  in your project (or `~/.agents/skills/` for all projects).
- **Any agent with a shell:** point it at `SKILL.md`.

## Try it

`sample/pay-app-07.json` with `sample/pay-app-06.json` as the prior application: an invented project with seeded errors. Run `node scripts/pay-app-check.mjs sample/pay-app-07.json --prior sample/pay-app-06.json`.

## How well it works

The arithmetic is exact (integer cents). In our benchmark the margin over a strong model was thin on arithmetic; the continuity checks (application number, carried-forward totals) were what models missed.

## Licence and support

Apache-2.0 (see `LICENSE.txt`). Questions and issues: contact@hesiodholdings.com or a GitHub issue on this repository. Made by [Hesiod](https://hesiodholdings.com).
