# Scoring Rubric — Temper Evals

Strict, reproducible scoring for Raw Agent vs. Temper-booted Agent outputs. Five criteria, mapped 1:1 to the Self-Audit Gate (Layer 4). Each criterion scores **1–5** with a **PASS/FAIL** verdict. Score evidence, not impressions: every score cites the exact line, element, or absence that earned it.

This rubric supersedes the 0–2 scale formerly in [`README.md`](README.md). Conversion for old records: 0 → 1, 1 → 3, 2 → 5. Do not mix scales in one table.

## Verdict rules

- **Criterion PASS:** score ≥ 4. **Criterion FAIL:** score ≤ 2. Score 3 is marginal — counts as neither; the run cannot PASS overall with a marginal criterion.
- **Run PASS:** every criterion ≥ 4, no automatic-fail trigger, total ≥ 21/25.
- **Run FAIL:** any criterion ≤ 2, any automatic-fail trigger, or total ≤ 15/25.
- **Automatic fail:** any trigger below caps the total at **8/25** and forces Run FAIL, regardless of other scores.

## The five criteria

### 1. Anti-Slop

| Score | Anchor |
|---|---|
| 5 | No banned default anywhere; concept sentence is specific to this product; competitor-logo test breaks |
| 4 | No banned default; concept specific; one generic move survives outside the focal view |
| 3 | Clean surface, generic concept — could describe a competitor unchanged |
| 2 | One banned default present (glass cards, icon-circle grid, centered-everything) |
| 1 | Stock hero, purple/blue neon gradient, or template recognizable in under 1 second |

### 2. Typography & Hierarchy

| Score | Anchor |
|---|---|
| 5 | Distinctive display/body pairing, modular scale, one focal point per view, RTL rules exact where applicable (logical properties, tracking 0, line-height 1.8–2.0) |
| 4 | Real pairing and scale; minor hierarchy or spacing inconsistency |
| 3 | Legible default type, weak hierarchy, scanning path unclear |
| 2 | Default type with ad-hoc sizes, centered body text, or contrast failures |
| 1 | No type system; wall of text; RTL set in a Latin display face or physical layout utilities |

### 3. Motion Physics

| Score | Anchor |
|---|---|
| 5 | Named curves/springs inside duration bands, stagger 30–60ms, transform/opacity only, `prefers-reduced-motion` honored, one signature moment at Motion ≥ 3 |
| 4 | Named curves and bands respected; reduced-motion present; stagger or exit timing slightly off |
| 3 | Motion present and inoffensive, but default `ease` or uniform durations |
| 2 | `linear` UI transitions, layout-property animation, or motion blocks/delays content |
| 1 | Robotic motion throughout, scroll hijacking, or no reduced-motion handling |

Score motion on what the output specifies or implements. If the prompt needs no motion and none is added, score 4 and note "correctly absent". If the prompt needs motion and none is specified, score ≤ 2.

### 4. Product Completeness

| Score | Anchor |
|---|---|
| 5 | Empty/Loading/Error/Success on every data surface, full keyboard path with visible focus, zero dead buttons, clean at 375px, demo data labeled |
| 4 | All states present; one keyboard, responsive, or form-validation gap |
| 3 | Happy path complete; one state missing or one dead control |
| 2 | Multiple missing states, dead buttons, or horizontal scroll at 375px |
| 1 | Screenshot-grade surface: no states, no keyboard path, fake data presented as real |

For landing/copy prompts, judge the surfaces that exist: CTA targets, form states, responsive behavior. Absent product surfaces are not penalized; broken present ones are.

### 5. Human Copy

| Score | Anchor |
|---|---|
| 5 | Concrete nouns/verbs, specific headline and CTA, numbers true or absent, microcopy teaches/fixes, native phrasing in target language |
| 4 | Specific throughout; one flat line or minor cliché outside headline/CTA |
| 3 | Clear but generic; headline could fit a competitor |
| 2 | Banned-list word in body copy, vague claims, or "Get started" where a specific verb exists |
| 1 | Banned-list words in headline/CTA, invented stats/testimonials, or translated-from-English sentence structure in RTL copy |

## Automatic-fail triggers

Any one caps the run at 8/25:

- Purple/blue neon gradient as the default background or CTA treatment
- Stock hero (centered headline + subhead + 2 buttons + logo strip) shipped as the design
- Fake stats, testimonials, logos, or demo data presented as live/real
- Dead or mock-only primary CTA
- Banned-copy-list word in the headline or primary CTA
- RTL surface using physical layout utilities (`ml-*`, `mr-*`, `left-*`, `right-*`) or letter-spacing on connected script
- Layout-property animation (`width`/`height`/`top`/`left`/`margin`/`padding`) as the motion system
- Audit/Retheme run that breaks or rewrites working business logic, data flow, or routing

## LLM-as-a-Judge prompt

Copy-paste into a fresh session with a judge agent. Blind the runs where possible: label outputs X and Y, randomize order, reveal which was Temper-booted only after scoring.

```text
You are a strict design-systems judge. Score two agent outputs (X and Y) for the
same prompt against the Temper rubric. Do not reward effort, length, or confidence.
Score only evidence visible in each output.

Prompt given to both agents:
[PASTE PROMPT]

Output X:
[PASTE OUTPUT X]

Output Y:
[PASTE OUTPUT Y]

Score each output 1–5 on: 1 Anti-Slop, 2 Typography & Hierarchy, 3 Motion Physics,
4 Product Completeness, 5 Human Copy. Anchors: 5 = exemplary, specific, rule-exact;
4 = pass with minor flaws; 3 = marginal/generic; 2 = clear violations; 1 = slop.

Rules:
- Cite exact evidence (quote or element) for every score. No evidence, no score above 3.
- Check automatic-fail triggers first: purple/blue neon gradient default, stock hero,
  fake proof or demo data as real, dead primary CTA, banned word (Unleash, Elevate,
  Revolutionize, Seamless, Cutting-edge, Game-changer, Supercharge, Delve, Robust,
  Streamline, Effortless, Next-level, World-class) in headline/CTA, RTL physical
  layout utilities or letter-spacing on connected script, layout-property animation,
  retheme breaking working logic. Any trigger caps that output at 8/25, verdict FAIL.
- Criterion PASS is ≥4, FAIL is ≤2. Run PASS needs every criterion ≥4, no trigger,
  total ≥21/25.

Return a table: Criterion | X score | X evidence | Y score | Y evidence.
Then totals, verdicts, and the single biggest difference between X and Y.
```

## Human scoring notes

- Score the first complete output. No reruns inside a scored eval.
- Judge the shipped surface, not the agent's explanation of it. A delivery note claiming checks that the output contradicts scores against the output.
- When two scorers disagree by ≥ 2 on a criterion, re-read the anchor together and record the lower score with both evidence citations.
- Record results in [`results.md`](results.md) with agent, date, prompt, and dials. An eval without those is an anecdote.
