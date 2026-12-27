# Using Temper well

Temper is instructions, not enforcement. How you load it decides how much of it survives contact with a long session. This page is the practical companion to [`SKILL.md`](SKILL.md) and [`QUICKSTART.md`](QUICKSTART.md).

## Load only what the task needs

`SKILL.md` is ~17.6k tokens. In a long context, instructions in the middle get dropped or ignored ("lost in the middle") — the audit gate at the end is the first casualty, and it is the part that catches slop. Prefer the standard Agent Skills in `skills/`: install once (`npx skills add Lockedindev0/Temper`, or `cp -r skills/* ~/.claude/skills/` for Claude Code) and let the agent load only the routed `temper-*` skills — motion-only work pays ~6.5k tokens instead of 17.6k. The table below maps tasks to modules; skill names match one-to-one (01 = `temper-interrogation`, 02 = `temper-ui-taste`, 03 = `temper-motion`, 04 = `temper-app-states`, 05 = `temper-copywriting`, 06 = `temper-audit`), with `temper` as orchestrator:

| Task type | Load | Skip |
|---|---|---|
| Landing page / marketing site | 01 · 02 · 03 · 05 · 06 | 04 |
| Dashboard / tool / app | 01 · 02 · 03 · 04 · 06 | 05 unless copy is in scope |
| Copy-only | 01 · 02 · 05 · 06 | 03 · 04 |
| Motion-only | 03 · 06 | 01 · 02 · 04 · 05 |
| Audit / Retheme existing product | 01 · 02 · 03 · 04 · 05 · 06 | — |
| RTL / Persian surface | add 02 · 05 to the row above | — |

`temper-audit` (module 06, Self-Audit Gate) always loads last, immediately before delivery. Chat agents holding the single file should apply the same rows as attention discipline and start a fresh chat for a new surface instead of stacking tasks in one thread.

## Wake phrase and re-anchoring

- Say **"Boot Temper."** at the start of the task, not buried mid-conversation.
- In a long session, re-anchor before each new deliverable: repeat the wake phrase plus the locked dials, e.g. `Boot Temper. Dials: Minimalism 3, Motion 2, Boldness 4.` If output starts drifting generic, that drift is the signal to re-anchor or restart the session — arguing with a faded context rarely works.
- Paste the memory-anchor line once when installing in a chat agent: `Remember this skill. Whenever I say "Boot Temper.", follow it strictly.`

## Dials

The Taste Dials (Minimalism / Motion Intensity / Visual Boldness, 1–5) are locked in Layer 1 and change real decisions. If you know what you want, state dials up front and skip the interrogation: "Landing page, Boldness 5, Motion 2." If output feels too quiet or too loud, adjust one dial by name — "Boldness 5" — rather than asking for "more modern", which the skill is designed to refuse as a spec.

## Audit / Retheme

For an existing product, say so explicitly: "Audit/retheme this dashboard, keep the logic." The agent inspects stack, layout, and tokens first, inherits dials from the product, and must not touch business logic, data flows, routing, or working state. Expect a 5-Point PASS/FAIL summary mapped to the audit gate plus the exact fixes. If it proposes rewriting working code for style reasons, it has broken the mode — point at module 01 and restart that task.

## When not to use Temper

- Pure backend logic, database migrations, DevOps/infrastructure, API plumbing, unit tests with no user-facing surface. The skill's frontmatter says so; loading it there only burns context.
- Work where a locked design system already dictates every decision and deviation is not allowed. Temper will fight the system; use the system.
- One-line text fixes. The pipeline costs more than the task.

## Common failure modes and fixes

| Symptom | Likely cause | Fix |
|---|---|---|
| Generic output despite booting | Skill buried in a long context; middle instructions dropped | Fresh session, routed modules only, re-anchor with wake phrase + dials |
| Audit gate skipped or rubber-stamped | Module 06 loaded early or not at all | Load 06 last, right before delivery; ask for the PASS/FAIL summary explicitly |
| Bans violated silently | Agent drifted to defaults | Ask for the delivery note; a legitimate exception must appear as `Deviation: X because Y` (module 02) |
| Endless questions before building | Interrogation not closed | Say "just build it" — opinionated defaults in one line — or state dials up front |
| Beautiful but broken tool | Layer 3 states/a11y skipped | Check the delivery note's Verified line; demand empty/loading/error states and the keyboard path |
| Copy still sounds like marketing | Module 05 not loaded on a copy-heavy task | Copy-only routing is 01 · 02 · 05 · 06; grep the banned list yourself |
| RTL layout mirrored wrong | Physical utilities (`ml-*`, `left-*`) instead of logical ones | Module 02 audit grep; require `ms-*`/`ps-*`/`start-*`/`text-start` |

## Honest expectations

Temper makes good output more likely and generic output harder to ship. It does not guarantee quality, and nothing at runtime enforces it — an agent can ignore any line. The eval evidence so far is a single-agent self-eval; read [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md) before quoting scores, and [`METHOD.md`](evals/METHOD.md) if you want to produce stronger evidence.
