# Schedule check

**by [Hesiod](https://hesiodholdings.com)**. Hesiod Holdings designs, builds and runs custom AI agents and data systems on the software a company already runs.

An [Agent Skill](https://agentskills.io) for Claude, OpenAI Codex, GitHub Copilot, Cursor and any agent that reads
`SKILL.md`. Reads a Primavera P6 XER, P6 XML or Microsoft Project XML schedule, recalculates it with CPM and runs the DCMA 14-point assessment and specification checks. The script calculates; the model explains.

**Needs:** Node.js 18+. No network.

## Install

- **Claude Code:** `/plugin marketplace add hesiodholdings/skills`, then `/plugin install construction-skills@hesiod`.
- **Claude.ai / Claude Desktop:** download this folder as a zip and upload it under Settings > Capabilities > Skills.
- **OpenAI Codex, GitHub Copilot, Cursor and other Agent Skills readers:** copy this folder into `.agents/skills/`
  in your project (or `~/.agents/skills/` for all projects).
- **Any agent with a shell:** point it at `SKILL.md`.

## Try it

`sample/sample-pump-station.xer` is an invented pump station schedule. Run `node scripts/schedule-check.mjs sample/sample-pump-station.xer`.

## How well it works

In our benchmark, models reading schedule files directly got every field right in 23-31% of cases; this engine is deterministic and matched hand-worked networks exactly. The engine is Almanac, Hesiod's open-source schedule library.

## Licence and support

Apache-2.0 (see `LICENSE.txt`). Questions and issues: contact@hesiodholdings.com or a GitHub issue on this repository. Made by [Hesiod](https://hesiodholdings.com).
