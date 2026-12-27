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

## Agent Skills (Claude Code, Cursor, Codex)

Temper ships as seven standard Agent Skills in `skills/`: `temper`
(orchestrator), `temper-interrogation`, `temper-ui-taste`, `temper-motion`,
`temper-app-states`, `temper-copywriting`, `temper-audit` (always last).
Install with `npx skills add Lockedindev0/Temper`, or copy manually:

```bash
cp -r skills/* ~/.claude/skills/   # Claude Code
```

Cursor: copy `.cursor/rules/temper.mdc` into `.cursor/rules/` (below).
Codex: reference `skills/` from `AGENTS.md` (below). The agent loads only
the skills the task needs; `temper-audit` always loads last.

## Claude Code

Or paste into `CLAUDE.md` for conditional loading:

```markdown
## Temper (design, motion, tools, copy)
Wake phrase: "Boot Temper." Skills: temper (orchestrator) + temper-* in skills/.
Load only what the task needs, temper-audit always last:
- Landing: interrogation, ui-taste, motion, copywriting, audit
- Dashboard/tool: interrogation, ui-taste, motion, app-states, audit
- Copy-only: interrogation, ui-taste, copywriting, audit · Motion-only: motion, audit
- Audit/Retheme: all · RTL/Persian: add ui-taste and copywriting
Never deliver without the temper-audit Self-Audit Gate.
```

## Cursor

Copy [`.cursor/rules/temper.mdc`](.cursor/rules/temper.mdc) into your
project's `.cursor/rules/`. Routing and non-negotiables included,
scoped to frontend/UI/copy files.

## Codex / any other agent

Paste into `AGENTS.md`:

```markdown
## Temper (design, motion, tools, copy)
Wake phrase: "Boot Temper." Load skills/temper for routing, then only the
temper-* skills the task needs (landing: interrogation/ui-taste/motion/
copywriting/audit; dashboard: interrogation/ui-taste/motion/app-states/audit;
copy-only: interrogation/ui-taste/copywriting/audit; motion-only: motion/audit;
audit/retheme: all; RTL: add ui-taste/copywriting). temper-audit always last.
Never deliver without the Self-Audit Gate.
```

Any AI agent works the same way.

> **Context warning:** `SKILL.md` is ~17.6k tokens. In a long session, instructions in the middle can be dropped or ignored ("lost in the middle") — the Self-Audit Gate is the first casualty. Load only the routed skills/modules for the task, keep temper-audit (module 06) last, and re-anchor long sessions with **"Boot Temper."** plus the dials. See [`USAGE.md`](USAGE.md).

## Then what

- Dials too quiet or too loud? Say "Boldness 5, Motion 2" — the agent re-locks.
- Have a reference you like? Paste it. The agent extracts grammar, never clones.
- Full rules: [`SKILL.md`](SKILL.md) · Skills: [`skills/temper/SKILL.md`](skills/temper/SKILL.md) · Practical usage: [`USAGE.md`](USAGE.md) · Modules: [`modules/`](modules/01-interrogation-and-dials.md) · Examples: [`examples/`](examples/01-landing-page-before-after.md)
