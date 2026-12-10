# apprentice

A Claude Code plugin for learning software design and how systems work while Claude does
real work in your repos. It adds one output style, `apprentice:lite`. For each task, Claude:

1. introduces the task in a few lines,
2. offers a 2-minute tour of the code it will change (files, a diagram, real excerpts with
   clickable `file:line` links),
3. asks how you'd approach it, then compares with its own plan,
4. asks only about real design decisions your plan didn't settle (A/B, then "why?"),
5. shows how it checked the work, and
6. asks you to write the commit message, then gives feedback.

## What's included

- **The output style** `apprentice:lite` (in `plugins/apprentice/output-styles/lite.md`).
- **Three hooks** (in `plugins/apprentice/hooks/hooks.json`) that keep the style working in long
  sessions. They do nothing unless `apprentice:lite` is your active output style:
  - at session start and after the conversation is compacted, they restate the task flow;
  - with each message, a one-line reminder;
  - if Claude changed code and tries to finish without showing its checks or asking for your
    commit message, it's sent back once (never while it's waiting for your answer, and not
    if you said "skip").

## Install

In a shell:
```
claude plugin marketplace add mayarajan3/claude-plugins
claude plugin install apprentice@mayarajan3-plugins
```
(or in a session: `/plugin marketplace add mayarajan3/claude-plugins`, then `/plugin install apprentice@mayarajan3-plugins`)

Then turn the style on: in a session run `/config` → Output style → **apprentice:lite**,
and start a new session.

### desolate workspaces

A workspace's home folder doesn't outlive the workspace, so install it from the
devcontainer. Add this to `postCreateCommand` in `.devcontainer/devcontainer.json`
(or run it once per new workspace):
```
claude plugin marketplace add mayarajan3/claude-plugins && claude plugin install apprentice@mayarajan3-plugins
```

## Update

Edit `output-styles/lite.md` (or the hooks), bump `version` in
`.claude-plugin/plugin.json`, and push. Users get it with
`claude plugin marketplace update mayarajan3-plugins`.

## Check it

`claude plugin validate .` from the repo root, or `claude plugin validate plugins/apprentice`.
