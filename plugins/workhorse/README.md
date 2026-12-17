# Workhorse plugin for Claude

This plugin connects Claude to Workhorse, the construction project record system from Hesiod Holdings.

## What it adds

- The Workhorse connector at `https://workhorse-v2.vercel.app/api/mcp`. You sign in with OAuth for one project.
- The `workhorse-records` skill. It tells Claude how to read, cite and draft project records.
- The `/workhorse:status` command. It lists overdue submittals, open RFIs by age and recent daily logs.

## Install

```
/plugin marketplace add OWNER/workhorse-plugin
/plugin install workhorse@hesiod
```

Then run `/mcp`, choose `workhorse`, and sign in. Workhorse asks which project to connect and reads with your role.

## Access

Every connection holds one project and one role. Read tools change nothing. Draft tools appear only where a project
admin turns drafts on, and a person sends or publishes each draft in Workhorse. Configuration tools appear only where
a company admin turns them on, and every change is written to the project history.

## Privacy

See https://hesiodholdings.com/privacy.

## License

Proprietary. Copyright 2026 Hesiod Holdings LLC.

Support: contact@hesiodholdings.com

---

Built by [Hesiod Holdings](https://hesiodholdings.com). Hesiod Holdings helps engineering and construction firms integrate AI seamlessly into their operations.
