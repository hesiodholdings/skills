# IFC georeference check

**by [Hesiod](https://hesiodholdings.com)**. Hesiod Holdings designs, builds and runs custom AI agents and data systems on the software a company already runs.

An [Agent Skill](https://agentskills.io) for Claude, OpenAI Codex, GitHub Copilot, Cursor and any agent that reads
`SKILL.md`. Point it at an IFC model and, if you have them, a few surveyed points. It tells you whether the model
lands in the right place on the map, and if not, why:

- reads the georeference: IFC4 / IFC4.3 `IfcMapConversion` + `IfcProjectedCRS`, or IFC2x3 `ePSet_MapConversion`
- checks CRS, map unit, scale, rotation, vertical datum, TrueNorth and the site latitude/longitude against each other
- compares the model to survey control: residuals, RMS, and the one point that does not fit the others
- diagnoses the usual causes: US survey foot vs international foot (a 13 ft shift at California state plane
  coordinates), a grid-to-ground factor folded into Scale, a rotation entered with the wrong sign, swapped axes,
  wrong zone
- fits a corrected map conversion from the control and writes it to a copy of the IFC, or adds one to a model that
  has none
- exports every element's placement in state plane coordinates (CSV) or WGS84 (GeoJSON) for GIS and stakeout

**Needs:** Python 3.8+, standard library only. Optional `pyproj` adds latitude/longitude, CRS area-of-use and
meridian-convergence checks and GeoJSON. Runs locally, no network, no API key.

## Install

- **Claude Code:** `/plugin marketplace add hesiodholdings/skills`, then `/plugin install construction-skills@hesiod`.
- **Claude.ai / Claude Desktop:** download this folder as a zip and upload it under Settings > Capabilities > Skills.
- **OpenAI Codex, GitHub Copilot, Cursor and other Agent Skills readers:** copy this folder into `.agents/skills/`
  in your project (or `~/.agents/skills/` for all projects).
- **Any agent with a shell:** point it at `SKILL.md`.

## Try it

`sample/` holds an invented pump station in seven versions (correct, wrong foot, wrong rotation sign, no
georeference, Eastings/Northings swapped, wrong zone, IFC2x3 psets) and two control files (one and two planted
blunders).

```
python3 scripts/georef.py report sample/example-creek-foot.ifc
python3 scripts/georef.py check  sample/example-creek-rotation.ifc --control sample/control.csv
python3 scripts/georef.py fit    sample/example-creek-local.ifc --control sample/control.csv --crs EPSG:2228 --map-unit ftUS --write geo.ifc
bash sample/selftest.sh
```

## How well it works

See `TESTED.md`. A seeded volume test (`tests/volume/`) runs the skill on 12,000 generated models with 10,000
planted faults and 2,000 clean controls; placements match the IfcOpenShell geometry kernel to floating-point
precision on 113,478 generated placements; the self-test passes on Python 3.8 and 3.12.

## Licence and support

Apache-2.0 (see `LICENSE.txt`). Questions and issues: contact@hesiodholdings.com or a GitHub issue on this repository. Made by [Hesiod](https://hesiodholdings.com).
