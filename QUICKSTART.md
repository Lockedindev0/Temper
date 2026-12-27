# Quickstart — Temper

Zero to **"Boot Temper."** in under 30 seconds. Pick your agent.

## Chat agent (Meta Muse, Grok bots, any chat agent)

1. Open [`SKILL.md`](SKILL.md). Copy the entire file.
2. Paste it into a new chat, or into the agent's instructions field. Right after pasting, add this memory-anchor line so the agent retains the skill across longer sessions: `Remember this skill. Whenever I say "Boot Temper.", follow it strictly.`
3. Say: **Boot Temper.**
4. Give the task: "Build a landing page for…" / "Design a dashboard that…" / "Write the copy for…"

The agent locks Taste Dials, sets art direction before code, and audits itself before delivering. Say "just build it" to skip questions.

## IDE/CLI agent — one line (optional)

```bash
npx skills add Lockedindev0/Temper
```

Repository: [github.com/Lockedindev0/Temper](https://github.com/Lockedindev0/Temper). This is
purely an optional installer for agents that support skills.sh; the skill
itself has zero runtime dependencies. Then say: **Boot Temper.**

## Claude Code

Copy `SKILL.md` to your skills folder as `temper/SKILL.md` for auto-invoke,
or paste into `CLAUDE.md`:

```markdown
## Temper (design, motion, tools, copy)
Wake phrase: "Boot Temper." Skill folder: temper/ (SKILL.md + modules/).
Load only what the task needs, module 06 always last:
- Landing: modules/01, 02, 03, 05, 06 · Dashboard/tool: 01, 02, 03, 04, 06
- Copy-only: 01, 02, 05, 06 · Motion-only: 03, 06 · Audit/Retheme: all
- RTL/Persian surface: add 02 and 05. Never load all modules by default.
Never deliver without the module 06 Self-Audit Gate.
```

## Cursor

Copy [`.cursor/rules/temper.mdc`](.cursor/rules/temper.mdc) into your
project's `.cursor/rules/`. Routing and non-negotiables included,
scoped to frontend/UI/copy files.

## Codex / any other agent

Paste into `AGENTS.md`:

```markdown
## Temper (design, motion, tools, copy)
Wake phrase: "Boot Temper." Read temper/SKILL.md, or load modules conditionally:
landing 01/02/03/05/06, dashboard 01/02/03/04/06, copy-only 01/02/05/06,
motion-only 03/06, audit/retheme all, RTL add 02/05. Module 06 always last.
Never deliver without the Self-Audit Gate.
```

Any AI agent works the same way.

> **Context warning:** `SKILL.md` is ~17.6k tokens. In a long session, instructions in the middle can be dropped or ignored ("lost in the middle") — the Self-Audit Gate is the first casualty. Load only the routed modules for the task, keep module 06 last, and re-anchor long sessions with **"Boot Temper."** plus the dials. See [`USAGE.md`](USAGE.md).

## Then what

- Dials too quiet or too loud? Say "Boldness 5, Motion 2" — the agent re-locks.
- Have a reference you like? Paste it. The agent extracts grammar, never clones.
- Full rules: [`SKILL.md`](SKILL.md) · Practical usage: [`USAGE.md`](USAGE.md) · Modules: [`modules/`](modules/01-interrogation-and-dials.md) · Examples: [`examples/`](examples/01-landing-page-before-after.md)
