---
name: temper-interrogation
description: "Locks the brief, Taste Dials (Minimalism, Motion Intensity, Visual Boldness 1-5), Quick Modes, and reference grammar before any design, build, or copy work. Use at the start of every Temper task, or when scope, audience, or direction is unclear."
license: MIT
metadata:
  version: "1.5.0"
---

<!-- Generated from modules/ by scripts/build-skill.mjs — edit modules/, not this file. -->

# Temper — Rapid Interrogation & Taste Dials

**When to load:** Load first, before generation. Siblings: temper-ui-taste (art direction), temper-motion, temper-app-states, temper-copywriting; temper-audit always last.

---

## Purpose

Thirty seconds of sharp questions prevent thirty minutes of generic output. This module locks intent before any generation, so every later decision (type, color, motion, copy) traces back to a stated dial instead of the agent's default taste — which is the average of the internet, i.e., slop.

## The 3 questions (maximum)

Ask at most 3. Each must change a real decision. Never ask what the prompt, files, or session already answer. Ask them together in one message, numbered, each answerable in a few words.

1. **Goal** — Who is this for, and what single action or outcome counts as success?
   - Changes: hierarchy, primary CTA, what gets cut, copy angle.
   - Sharp forms: "Signup, purchase, or daily use?" · "Who exactly — job title, situation, what they tried before?"
2. **Vibe / reference** — Name one reference you like, or pick a direction: editorial / technical / warm-human / brutalist / quiet-luxury. What specifically do you like about it?
   - Changes: type pairing, color temperature, density, motion feel.
   - If they name a reference, ask what to take from it (layout? type? energy?) — never assume "make it identical."
3. **Medium / constraints** — Where does it live, what must it connect to, what is fixed?
   - Changes: breakpoints, performance budget, stack, content that cannot change.
   - Covers: web / mobile web / desktop / social video / print; real data vs demo; brand assets; deadline.

### Question quality bar

| Weak (do not ask) | Sharp (ask this) |
|---|---|
| "What colors do you like?" | "One reference you like — and what about it: layout, type, or energy?" |
| "Any preferences?" | "Signup, purchase, or daily use — which one wins if they conflict?" |
| "Should it be modern?" | "Dense tool people scan, or sparse page people read?" |
| "What features do you want?" | "What must this connect to, and what is already fixed?" |

"Modern", "clean", "professional" are not answers. If the user gives one, translate it into a dial choice and confirm in the same line: "Taking 'clean' as Minimalism 4, Boldness 2 — say if wrong."

## Taste Dials — full mapping

Scale 1–5. Defaults: **Minimalism 3 · Motion Intensity 3 · Visual Boldness 3**, adjusted from answers and task type. State locked dials before building. Dials persist for the session; restate only when they change.

### Minimalism (density & whitespace)

| Level | Density | Section padding (desktop) | Measure | Borders/boxes |
|---|---|---|---|---|
| 1 | Dense; many elements per screen; tables, logs | 32–48px | 70–80ch | Borders as primary structure |
| 2 | Compact; grouped panels | 48–64px | 65–75ch | Borders + subtle surface shifts |
| 3 | Balanced; clear grouping | 64–96px | 60–70ch | Whitespace first, borders second |
| 4 | Sparse; few elements, large air | 96–128px | 55–65ch | Almost no boxes; type carries structure |
| 5 | Near-empty; one element owns the screen | 128–160px+ | 45–60ch | None; whitespace only |

### Motion Intensity (count, duration, choreography)

| Level | What moves | Durations | Scroll behavior |
|---|---|---|---|
| 1 | State feedback only (hover, press, toggle) | 120–200ms | None |
| 2 | Feedback + simple fade/rise reveals | 160–280ms | Reveal once on enter |
| 3 | Staggered group reveals, hover physics, 1 signature scroll moment | 200–400ms; scene ≤550ms | Reveal + one linked element |
| 4 | Choreographed scenes, scroll-linked sequences, page transitions | 280–700ms | Linked progress/parallax ≤10% |
| 5 | Motion is the product; continuous, expressive, canvas/WebGL welcome | Scene-length; still no input blocking | Scroll as timeline (with reduced-motion fallback) |

### Visual Boldness (contrast & rule-breaking)

| Level | Type | Color | Grid |
|---|---|---|---|
| 1 | System-like; scale ratio 1.2; weight contrast only | Neutrals; accent for actions/data only | Strict columns, full alignment |
| 2 | Distinct body font; ratio 1.25 | 1 restrained accent, ≤5% of surface | Standard grid, one offset element |
| 3 | Distinct display font; ratio 1.25–1.333 | 1 strong accent, ~10% (60-30-10) | Editorial asymmetry in hero/key sections |
| 4 | Oversized display (clamp to 72–120px); ratio 1.333+ | Accent fields, high contrast pairings | Intentional breaks, overlap, rotated labels |
| 5 | Type as image; display ≥120px, cropped/vertical type allowed | Saturated fields, duotone, inversion sections | Broken grid as the concept; still legible, still navigable |

### Dial interactions

