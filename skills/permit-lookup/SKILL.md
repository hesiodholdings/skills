---
name: permit-lookup
description: Looks up which federal, state and local permits a US civil or infrastructure project type typically triggers, and a state's environmental review and permitting programs, from the EntitleHQ permitting catalog by Hesiod (15 project types, 51 state profiles, agency links, as-of dates and unverified-field flags). Use when asked what permits a project needs, which agencies are involved, whether a state has a NEPA-like environmental review act, how states compare for a project type, or to find a permit by keyword - for early planning and scoping.
license: Apache-2.0. See LICENSE.txt.
compatibility: Needs Node.js 18 or later and a code-execution tool. The catalog is bundled in the script; no network access needed.
metadata:
  author: Hesiod
  version: "1.0"
---

# Permit lookup (EntitleHQ permitting catalog)

Answer from the catalog, not from memory. The catalog's value is the mapping from project type to permits, the
agency links and the as-of dates; general knowledge is often out of date on thresholds and links.

## Commands

```
node SKILL_DIR/scripts/permit-lookup.mjs types
node SKILL_DIR/scripts/permit-lookup.mjs required PROJECT_TYPE STATE [--include-unlikely]
node SKILL_DIR/scripts/permit-lookup.mjs state STATE
node SKILL_DIR/scripts/permit-lookup.mjs compare PROJECT_TYPE ST1,ST2,ST3
node SKILL_DIR/scripts/permit-lookup.mjs search KEYWORDS [--level federal|state|local] [--limit N]
```

Run `types` first to map the user's project to a project type id; if two fit, say which you chose and why. States
are two-letter codes or names. Exit 2 prints a usage or input error (for example an unknown project type, with
suggestions).

## Answer

List permits by level (federal, state, local) with the agency, what triggers it and the typical lead time if given.
**Links come only from the catalog output** (`source.urls`, `portal`, a state profile's `sources`). When an entry has
no link, write "no link in catalog"; never add a URL from memory, because remembered agency links are often dead. If
the user wants more links, say which agency to look up. Carry the catalog's as-of date and every `unverified` flag into the answer. Say plainly that this is a
planning screen: triggers depend on site facts (wetlands, disturbed acreage, discharge, federal funding), and the
permitting agency decides. Never present the list as complete for a specific site.
