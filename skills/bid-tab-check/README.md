# Bid tab check

**by [Hesiod](https://hesiodholdings.com)**. Hesiod Holdings designs, builds and runs custom AI agents and data systems on the software a company already runs.

An [Agent Skill](https://agentskills.io) for Claude, OpenAI Codex, GitHub Copilot, Cursor and any agent that reads
`SKILL.md`. Checks a bid tabulation: extensions and totals for every bidder, corrected ranking, and unbalanced or front-loaded unit prices against the median and the engineer's estimate.

**Needs:** Node.js 18+. JSON, CSV or XLSX in. No network.

## Install

- **Claude Code:** `/plugin marketplace add hesiodholdings/skills`, then `/plugin install construction-skills@hesiod`.
- **Claude.ai / Claude Desktop:** download this folder as a zip and upload it under Settings > Capabilities > Skills.
- **OpenAI Codex, GitHub Copilot, Cursor and other Agent Skills readers:** copy this folder into `.agents/skills/`
  in your project (or `~/.agents/skills/` for all projects).
- **Any agent with a shell:** point it at `SKILL.md`.

## Try it

`sample/bid-tab-sample.json` is an invented pipeline bid with seeded errors. Run `node scripts/bid-tab-check.mjs sample/bid-tab-sample.json`.

## How well it works

In our benchmark a strong model did this well on its own; the script makes the arithmetic repeatable and auditable.

## Licence and support

Apache-2.0 (see `LICENSE.txt`). Questions and issues: contact@hesiodholdings.com or a GitHub issue on this repository. Made by [Hesiod](https://hesiodholdings.com).
