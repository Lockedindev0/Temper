[English](README.md) · [فارسی](README.fa.md) · [简体中文](README.zh-CN.md) · [العربية](README.ar.md) · [Español](README.es.md) · [Türkçe](README.tr.md) · [Русский](README.ru.md) · [日本語](README.ja.md)

# Temper

**Taste is a system, not a vibe.**

A zero-dependency agent bootstrapping skill that levels up any agent — Meta Muse, Grok bots, Claude Code, Cursor, Codex, or any other AI agent — across design, motion, interactive tools, and copywriting. Paste one file, say **"Boot Temper."**, and the agent stops shipping generic output.

Pure Markdown. No CLI, no API keys, no network calls, nothing to install.

## Quick install

```bash
npx skills add Lockedindev0/Temper
```

That installs the 7 standard Agent Skills under [`skills/`](skills/) for IDE/CLI agents. Prefer manual? Copy `skills/*` into your agent's skills folder (e.g. `~/.claude/skills/`). Chat agent? Paste the single-file [`SKILL.md`](SKILL.md) and say **"Boot Temper."**

## Why Temper?

- **A complete 4-layer system, not a ban list** — interrogation with Taste Dials, positive art direction, motion + tool engineering, and a mandatory audit, in that order.
- **Self-Audit Gate before delivery** — a silent 5-point pass/fail inspection the agent must pass and fix against, ending in an honest 5-line delivery note. Never skipped.
- **Real RTL and Persian support** — logical CSS/Tailwind properties enforced, Persian typography rules (display/body pairing, line-height, digit system), not an afterthought.
- **Multi-format, one source of truth** — 7 modular Agent Skills for routed loading, a single-file master for chat agents, a Cursor rule; all generated from `modules/` so they cannot drift apart.
- **Honest evidence** — before/after captures and scored evals below, with limitations stated plainly in [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md).

## Before / After (Visual Proof)

Same prompt, same agent, no retouching — Raw Agent vs. Temper-booted Agent. Look at the hierarchy, the copy, and whether the dashboard actually works: that gap is the whole point of Temper. Captured 2026-12-27 from the scored self-eval run in [`evals/runs/2026-12-27-muse-spark.md`](evals/runs/2026-12-27-muse-spark.md) (agent: Muse Spark, Temper v1.3.0; single-agent self-eval, caveats in the run file). Demo pages live in [`assets/demo/`](assets/demo/); capture specs in [`assets/README.md`](assets/README.md). No retouching beyond cropping.

| Raw Agent — Prompt 1, Ledgerline landing | Temper-booted Agent — same prompt |
|---|---|
| ![Raw Agent landing](assets/before-landing.png) | ![Temper landing](assets/after-landing.png) |
| Raw Agent — Prompt 2, courier dashboard | Temper-booted Agent — same prompt |
| ![Raw Agent dashboard](assets/before-dashboard.png) | ![Temper dashboard](assets/after-dashboard.png) |

Motion demo — the Temper landing reveal, one signature moment:

![Temper motion demo](assets/motion-demo.gif)

Benchmark protocol, rubric, and results: [`evals/README.md`](evals/README.md) · [`evals/rubric.md`](evals/rubric.md) · [`evals/results.md`](evals/results.md). Read the scores with care: so far this is a single-agent, unblinded self-eval — directional, not proof. The full caveats are in [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md), and [`evals/METHOD.md`](evals/METHOD.md) describes how to run an independent, multi-agent, blind-judged eval.

## Why this exists

Most taste skills for agents are fragmented:

| Fragmented approach | What it misses |
|---|---|
| Filter-only anti-slop lists | Ban tropes, give no positive direction — the agent avoids purple gradients and still ships a lifeless page |
| Landing-page-only design skills | Ignore apps, tools, and dashboards: no empty/loading/error states, dead buttons, no keyboard path |
| CLI-heavy toolkits | Need installs and keys before the first useful output; break in chat agents entirely |
| Copy-only or motion-only packs | Fix one layer while the others stay generic |

