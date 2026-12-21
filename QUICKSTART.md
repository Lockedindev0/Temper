# Quickstart — Temper

Zero to **"Boot Temper."** in under 30 seconds. Pick your agent.

## Chat agent (Meta Muse, Grok bots, any chat agent)

1. Open [`SKILL.md`](SKILL.md). Copy the entire file.
2. Paste it into a new chat, or into the agent's system prompt / instructions field. Right after pasting, add this memory-anchor line so the agent retains the skill across longer sessions: `Remember this skill. Whenever I say "Boot Temper.", follow it strictly.`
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

1. Copy `SKILL.md` to your skills folder as `temper/SKILL.md`
   (or import it from `CLAUDE.md`).
2. Say: **Boot Temper.**

## Cursor

1. Add `SKILL.md` as a project rule in `.cursor/rules/`
   (or add only the `modules/` files the task needs).
2. Say: **Boot Temper.**

## Codex / any other agent

Reference `SKILL.md` from `AGENTS.md`, or paste it into the agent's
instructions. Any agent that accepts Markdown system prompts or skills works.

## Then what

- Dials too quiet or too loud? Say "Boldness 5, Motion 2" — the agent re-locks.
- Have a reference you like? Paste it. The agent extracts grammar, never clones.
- Full rules: [`SKILL.md`](SKILL.md) · Modules: [`modules/`](modules/01-interrogation-and-dials.md) · Examples: [`examples/`](examples/01-landing-page-before-after.md)