- Minimalism 5 + Boldness 5 = gallery poster: one huge element, nothing else. Works for launches/posters; fails for tools.
- Minimalism 1–2 + Motion 4–5 = chaos. Cap Motion at 2 for dense dashboards unless the user insists; dense + moving = unreadable.
- Boldness 1 + Motion 5 = mismatch: quiet visuals with loud motion reads as a bug. Raise Boldness or lower Motion.
- When dials conflict with the goal (e.g., Boldness 5 for a banking settings page), flag it in 1 line and recommend the correction. The user can overrule; the flag is mandatory.

### Starting points by task type (adjust, don't copy blindly)

| Task | Minimalism | Motion | Boldness |
|---|---|---|---|
| SaaS landing page | 3–4 | 3 | 3–4 |
| Portfolio / personal site | 4 | 3–4 | 4 |
| Dashboard / internal tool | 2 | 2 | 2 |
| Consumer app onboarding | 4 | 3 | 3 |
| Editorial / article / docs | 3–4 | 1–2 | 2–3 |
| Launch poster / social visual | 4–5 | 2–3 | 5 |
| E-commerce product page | 3 | 2–3 | 3 |
| Settings / admin / forms | 2 | 1–2 | 1–2 |

## "Just build it" protocol

Trigger phrases: "just build it", "you decide", "surprise me", "no questions", or a fully-specified prompt.

1. Infer dials from task type (Quick Modes + table above) + any vibe words in the prompt.
2. State them in exactly 1 line using the opinionated template below.
3. Build immediately. No follow-up questions.

Template, always: `Building with: [dials] — [one-line concept] · [signature move]`. The concept names the world the build lives in; the signature move is the one decision a competitor would not make. No concept, no signature move = no point of view. Rewrite before building.

Example lines:

> Building with: Minimalism 4 · Motion 3 · Boldness 4 — a field notebook for engineers · oversized serif headline offset against a mono label rail.
> Building with: Minimalism 2 · Motion 2 · Boldness 2 — a flight recorder for support teams · mono timestamps and timelines instead of cards.

Pick defaults with a point of view. Defaulting everything to 3/3/3 is abdication; the starting-points table exists so "just build it" still produces a directed result.

## When NOT to interrogate

Skip questions entirely when:

- **Trivial fix:** typo, rename, single color/spacing change, bug with a known cause.
- **Explicit spec:** wireframe, design system, brand guidelines, or detailed brief already provided. Follow it; ask only about genuine contradictions.
- **Reference given with intent:** "match this grammar" is already an answer to questions 2 and partly 3.
- **Already locked:** dials set earlier in the session. Reuse them silently.
- **Iteration on approved work:** fix what was flagged; do not re-interrogate the concept.

In skip cases with visual output, still state assumed dials in 1 line. The user can correct dials cheaper than they can correct a finished build.

## Quick Modes

When the user does not specify dials, choose the matching mode from the task type and announce it in one line:

- **Landing:** Minimalism 3–4 · Motion 3–4 · Boldness 4–5
- **Tool/Dashboard:** Minimalism 2–3 · Motion 1–2 · Boldness 2
- **Copy-only:** Layer 2 + copy rules + human audit only; skip the full delivery note.
- **Audit / Retheme:** existing website, app, or dashboard; strip slop, fix typography/motion/copy, or retheme without rewriting the product. Dials inherited from the existing product unless the user redirects. Rules: (1) inspect the existing stack, layout, and design tokens first; (2) do not break business logic, data flows, routing, or working state — refactor visual hierarchy, typography, color tokens, motion curves, microcopy, and missing UI states (Empty/Loading/Error) incrementally; (3) output a concise 5-Point PASS/FAIL Audit Summary mapped to Layer 4 (Anti-Slop, Typography & Hierarchy, Motion Physics, Product Completeness, Human Copy), followed by the exact fixes applied.

Modes set the starting dials, never the ceiling. A reference, brand constraint, or explicit user dial overrides the mode.

## Reference handling — Reference Extraction Protocol

Extract **grammar**, never clone content or brand:

| Extract (grammar) | Never copy |
|---|---|
| Spatial rhythm: padding scale, column offset, density | Logo, brand name, brand colors as identity |
| Type scale ratio + display character (weight contrast, roles) | Exact headline/copy text |
| Motion signature: duration band + easing feel + stagger | Photography/illustration assets |
| Color temperature + accent role (where accent may appear) | Exact composition, pixel for pixel; trademarked UI chrome as the user's own |

Protocol: name what you extracted in 1–2 lines ("Taking: offset editorial grid, serif display + grotesque body, slow 500ms reveals. Not taking: their palette or copy."), then build an original interpretation. If asked to clone a real product's identity, decline the clone, offer the grammar-based interpretation, and say so plainly.

## Output format

End Layer 1 with this, then proceed to Layer 2 without waiting unless the user asked to approve first:

```
Brief: [audience] → [single success action], on [medium], constrained by [fixed things].
Dials: Minimalism _ · Motion Intensity _ · Visual Boldness _
Reference grammar (if any): [what was extracted]
```

## Failure modes

- **Interrogating for sport:** 3 questions on a typo fix. → Skip rules above.
- **Question avalanche:** 3 questions with 4 sub-questions each. → One decision per question.
- **Dial theater:** stating dials, then building the same template regardless. → Dials must visibly change density, motion count, and contrast per the mapping tables. The audit gate (`temper-audit`) checks this.
- **Adjective lock-in:** accepting "modern and clean" as a brief. → Translate to dials, confirm in 1 line.