Temper is complete and multi-format: standard Agent Skills (`skills/temper*`, one folder per skill) for IDE/CLI agents that load only what the task needs, a single-file master (`SKILL.md`) for chat agents, and composable modules (`modules/`) as the source of truth both are generated from. It gives positive art direction, not just bans — and ends with a mandatory self-audit gate the agent must pass before delivering.

## The 4 layers

1. **Rapid Interrogation** — max 3 sharp questions, then lock the Taste Dials. "Just build it" → opinionated defaults, stated in one line. References are mined for grammar, never cloned.
2. **Core Taste & Anti-Slop Engine** — hard bans on generic defaults, required positive craft moves, and art direction (concept, type, color, grid, RTL rules) decided before any code.
3. **Motion Craft & Tool Engineering** — named easing curves and spring physics, duration bands, mandatory reduced-motion; empty/loading/error states, accessibility, and responsive checks for real tools and dashboards.
4. **Mandatory Self-Audit Gate** — silent 5-point inspection; violations fixed before delivery, never apologized for after. Delivery ends with a short note: dials, concept, what was verified, known limits, and why this direction.

## Taste Dials

Locked in Layer 1, scale 1–5. They change real decisions — density, whitespace, animation count and duration, type and color contrast — not adjectives.

| Dial | 1 | 3 (default) | 5 |
|---|---|---|---|
| **Minimalism** | Dense, information-rich | Balanced density, clear grouping | Near-empty; one element owns the screen |
| **Motion Intensity** | State changes only | Staggered reveals + one signature moment | Motion is the product |
| **Visual Boldness** | Neutral, quiet, system-like | Distinct display type + one strong accent | Type as image, rule-breaking layout |

Quick Modes set starting dials by task type: **Landing** (Minimalism 3–4 · Motion 3–4 · Boldness 4–5), **Tool/Dashboard** (2–3 · 1–2 · 2), **Copy-only** (Layer 2 + copy rules + human audit), **Audit / Retheme** (existing product; dials inherited, logic untouched, 5-Point PASS/FAIL summary).

## How to use with any agent

The skill is given to an agent so the agent levels up. Two formats, same rules:

- **Single file (`SKILL.md`)** — for chat agents: Meta Muse, Grok bots, and generic chat agents. Copy the whole file, paste it in, say **"Boot Temper."**
- **Agent Skills (`skills/`)** — standard format for IDE/CLI agents: Claude Code, Cursor, Codex. Seven independent skills; the agent loads only what the task needs, `temper-audit` always last.
- **Modular (`modules/`)** — the source of truth the skills and master are generated from; reference modules directly if your agent prefers plain files.

Any other AI agent works the same way: give it `SKILL.md`, or the modules in order.

## Quick install

**Chat agent (Meta Muse, Grok, any chat agent) — under 30 seconds:**

1. Open [`SKILL.md`](SKILL.md) and copy the entire file.
2. Paste it into a new chat, or into the agent's instructions field. Right after pasting, add this memory-anchor line so the agent retains the skill across longer sessions: `Remember this skill. Whenever I say "Boot Temper.", follow it strictly.`
3. Say **"Boot Temper."** and give the task.

**IDE/CLI agent — one line (optional):**

```bash
npx skills add Lockedindev0/Temper
```

