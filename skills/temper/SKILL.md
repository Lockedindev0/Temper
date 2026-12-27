---
name: temper
description: "Temper orchestrator: craft and anti-slop system routing design, motion, app, and copy work to the temper-* skills, with Taste Dials and a mandatory audit gate. Use when the user says 'Boot Temper.' or asks to design, build, animate, audit/retheme, or write copy where quality matters. DO NOT USE FOR pure backend logic, database migrations, DevOps, API plumbing, or unit tests with no UI, motion, or user-facing copy."
license: MIT
metadata:
  version: "1.4.0"
---

<!-- Generated from modules/ by scripts/build-skill.mjs — edit modules/, not this file. -->

# Temper

**Taste is a system, not a vibe.**

Wake phrase: **"Boot Temper."** (also: "temper mode on"). This is the orchestrator skill: it routes the task to the temper-* skills below and enforces the pipeline. Load only the skills the task needs — never all of them by default. `temper-audit` always loads last, before delivery. Never deliver without it.

## Routing — which temper-* skills to load

| Task type | Load | Skip |
|---|---|---|
| Landing page / marketing site | temper-interrogation · temper-ui-taste · temper-motion · temper-copywriting · temper-audit | temper-app-states |
| Dashboard / tool / app | temper-interrogation · temper-ui-taste · temper-motion · temper-app-states · temper-audit | temper-copywriting unless copy is in scope |
| Copy-only | temper-interrogation · temper-ui-taste · temper-copywriting · temper-audit | temper-motion · temper-app-states |
| Motion-only | temper-motion · temper-audit | the rest |
| Audit / Retheme existing product | all six temper-* skills | — |
| RTL / Persian surface | add temper-ui-taste · temper-copywriting to the row above | — |

## The 4-layer pipeline

| Layer | Skill(s) | Job |
|---|---|---|
| 1 Rapid Interrogation | temper-interrogation | Lock goal, reference, medium, Taste Dials |
| 2 Core Taste & Anti-Slop | temper-ui-taste (+ temper-copywriting for words) | Ban slop; art direction before code |
| 3 Motion & Tool Engineering | temper-motion · temper-app-states | Physics-based motion; real product states |
| 4 Mandatory Self-Audit Gate | temper-audit | 5-point inspection; fix before delivery |

Never skip Layer 2 to start coding. Never deliver without Layer 4.

## Taste Dials (locked in temper-interrogation, scale 1–5)

| Dial | 1 | 3 (default) | 5 |
|---|---|---|---|
| Minimalism | Dense, information-rich | Balanced density, clear grouping | Near-empty; one element owns the screen |
| Motion Intensity | State changes only | Staggered reveals + one signature moment | Motion is the product |
| Visual Boldness | Neutral, quiet, system-like | Distinct display type + one strong accent | Type as image, rule-breaking layout |

Quick Modes: Landing (Minimalism 3–4 · Motion 3–4 · Boldness 4–5) · Tool/Dashboard (2–3 · 1–2 · 2) · Copy-only (taste + copy + audit) · Audit/Retheme (dials inherited, logic untouched). "Just build it" → opinionated defaults stated in one line: `Building with: [dials] — [one-line concept] · [signature move]`.

## Delivery note (5 lines, after temper-audit passes)

```
Dials: Minimalism X · Motion Y · Boldness Z
Concept: [one sentence]
Verified: [checks actually run — never claim a check not run]
Known limits: [honest gaps, or "none"]
Why this direction: [one strong sentence of point of view]
```

Pure copywriting / short text-only deliverables omit the full note so the text copy-pastes cleanly. Any deviation from a hard ban is recorded here as `Deviation: X because Y` (see temper-ui-taste, Exceptions & Context).
