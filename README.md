# Maya Rajan's Claude Code plugins

A plugin marketplace for Claude Code. Add it once:

```
claude plugin marketplace add mayarajan3/claude-plugins
```
(or in a session: `/plugin marketplace add mayarajan3/claude-plugins`)

Then install any plugin below with `claude plugin install <name>@mayarajan3-plugins`.

| Plugin | What it does |
|---|---|
| [apprentice](plugins/apprentice/) | Learn software design and how systems work while Claude does real work: a short code tour before each task, your plan first, real design decisions, and your commit message at the end. |

## Add a new plugin

1. Create `plugins/<name>/` with `.claude-plugin/plugin.json` (at least `"name": "<name>"`) and its
   components (`skills/`, `output-styles/`, `hooks/hooks.json`, …).
2. Add an entry to `.claude-plugin/marketplace.json`:
   `{ "name": "<name>", "source": "./plugins/<name>", "description": "…" }`
   (the entry's `name` must match the one in its `plugin.json`).
3. Run `claude plugin validate .`, then push.

To get updates: `claude plugin marketplace update mayarajan3-plugins`.
