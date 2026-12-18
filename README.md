# Hesiod skills, plugins and MCP servers for construction

**by [Hesiod](https://hesiodholdings.com)**. Hesiod Holdings designs, builds and runs custom AI agents and data
systems on the software a company already runs.

Eight [Agent Skills](https://agentskills.io) for construction work. Each one pairs instructions for the model with a
script that does the exact part: dates, float, quotes, sums and lookups. They run locally, need no API key, and work
in Claude, OpenAI Codex, GitHub Copilot, Cursor and any agent that reads `SKILL.md`.

| Skill | What it does |
|---|---|
| [change-order-recovery](skills/change-order-recovery) | Finds changed work that was never priced or billed and drafts the change-order requests, every quote verified. |
| [schedule-check](skills/schedule-check) | Primavera P6 XER/XML and MS Project XML: CPM recalculation, longest path, DCMA 14-point checks. |
| [submittal-check](skills/submittal-check) | Submittal vs spec section, one finding per requirement, both quotes verified word for word. |
| [pay-app-check](skills/pay-app-check) | G702/G703 pay application to the cent: arithmetic, retainage, continuity, over/under billing. |
| [bid-tab-check](skills/bid-tab-check) | Bid tab extensions, corrected ranking, unbalanced and front-loaded unit prices. |
| [bid-set-equipment-check](skills/bid-set-equipment-check) | Plant bid set (specs, drawings, I/O lists, addenda): page-cited equipment register, count mismatches incl. future positions, new units in existing structures, addendum cost adds, package split, test and submittal requirements; every quote verified. |
| [ifc-georeference-check](skills/ifc-georeference-check) | IFC model vs the map and the survey: CRS, units, scale, rotation and datum checks, control residuals, the usual causes (wrong foot, grid vs ground, rotation sign) diagnosed, a corrected map conversion written back. |
| [permit-lookup](skills/permit-lookup) | Permits a US project type triggers and each state's programs, from the EntitleHQ permitting catalog. |

Every skill folder has a small invented sample to try it on.

## Install

**Claude Code**

```
/plugin marketplace add hesiodholdings/skills
/plugin install construction-skills@hesiod
```

**Claude.ai and Claude Desktop:** zip a skill folder and upload it under Settings > Capabilities > Skills.

**OpenAI Codex, GitHub Copilot, Cursor, Gemini CLI and others:** copy a skill folder into `.agents/skills/` in your
project, or `~/.agents/skills/` for every project. Or `npx skills add hesiodholdings/skills`.

## Also from Hesiod

- **Hesiod Checks** remote MCP server: the same checks hosted, for agents without a code tool.
  `https://hesiod-checks-api.vercel.app/mcp` ([mcp/checks/server.json](mcp/checks/server.json)).
- **EntitleHQ Permitting by Hesiod** MCP server: [hesiodholdings/entitlehq-permitting-mcp](https://github.com/hesiodholdings/entitlehq-permitting-mcp).
- **Almanac**: open-source P6 XER / P6 XML / MS Project XML reader, writer, CPM engine and MCP server:
  [hesiodholdings/almanac](https://github.com/hesiodholdings/almanac).
- **Workhorse** plugin: Claude connector for Workhorse project records ([plugins/workhorse](plugins/workhorse)).

## Licence and support

Apache-2.0 (see [LICENSE](LICENSE)). The Workhorse plugin folder carries its own terms. Questions and issues:
contact@hesiodholdings.com, or open a GitHub issue.

Samples are invented. The skills produce drafts and screens for a qualified reviewer; they do not certify, approve or
determine anything.
