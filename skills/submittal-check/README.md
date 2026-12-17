# Submittal check

**by [Hesiod](https://hesiodholdings.com)**. Hesiod Holdings designs, builds and runs custom AI agents and data systems on the software a company already runs.

An [Agent Skill](https://agentskills.io) for Claude, OpenAI Codex, GitHub Copilot, Cursor and any agent that reads
`SKILL.md`. Checks a submittal against its spec section, one finding per testable requirement (comply, deviate, missing), with a spec quote and a submittal quote that a script verifies word for word before the finding is kept.

**Needs:** Node.js 18+. pdftotext for PDFs. No network.

## Install

- **Claude Code:** `/plugin marketplace add hesiodholdings/skills`, then `/plugin install construction-skills@hesiod`.
- **Claude.ai / Claude Desktop:** download this folder as a zip and upload it under Settings > Capabilities > Skills.
- **OpenAI Codex, GitHub Copilot, Cursor and other Agent Skills readers:** copy this folder into `.agents/skills/`
  in your project (or `~/.agents/skills/` for all projects).
- **Any agent with a shell:** point it at `SKILL.md`.

## Try it

`sample/spec-sample.txt` and `sample/submittal-sample.txt` are an invented gate-valve spec and data sheet with two deviations and one missing certification.

## How well it works

In our benchmark against bare models the edge was precision: findings that cannot be quoted are dropped instead of asserted.

## Licence and support

Apache-2.0 (see `LICENSE.txt`). Questions and issues: contact@hesiodholdings.com or a GitHub issue on this repository. Made by [Hesiod](https://hesiodholdings.com).
