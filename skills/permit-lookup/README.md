# Permit lookup (EntitleHQ by Hesiod)

**by [Hesiod](https://hesiodholdings.com)**. Hesiod Holdings designs, builds and runs custom AI agents and data systems on the software a company already runs.

An [Agent Skill](https://agentskills.io) for Claude, OpenAI Codex, GitHub Copilot, Cursor and any agent that reads
`SKILL.md`. Which federal, state and local permits a US civil or infrastructure project type typically triggers, and each state's environmental programs, from the EntitleHQ permitting catalog: 15 project types, 51 state profiles, agency links, as-of dates and flags on unverified fields. The catalog is bundled; no API key or network needed.

**Needs:** Node.js 18+. No network.

## Install

- **Claude Code:** `/plugin marketplace add hesiodholdings/skills`, then `/plugin install construction-skills@hesiod`.
- **Claude.ai / Claude Desktop:** download this folder as a zip and upload it under Settings > Capabilities > Skills.
- **OpenAI Codex, GitHub Copilot, Cursor and other Agent Skills readers:** copy this folder into `.agents/skills/`
  in your project (or `~/.agents/skills/` for all projects).
- **Any agent with a shell:** point it at `SKILL.md`.

## Try it

Run `node scripts/permit-lookup.mjs types`, then for example `node scripts/permit-lookup.mjs required water_wastewater_treatment ID`.

## How well it works

In our benchmark models knew most headline permit facts but 8-10 of 51 agency links they gave were dead; the state profiles carry 203 dated source links, and the skill gives only catalog links. It is a planning screen; the permitting agency decides.

## Licence and support

Apache-2.0 (see `LICENSE.txt`). Questions and issues: contact@hesiodholdings.com or a GitHub issue on this repository. Made by [Hesiod](https://hesiodholdings.com).