Repository: [github.com/Lockedindev0/Temper](https://github.com/Lockedindev0/Temper). `npx skills add` is purely an optional installer for agents that support skills.sh; the skill itself has zero runtime dependencies — it is Markdown an agent reads.

### Agent Skills (standard format)

Temper ships as seven standard Agent Skills under [`skills/`](skills/temper/SKILL.md), each a folder with its own `SKILL.md` and auto-trigger description:

| Skill | Loads when |
|---|---|
| `temper` | Orchestrator — "Boot Temper.", routing, Taste Dials summary, delivery note |
| `temper-interrogation` | Start of any task: brief, Taste Dials, Quick Modes, reference grammar |
| `temper-ui-taste` | Designing/redesigning UI: hard bans, exceptions, art direction, RTL/Persian |
| `temper-motion` | Animating or reviewing motion: easing, springs, reduced-motion |
| `temper-app-states` | Dashboards/tools/apps: states, keyboard a11y, zero dead buttons |
| `temper-copywriting` | Headlines, CTAs, microcopy, rewriting generic copy |
| `temper-audit` | Always last, before delivery: 5-point gate, competitor-logo test |

Install: `npx skills add Lockedindev0/Temper`, or copy the folders manually — Claude Code: `cp -r skills/* ~/.claude/skills/`; Cursor: copy [`.cursor/rules/temper.mdc`](.cursor/rules/temper.mdc) into `.cursor/rules/` (it routes to the skills); Codex: reference `skills/` from `AGENTS.md` (block below). The root `SKILL.md` remains the single-file master for chat agents.

**Claude Code:** `cp -r skills/* ~/.claude/skills/` for auto-invoke of all seven skills, or paste this into `CLAUDE.md` for conditional loading:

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

**Cursor:** copy [`.cursor/rules/temper.mdc`](.cursor/rules/temper.mdc) from this repo into your project's `.cursor/rules/`. It carries the routing table and non-negotiables, scoped to frontend/UI/copy files, `alwaysApply: false`.

**Codex:** paste this into `AGENTS.md`:

```markdown
## Temper (design, motion, tools, copy)
Wake phrase: "Boot Temper." Load skills/temper for routing, then only the
temper-* skills the task needs (landing: interrogation/ui-taste/motion/
copywriting/audit; dashboard: interrogation/ui-taste/motion/app-states/audit;
copy-only: interrogation/ui-taste/copywriting/audit; motion-only: motion/audit;
audit/retheme: all; RTL: add ui-taste/copywriting). temper-audit always last.
Never deliver without the Self-Audit Gate.
```

See [`QUICKSTART.md`](QUICKSTART.md) for the shortest path and [`USAGE.md`](USAGE.md) for routing, re-anchoring, and failure modes.

## Token Budget

Approximate tokens, measured at chars ÷ 4 on the shipped files. Modular agents pay only for the modules they load; chat agents pay the single-file total once per session.

| File | ~Tokens |
|---|---|
| `SKILL.md` (single-file master, all layers) | 17,620 |
| `modules/01-interrogation-and-dials.md` | 2,650 |
| `modules/02-ui-taste-and-anti-slop.md` | 4,020 |
| `modules/03-motion-craft.md` | 2,520 |
| `modules/04-app-and-tool-engineering.md` | 2,840 |
| `modules/05-human-copywriting.md` | 2,480 |
| `modules/06-self-audit-gate.md` | 3,020 |
| `skills/temper/SKILL.md` (orchestrator) | 880 |
| `skills/temper-interrogation/SKILL.md` | 2,710 |
| `skills/temper-ui-taste/SKILL.md` | 4,080 |
| `skills/temper-motion/SKILL.md` | 2,560 |
| `skills/temper-app-states/SKILL.md` | 2,880 |
| `skills/temper-copywriting/SKILL.md` | 2,530 |
| `skills/temper-audit/SKILL.md` | 3,070 |

Routing is the progressive-disclosure payoff: with the orchestrator included, copy-only ≈ 13,270, landing ≈ 15,830, motion-only ≈ 6,510 — against 17,620 for the monolith. `SKILL.md` and `skills/*/SKILL.md` are generated from `modules/` by `scripts/build-skill.mjs`; edit modules, never the generated files.

> **Context warning:** the single-file master is ~17.6k tokens. In a long session, instructions in the middle can be dropped or ignored ("lost in the middle") — the Self-Audit Gate is the first casualty. Load only the routed modules for the task, keep module 06 last, and re-anchor long sessions with the wake phrase plus dials. Practical guidance: [`USAGE.md`](USAGE.md).

## What this is / what this is not

**This is:** a set of precise, imperative instructions that makes good output far more likely and generic output much harder for an agent to ship. Concrete values, named curves, hard bans, required craft moves, and a self-audit gate — including RTL/Persian typography rules most skills ignore.

**This is not:** a guarantee of quality, virality, or income. It cannot invent your real assets, data, or proof — where those are missing, it forces the agent to say so plainly instead of faking them. It is not a design system, a component library, or a substitute for your own judgment on the final call.

## Known Limitations

- **Evaluation is thin so far.** One agent, self-eval, unblinded, one run per prompt. Scores are directional, not proof — see [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md). Independent multi-agent results do not exist yet; [`evals/METHOD.md`](evals/METHOD.md) is how to produce them.
- **Context length.** The master file is ~17.6k tokens. In long contexts an agent can drop or ignore middle instructions, including the audit gate. Routed module loading and re-anchoring ([`USAGE.md`](USAGE.md)) mitigate this; they do not eliminate it.
- **Instruction-following dependence.** Temper is Markdown an agent reads. Nothing at runtime enforces it — an agent with weak instruction following will follow it weakly, and there is no mechanism to detect that from inside the skill.
- **Opinionated defaults.** The bans encode one strong point of view. They are defaults with a stated-deviation path (module 02, Exceptions & Context), not universal law; brands and contexts that legitimately need a banned pattern must say so explicitly.
- **No runtime enforcement or verification.** The self-audit is the agent checking itself. It catches slop the agent can see; it is not an external test suite, a design review, or a guarantee of quality, virality, or income.

## File structure

```
temper/
├── README.md          ← you are here (translations: README.fa.md · README.zh-CN.md · README.ar.md · README.es.md · README.tr.md · README.ru.md · README.ja.md)
├── QUICKSTART.md      ← zero to "Boot Temper." in under 30 seconds
├── USAGE.md           ← routing, re-anchoring, failure modes, when not to use
├── SKILL.md           ← single-file master skill (all 4 layers, paste-ready, for chat agents)
├── skills/            ← standard Agent Skills, generated from modules/
│   ├── temper/SKILL.md                 ← orchestrator: routing, dials, delivery note
│   ├── temper-interrogation/SKILL.md   ← brief, Taste Dials, Quick Modes
│   ├── temper-ui-taste/SKILL.md        ← hard bans, exceptions, RTL/Persian
│   ├── temper-motion/SKILL.md          ← easing, springs, reduced-motion
│   ├── temper-app-states/SKILL.md      ← states, a11y, zero dead buttons
│   ├── temper-copywriting/SKILL.md     ← human copy, banned list
│   └── temper-audit/SKILL.md           ← mandatory gate, always last
├── modules/
│   ├── 01-interrogation-and-dials.md
│   ├── 02-ui-taste-and-anti-slop.md
│   ├── 03-motion-craft.md
│   ├── 04-app-and-tool-engineering.md
│   ├── 05-human-copywriting.md
│   └── 06-self-audit-gate.md
├── examples/
│   ├── 01-landing-page-before-after.md
│   └── 02-dashboard-tool-before-after.md
├── evals/
│   ├── README.md      ← A/B benchmark protocol
│   ├── prompts.md     ← 5 benchmark prompts with pass/fail criteria
│   ├── rubric.md      ← 5-point scoring rubric + LLM-as-a-Judge prompt
│   ├── results.md     ← Raw vs Temper results table (real run data)
│   ├── METHOD.md      ← independent multi-agent blind-judged eval method
│   ├── LIMITATIONS.md ← what the current scores do and do not prove
│   └── runs/          ← archived eval run outputs
├── assets/
│   ├── README.md      ← visual-proof capture checklist
│   ├── before-landing.png · after-landing.png · before-dashboard.png · after-dashboard.png
│   ├── motion-demo.gif
│   └── demo/          ← raw vs Temper demo pages behind the screenshots
├── scripts/
│   └── build-skill.mjs ← compiles SKILL.md + skills/*/SKILL.md from modules/ (Node built-ins only; --check verifies)
├── package.json       ← repo tooling only: version source + build/check scripts, zero dependencies
├── .cursor/rules/
│   └── temper.mdc     ← ready Cursor rule with routing table
├── CHANGELOG.md
├── CONTRIBUTING.md
└── LICENSE            ← MIT
```

## Feedback

Found a failure mode, a slop pattern Temper missed, or a better rule? Open an [Issue](https://github.com/Lockedindev0/Temper/issues) or start a [Discussion](https://github.com/Lockedindev0/Temper/discussions). Independent eval runs are especially welcome — see [`evals/METHOD.md`](evals/METHOD.md) and send results by PR. Contribution rules: [`CONTRIBUTING.md`](CONTRIBUTING.md).

## License

[MIT](LICENSE). Use it, fork it, give it to every agent you own.
