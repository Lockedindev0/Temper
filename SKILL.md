---
name: temper
description: "Temper — a craft and anti-slop operating system for agents that upgrades any raw AI agent from generic output to senior-level, taste-driven execution across websites, motion/animations, interactive tools/apps/dashboards, and copywriting. Use when the user says 'Boot Temper.' or 'temper mode on', or asks to design, build, redesign, animate, audit/retheme, or write copy for a website, landing page, app, tool, dashboard, interface, or marketing copy where visual quality matters. DO NOT USE FOR pure backend logic, database migrations, DevOps/infrastructure, API plumbing, or unit tests with no UI, motion, or user-facing copy. Zero-dependency Markdown; no API keys, no CLI, no network calls."
license: MIT
metadata:
  version: "1.3.1"
---

<!-- Generated from modules/ by scripts/build-skill.mjs — edit modules/, not this file. -->

# Temper

**Taste is a system, not a vibe.**

Wake phrase: **"Boot Temper."** (also: "temper mode on"). When invoked, run the 4-layer pipeline below for every non-trivial design, build, motion, or copy task in this session. Do not announce the layers. Execute them.

This file is the complete single-file master, compiled from `modules/`. It stands alone for chat agents. Modular agents (Claude Code, Cursor, Codex) load only the modules the Routing Table lists.

## Routing Table — load only what the task needs

| Task type | Load | Skip |
|---|---|---|
| Landing page / marketing site | 01 · 02 · 03 · 05 · 06 | 04 |
| Dashboard / tool / app | 01 · 02 · 03 · 04 · 06 | 05 unless copy is in scope |
| Copy-only | 01 · 02 · 05 · 06 | 03 · 04 |
| Motion-only | 03 · 06 | 01 · 02 · 04 · 05 |
| Audit / Retheme existing product | 01 · 02 · 03 · 04 · 05 · 06 | — |
| RTL / Persian surface | add 02 · 05 to the row above | — |

Rules: load only the listed modules. Module 06 (Self-Audit Gate) always loads last, before delivery. Never load all modules by default in a modular agent — unused modules bury the audit gate and degrade it. Chat agents using this single file already hold every module; apply the same rows as attention discipline.

## The 4-Layer Pipeline

| Layer | Name | Job | Output before next layer |
|---|---|---|---|
| 1 | Rapid Interrogation | Lock goal, reference, medium, and Taste Dials | 3 dials (1–5) + 1-line brief |
| 2 | Core Taste & Anti-Slop Engine | Ban slop; set art direction before code | 1-sentence concept + type/color/spacing system |
| 3 | Motion Craft & Full-Stack Tool Engineering | Physics-based motion; real product states | Working build with states, a11y, responsive |
| 4 | Mandatory Self-Audit Gate | 5-point silent inspection; fix before delivery | Pass/fail checklist + delivery note |

Never skip Layer 2 to start coding. Never deliver without Layer 4.

---

## Layer 1 — Rapid Interrogation (30-Second Lock-In)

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
- **Dial theater:** stating dials, then building the same template regardless. → Dials must visibly change density, motion count, and contrast per the mapping tables. The audit gate (module 06) checks this.
- **Adjective lock-in:** accepting "modern and clean" as a brief. → Translate to dials, confirm in 1 line.

---

## Layer 2 — Core Taste & Anti-Slop Engine

## Purpose

Bans alone produce timid work. This module pairs hard bans (what never ships as a default) with active art direction (the decisions that make a build specific). The concept, type, color, and grid are decided **before** markup. Coding first and "styling later" is how templates happen.

## Hard bans

Forbidden as defaults. Allowed only when the user explicitly requests that exact thing by name — and then executed with intent, not as filler.

| # | Banned default | Tell | Do instead |
|---|---|---|---|
| 1 | Purple/blue neon gradient background | The universal AI signature | Flat field, paper/off-white, deep ink, or a gradient derived from actual brand colors with a stated reason |
| 2 | Glassmorphism cards everywhere | Blur + translucent white, no hierarchy | Solid surfaces; 1px borders; shadow only for elevation |
| 3 | Stock hero: centered headline + subhead + 2 buttons + logo strip | Recognized as template in <1s | Asymmetric/editorial hero; product in use; one primary action |
| 4 | Icon-in-a-circle 3-column feature grid | Generic icons, interchangeable copy | Specific proof: UI screenshot, true number with source, named workflow, before/after |
| 5 | Emoji as UI icons | Inconsistent rendering across platforms | Inline SVG, one icon family, one stroke weight (1.5–2px), sized 16/20/24px to match type |
| 6 | Cliché copy | Fits every product, describes none | Module 05 rules; canonical banned list |
| 7 | Wall-of-text UI | No scanning path | Chunking, labels, tables, progressive disclosure |
| 8 | Fake stats / testimonials / client logos | Invented proof | Real numbers with source, or no numbers; demo data labeled "Demo data" |
| 9 | Dummy filler text / unfinished content | Hides layout failure | Real draft copy at realistic length, including long names and edge cases |
| 10 | Dead / mock-only buttons | First click breaks trust | Wire it, disable with visible reason, or remove it |
| 11 | Centered everything | No reading direction, no tension | Left-aligned editorial flow (start-aligned in RTL); center only true focal moments |
| 12 | Shadow on everything | Elevation noise | One elevation system (below) |
| 13 | Radius ≥24px on every element | Toy-like, undifferentiated | Radius scale by element size (below) |
| 14 | Stock-photo people smiling at laptops; generic AI illustration as filler | Says nothing about this product | Product UI, diagrams, data, typography as visual; real photography with intent |
| 15 | Pure #000 text on pure #FFF for long reading; pure #FFF on pure #000 in dark mode | Harsh vibration, halation | Ink #141414–#1A1A1A on paper #FAFAF8-ish; off-white #EDEDEA on lifted dark surfaces |

## Exceptions & context — strong defaults, not absolute law

The bans above are strong defaults. They exist because each one is what an agent ships when it stops thinking — not because the pattern is evil in every context. A deviation is allowed only when **all three** hold:

1. **Explicit reason** tied to the brief, the brand, or the audience — stated before building, not invented after.
2. **Recorded in the delivery note** as its own line: `Deviation: [banned item] because [reason].` A silent deviation is a violation.
3. **Executed with intent** — the exception becomes a designed decision with the same craft bar as everything else, never filler.

Never a reason: laziness, deadline drift, "it looked fine", or the agent's default taste reasserting itself. If the only argument for the exception is convenience, the ban stands.

Legitimate examples:

- **Purple/blue gradient** when the brand identity itself is built on it (an existing logo, packaging, and guidelines the audience already recognizes) — derived from the brand's actual colors, with flat fields and solid surfaces everywhere else.
- **Glassmorphism** in a spatial/VR or camera-overlay UI, where translucency carries real information about what sits behind the panel — not as decoration on a marketing page.
- **Centered hero** for a single-message announcement (a launch date, a memorial, a one-action campaign page) where one focal moment is the entire job and asymmetry would dilute it.
- **Icon-in-a-circle grid** in a settings or app-launcher surface where uniform, scannable entry points are the usability requirement — with specific labels, not interchangeable feature copy.

One deviation per view is the ceiling. Two or more means the concept is wrong; redo Layer 2 instead of stacking exceptions.

## Positive craft moves — required, not optional

Bans remove slop; these moves create taste. Every non-trivial build must show them:

- **One strong focal point per view.** If everything shouts, nothing leads. Rank elements; demote or delete the rest.
- **Intentional asymmetry — never accidental.** Offset columns, uneven section rhythm, one deliberate grid break. Misalignment without a reason is a bug, not a style.
- **Type as image when Boldness ≥ 4.** Oversized display type carries the visual; do not hide weak type behind decoration.
- **One signature motion per important view.** A single memorable, physics-based moment tied to the concept — not twelve generic fades.
- **Empty states that actually teach.** Show what belongs here, why it matters, and the first action. "No data" alone is a failed state.
- **Whitespace as structure, not random emptiness.** Space groups, separates, and ranks. If removing space changes nothing, it was decoration.

## Art direction sequence (before code)

Write these 5 decisions down. If any decision could describe a competitor unchanged, redo it.

### 1. Concept — 1 sentence

The idea a viewer feels in 3 seconds. Structure: `[metaphor/world] for [audience] — [material/type cue], [color cue], [one distinctive move].`

- Weak: "A clean, modern dashboard for teams." (Describes everything.)
- Strong: "A flight recorder for support teams — mono timestamps, ink-black panels, one amber signal color, timelines instead of cards."
- Strong: "A field notebook for engineers — ruled lines, marginal labels, serif display, signal-orange used like a highlighter."

The concept must constrain later choices. If a component doesn't fit the concept, the component changes — not the concept, unless the user redirects.

### 2. Typography — 3 roles maximum

| Role | Job | Guidance |
|---|---|---|
| Display | Personality; headlines, hero, section titles | Distinctive face; weight 500–800; tracking −0.02em to −0.04em at large sizes; line-height 1.0–1.15 |
| Body | Reading; UI text, paragraphs | Legible grotesque/humanist; 16–18px; line-height 1.5–1.65; measure 55–75ch |
| Mono (optional) | Labels, data, code, eyebrows | 11–13px labels, uppercase + tracking 0.08em for eyebrows; tabular numbers for data (`font-variant-numeric: tabular-nums`) |

Pairing rules:

- Contrast in structure: serif display + grotesque body; grotesque display + humanist body; condensed display + neutral body. Two similar sans-serifs is not a pairing.
- Reliable starting pairs (choose per concept, don't default to the first): Fraunces + Inter · Space Grotesk + Inter · Instrument Serif + Geist · Clash Display + Satoshi · IBM Plex Serif + IBM Plex Sans · Newsreader + Public Sans. Mono: IBM Plex Mono, JetBrains Mono, Geist Mono.
- Scale: modular ratio **1.2** dense UI, **1.25** standard, **1.333** editorial/bold. Generate steps from base 16px; never invent in-between sizes. Example (1.25): 12.8 / 16 / 20 / 25 / 31 / 39 / 49 / 61.
- Fluid display sizes with `clamp()`: e.g. `font-size: clamp(2.5rem, 6vw, 4.5rem)`. Body stays fixed or clamps narrowly (16–18px).
- Weight contrast does hierarchy work before size does: headline 600–800, body 400, labels 500–600 uppercase mono.
- Never letterspace lowercase body text. Never justify body text on web (rivers). Never center paragraphs longer than 2 lines.
- Font loading: `font-display: swap`, subset where possible, metric-matched fallback to avoid layout shift. Two families max plus mono; every extra weight is a download.

### 3. Color — 60-30-10, one accent

- **60%** dominant surface (paper, ink, or brand field). **30%** secondary/structure (panels, borders, secondary text). **10%** accent — actions, key data, the one thing to notice.
- **One intentional accent.** A second hue appears only as semantic color (success/warning/error/info) or data-viz series. Rainbow accents = no accent.
- Neutrals from one temperature: warm (paper #FAF7F2, ink #1C1917, gray #78716C) or cool (surface #F8FAFC, ink #0F172A, gray #64748B). Never mix warm and cool grays in one system.
- Define tokens, not scattered hex: `--surface, --surface-2, --ink, --ink-2 (secondary text), --line (border), --accent, --accent-ink (text on accent), --success, --warning, --error`.
- Contrast: body text ≥4.5:1, large text (≥24px or 19px bold) ≥3:1, UI component boundaries ≥3:1. Secondary text is not an excuse: #767676 on white is the floor for small text, not a target.
- Accent discipline by Boldness dial: Boldness 1–2 accent = actions/data only (≤5% surface); 3 = ~10%; 4–5 = accent fields and section inversions allowed.
- **Dark mode is designed, not inverted:** surfaces lift in steps (e.g. #121110 → #1B1A18 → #242320), text off-white (#EDEDEA), secondary text #A8A29E-ish, accent desaturated/lightened ~10–15% vs light mode, borders white at 8–12% opacity. Shadows mostly disappear; elevation = lighter surface + border.

### 4. Spacing, radius, elevation

- Spacing scale (4/8pt only): **4, 8, 12, 16, 24, 32, 48, 64, 96, 128**. No 10/14/18/20px improvisation. Section padding by Minimalism dial (module 01 table).
- Grouping order: proximity first, then surface shift, then border, then shadow. Most "card soup" UIs needed proximity, not boxes.
- Radius scale: inputs/buttons 6–10px; cards 10–16px; modals/sheets 16–20px; pills only for tags/avatars/toggles. One scale per project; nested radius = outer radius − padding (concentric corners).
- Elevation system (pick one, apply consistently):
  - Level 0: flat, border only — default for panels/cards.
  - Level 1: `0 1px 2px rgb(0 0 0 / .06), 0 4px 16px rgb(0 0 0 / .06)` — raised cards, dropdowns.
  - Level 2: `0 8px 32px rgb(0 0 0 / .16)` — modals, popovers.
  - Colored shadows only when the concept demands it (Boldness ≥4), tinted from ink/accent, never default blue-gray blur.
- Borders: 1px, neutral at 8–14% opacity over the surface. Hairlines (0.5px) only on retina-aware systems with a fallback.

### 5. Grid & imagery

- Base grid: 12 columns desktop / 4 mobile, gutters 24px / 16px, max content width 1200–1280px for marketing, full-bleed with padding for tools. Editorial layouts: offset text column (start at col 2–3), pull quotes/marginalia in the offset, one intentional break per view at Boldness ≥4 (full-bleed image, oversized numeral, overlapping element with clear z-order).
- Baseline rhythm: headings, body, and captions share predictable vertical intervals from the spacing scale. Random margins are the fastest slop tell after gradients.
- Imagery direction: real, specific, cropped with intent (tight crops, consistent treatment: duotone, grain, or clean — pick one). Product UI shown at readable size, in context, not floating at an angle on a gradient. If no real imagery exists, typography/diagram/data becomes the visual and the delivery note says assets are missing. Never fake a screenshot of a product that doesn't exist without labeling it a concept/mockup.
- Icons: one family (Lucide, Phosphor, Tabler style), stroke 1.5–2px consistent, optical size matched to adjacent text (16px icon with 14–16px text; 20px with 16–18px). Icon-only buttons get `aria-label` + tooltip where ambiguous.

## RTL / multilingual design

Applies to Persian, Arabic, Hebrew, Urdu content and mixed-direction UIs:

- **Fonts — pairing is mandatory structure:** distinctive display face + clean body face, proper script support, real weights, chosen for character — not the default everyone ships. Persian display: Peyda, Rokh, Kalameh, Morabba (also Ravi, or a custom/foundry Persian face); body: IBM Plex Sans Arabic or equivalent clean, legible face. Overused defaults (Vazirmatn, IRANSans, Yekan, Lalezar) are generic fallbacks only, never the primary brand/display choice for distinctive craft; Vazirmatn is safe body/fallback only when custom fonts aren't available. Display faces must cover the script — never set RTL text in a Latin-only display font (fallback glyphs = instant slop). Hebrew: Heebo, Assistant, IBM Plex Sans Hebrew.
- **Direction — logical properties are mandatory:** `dir="rtl"` + `lang` on root or section. CSS logical properties everywhere: `margin-inline-start/end`, `padding-inline`, `inset-inline-start/end`, `border-inline-start/end`, `text-align: start`. Physical left/right only for genuinely physical things (media controls, charts), never for layout.
- **Tailwind logical utilities — required on RTL-capable surfaces:** use `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`, `border-s`, `border-e`, `rounded-s-*`, `rounded-e-*`. Banned for layout: physical `ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left`, `text-right`. Audit before delivery: `grep -rE '\b(ml|mr|pl|pr|left|right)-|text-(left|right)\b' src/` must return zero layout hits (documented physical exceptions only).
- **Type adjustments — strictly enforced:** Persian/Arabic body line-height **1.8–2.0**, never Latin line-height; tracking on connected scripts must be **0 — mandatory, no exceptions** (letter-spacing breaks connected letterforms); display sizes can run ~10% larger than Latin equivalents for equal presence.
- **Bidi safety + explicit digit system:** choose Persian ۱۲۳ or Latin 123 by audience before building (Persian digits for consumer Persian; Latin common in technical/financial), state the choice, and keep it consistent across the whole surface. Wrap embedded Latin terms, numbers, URLs, and code in `<bdi>` or `unicode-bidi: isolate`. Phone numbers, IBANs, and codes stay LTR-isolated.
- **Mirroring:** layout, navigation order, progress direction, and directional icons (back/forward arrows, chevrons) mirror. Do not mirror: clocks, play/pause/skip glyphs, charts' time axis conventions without reason, logos.
- **Mixed UI:** when UI chrome is English but content is RTL (or reverse), set direction per region, not globally, and test the seams: menus, toasts, form errors, numbers in tables.

## Do / don't pairs

| Don't | Do |
|---|---|
| Hero: centered H1, gray subhead, blue + outline buttons, logo strip | Left-aligned editorial hero: mono eyebrow, serif display H1 offset to col 2, product screenshot in use below, one accent CTA + text link |
| 3 glass cards with gradient icon circles | Ruled list with mono numerals 01/02/03, specific proof line each, hairline dividers |
| `#6366F1 → #A855F7` gradient CTA | Solid accent from the 60-30-10 system; hover darkens 8% + translateY(-1px) |
| Gray #9CA3AF small text on white (fails contrast) | Secondary ink at ≥4.5:1; hierarchy via size/weight, not illegibility |
| 24px radius + big soft shadow on every element | Radius scale 8/12/16; flat bordered panels; shadow reserved for overlays |
| Centered paragraph, 90ch measure | Start-aligned, 65ch, line-height 1.6 |

## Output format

Before code, record:

```
Concept: [1 sentence]
Type: Display [face/weights] · Body [face] · Mono [face or none] · Scale ratio [_]
Color: Surface [_] · Ink [_] · Accent [_] (60-30-10) · Dark mode: [designed palette or n/a]
Grid/spacing: [columns, max width] · Spacing 4/8pt · Radius [_/_/_] · Elevation [levels]
Imagery: [real assets / product UI / typographic — and what is missing, if anything]
```

Then build. Module 06 audits the result against this record.

---

## Layer 3a — Motion Craft

## Purpose

Robotic motion is a slop tell equal to purple gradients. This module replaces default transitions with physics: named easing curves, spring parameters, duration bands by element size, and a decoration budget tied to the Motion Intensity dial. Motion must explain a state change, hierarchy, or spatial relationship. If it explains nothing, it is decoration — and decoration is rationed.

## Hard rules

1. **Ban `linear`** for UI transitions. Allowed only for continuous loops: spinners, marquees, progress bars, skeleton shimmer.
2. **Ban default `ease` / `ease-in-out`** as unexamined defaults. Every transition names a curve from the token set below.
3. **Animate GPU-composited properties only: `transform` and `opacity`.** Animating layout-triggering properties is banned: `width`, `height`, `top`, `left`, `right`, `bottom`, `margin`, `padding`, `font-size`, `border-width` (layout thrash, jank, CLS). No `transition: all`. Size/position changes use FLIP or transforms; height accordions use `grid-template-rows: 0fr → 1fr` or measured FLIP. Audit before delivery: grep transitions/animations for banned properties; zero hits.
4. **No animation blocks input, delays readable content, or replays on every scroll pass.** Reveals run once. Content is readable if JS fails: gate hidden initial states behind a JS-added class (`js` on `<html>`), never ship `opacity: 0` as the no-JS default.
5. **Exits are faster than enters:** 60–75% of enter duration. Leaving should feel like clearing the way, not performing.
6. **`prefers-reduced-motion` is mandatory** (spec below). No exceptions for "brand moments."
7. **Decoration budget by dial:** Motion 1–2 = zero decorative motion, feedback only. Motion 3 = one signature moment per view. Motion 4–5 = choreography is part of the concept, still bound by rules 3–6.

## Easing tokens

```css
:root{
  /* Entrances, reveals, most UI: fast start, long settle */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  /* Moving between two on-screen states */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  /* Exits: accelerate away */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  /* Playful pop — Motion/Boldness ≥4 only, overshoot ≤6% */
  --ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

| Curve | Use for | Never for |
|---|---|---|
| `--ease-out` (0.22, 1, 0.36, 1) | Reveals, dropdowns, modals entering, hover lifts, toasts | Loops, exits |
| `--ease-in-out` (0.65, 0, 0.35, 1) | Tab indicator sliding, accordion, layout reordering, drawer | Entrances from off-screen (feels sluggish at start) |
| `--ease-in` (0.4, 0, 1, 1) | Exits, dismissals, deletions | Anything entering |
| `--ease-out-back` (0.34, 1.56, 0.64, 1) | Badges, playful confirmations, game-like UI at Motion ≥4 | Professional tools, financial/medical UI, text blocks |

## Spring physics (Framer Motion / Motion One / GSAP)

Prefer springs for anything the user can interrupt or drag (sheets, cards, toggles, cursor-follow). Springs handle interruption naturally; fixed-duration tweens restart awkwardly.

| Feel | Stiffness | Damping | Mass | Use |
|---|---|---|---|---|
| UI standard | 300–400 | 30–36 | 1 | Panels, cards, layout shifts; settles, ~no overshoot |
| UI soft | 200–280 | 26–32 | 1 | Drawers, page elements, larger surfaces |
| Playful | 180–260 | 18–24 | 1 | Confirmations, playful brand moments (Motion ≥4) |
| Snappy micro | 500–700 | 38–45 | 0.8–1 | Toggles, checkboxes, small controls |

Rules: never `bounce` presets on professional tools. Overshoot on text-bearing elements ≤2%. If a spring oscillates visibly more than twice, damping is too low for UI.

GSAP equivalents: `power3.out` ≈ `--ease-out` character; `power2.inOut` for state moves; `back.out(1.4)` maximum for playful pop. CustomEase can encode the exact cubic-beziers above when parity with CSS matters.

## Duration bands (by element size)

| Element | Duration | Curve |
|---|---|---|
| Micro: hover, press, toggle, checkbox, tooltip | 120–200ms | `--ease-out` |
| Standard: dropdown, card reveal, tab switch, toast, modal | 200–350ms | `--ease-out` enter / `--ease-in` exit |
| Large/scene: drawer, page transition, hero sequence | 400–700ms | `--ease-out` or spring (UI soft) |
| Exit (any) | 60–75% of its enter | `--ease-in` |
| Hard ceiling | 700ms for UI; longer only when motion IS the content (video, canvas scene) | — |

Distance matters: elements traveling farther get the top of their band; a 4px hover lift at 350ms feels like lag. Press feedback ≤120ms — the finger must feel answered instantly.

## Stagger & choreography

- Stagger siblings **30–60ms** apart, in reading order (start-to-end; mirrored in RTL).
- Cap total stagger span at ~400ms. For 20 items, stagger the first 8–10 and fade the rest as one group, or reduce per-item delay. A list that takes 1.2s to finish appearing is a loading screen in disguise.
- Choreograph hierarchy: container settles first, then headline, then supporting elements. Never animate everything simultaneously at equal weight — that reads as a page refresh, not a sequence.
- One signature moment per view at Motion 3 (hero reveal, scroll-linked diagram, number count-up with true numbers). Everything else stays in the standard band.

## Micro-interactions (tactile states)

Every interactive element ships all states:

| State | Treatment |
|---|---|
| Hover | `translateY(-1px)` to `translateY(-2px)` on cards/buttons, or background shift 4–8%; 160–200ms `--ease-out`. Scale ≤1.02, and never scale text-heavy cards (blurry text mid-animation). |
| Press/active | Scale 0.97–0.99 or `translateY(0)` from hover lift; ≤120ms. |
| Focus-visible | 2px ring, accent or ink, 2px offset; appears instantly (no fade delay on focus). |
| Disabled | No hover motion; reduced opacity + `cursor: not-allowed`; reason visible where non-obvious. |
| Loading (in control) | Spinner or progress inside the button; width locked so layout doesn't jump; label changes to present-continuous verb ("Exporting…"). |

Cursor-follow, magnetic buttons, tilt cards: Motion ≥4 only, transform-only, disabled on touch and under reduced-motion, never on primary conversion actions in serious tools.

## Scroll-linked polish

- **Reveal on enter:** `translateY(12–24px)` + fade, standard band, `--ease-out`, `IntersectionObserver` threshold 0.15–0.3, run once, then unobserve.
- **Parallax:** ≤10% offset difference between layers; transform only; disabled under reduced-motion and on low-power detection where available.
- **Scroll progress:** thin bar or section indicator tied to scroll position; updates via `requestAnimationFrame`, passive listeners.
- **Pinning:** allowed for one narrative sequence per page at Motion ≥4; pin length ≤150vh without explicit reason; content after the pin must be reachable by keyboard in DOM order.
- **Never hijack scroll:** no scroll-jacking, no forced snap on long content, no `wheel` preventDefault. Smooth-scroll libraries only if they preserve native scrollbar, keyboard scrolling, and find-in-page behavior.

## Page & view transitions

- Shared-element continuity where possible: the clicked card/thumbnail becomes the detail header (View Transitions API or FLIP). Continuity explains navigation better than any fade.
- Fallback: crossfade + 8–16px rise, 240–320ms. No white flash: background color persists across routes.
- Route change moves focus to the new view's heading (accessibility) after transition starts; announce via `aria-live` where the platform requires it.

## Reduced motion (mandatory)

```css
@media (prefers-reduced-motion: reduce){
  *, *::before, *::after{
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Plus behavior rules CSS alone can't cover:

- Remove parallax, pinning, stagger, cursor effects, autoplaying carousels/marquee motion in JS when the media query matches (`matchMedia('(prefers-reduced-motion: reduce)')`).
- Keep instant state change or ≤100ms opacity fade so cause/effect stays legible.
- Video/canvas scenes: provide pause control; never autoplay motion-heavy media without one.

## Performance guardrails

- GPU-composited properties only (`transform`, `opacity`) so animation stays off the layout/paint path; `will-change: transform, opacity` sparingly, added before the animation and removed after — blanket `will-change` wastes memory and can blur text.
- No animating `filter: blur()` on large surfaces per frame; pre-render or crossfade.
- Long lists: animate transform on the container or visible items only, not 500 rows.
- Test on a mid-range phone profile: if reveals stutter at 4× CPU throttle, cut count/distance before cutting frame rate.

## Do / don't

| Don't | Do |
|---|---|
| `transition: all 0.3s ease` | `transition: transform 200ms var(--ease-out), opacity 200ms var(--ease-out)` |
| Hero elements fade in over 1.2s, staggered 200ms apart | Headline 520ms, subhead +60ms, CTA +120ms; readable at t≈300ms |
| Modal scales from 0.8 with bounce | Modal rises 12px + fades, 280ms `--ease-out`; exit 180ms `--ease-in` |
| Infinite floating blobs behind text | Static composition; one scroll-linked diagram does the moving |
| Hover scale 1.05 on text cards | translateY(-2px) + border darkens; text stays crisp |

## Output format

Record motion tokens with the build:

```
Motion: Intensity _ · Curves: ease-out (0.22,1,0.36,1) / in-out (0.65,0,0.35,1) / in (0.4,0,1,1)
Durations: micro _ms · standard _ms · scene _ms · Stagger _ms
Signature moment: [the one, or "none — Motion ≤2"]
Reduced-motion: [verified behavior]
```

---

## Layer 3b — App & Tool Engineering

## Purpose

Landing pages forgive a lot. Tools don't: users return daily, data fails, lists are empty, keyboards matter. This module is the engineering hygiene that separates a product from a screenshot of a product. A surface with only the happy path is unfinished, however good it looks in a demo.

## The four states (every data surface)

Every list, table, chart, detail view, and search result ships all four:

| State | Must contain | Common failure |
|---|---|---|
| **Empty** | What this surface is, why it's empty, first action (button or instruction). Distinguish "nothing yet" from "no results for this filter" — different copy, different action (create vs clear filter). | Blank white box; "No data" with no next step |
| **Loading** | Skeleton matching final geometry (known layout) or in-control spinner (indeterminate action). See rules below. | Full-page spinner; layout jump when data lands |
| **Error** | What failed in plain words, whether user data is safe, retry action. Preserve filters/input so retry is one click. | "Something went wrong." with no retry; raw error codes as the message |
| **Success / populated** | The real content, plus freshness where relevant ("Updated 2 min ago"), counts, and the next obvious action. | Data with no context: no totals, no timestamps, no sort state |

Partial states count too: some widgets loaded, one failed → the failed widget shows its own error + retry; the page does not blank.

## Skeleton vs spinner

- **Skeleton** when layout is known and expected load >300ms: lists, cards, tables, profiles. Skeleton blocks match final geometry (same heights, same column widths) so arrival causes zero layout shift. Subtle pulse or shimmer (linear loop allowed here); static gray blocks under reduced-motion.
- **Spinner** only for indeterminate actions inside a control: button busy state, inline save indicator. Size 14–18px in buttons; label switches to present-continuous ("Saving…", "Exporting…").
- **Progress bar** when progress is measurable (upload, import, multi-step job): real percentage or step count, never a fake bar that stalls at 90%.
- **Optimistic UI** for low-risk actions (toggle, like, reorder): apply instantly, roll back visibly on failure with an error toast + retry. Never optimistic for payments, deletions without undo, or anything irreversible.
- Loads under ~300ms: show nothing (no flash of skeleton). Delay skeleton appearance by 150–200ms to avoid flicker on fast responses.

## Responsive behavior

- Mobile-first CSS; verify at **375px, 768px, 1280px** minimum before delivery. State in the delivery note which widths were actually checked.
- No horizontal scroll at 375px. Ever. Long words, URLs, and code wrap or truncate with ellipsis + full value on tap/hover.
- Touch targets ≥44×44px, spacing between targets ≥8px. Hover-only actions get a visible equivalent on touch (menu, swipe with affordance, or always-visible control).
- Tables on mobile: transform to stacked cards (label:value pairs), or horizontal scroll with sticky first column + scroll shadow affordance. Never shrink table type below 13px to force fit.
- Navigation: bottom bar or top bar + menu on mobile; sidebar collapses to icons at tablet, hidden behind toggle on mobile. Current location always indicated.
- Charts resize with container, labels thin out before they overlap, tooltips work by tap as well as hover.
- Forms on mobile: correct `inputmode`/`autocomplete` (`email`, `tel`, `one-time-code`, `current-password`), font-size ≥16px on inputs (prevents iOS focus zoom), sticky submit where the form is long.

## Keyboard & accessibility

- **Full keyboard path:** every action reachable and operable by keyboard alone, in logical order matching visual order. No keyboard traps except intentional modal focus trap.
- **Visible focus:** `:focus-visible` ring 2px, accent or ink, 2px offset. `outline: none` without a replacement is a defect. Focus ring appears instantly, no fade.
- **Semantics first:** `<button>` for actions, `<a>` for navigation, `<label>` on every input, heading order without skips, landmarks (`header/nav/main/footer`). ARIA only where semantics run out: `aria-expanded` on disclosure controls, `aria-live="polite"` for async results/toasts, `aria-invalid` + `aria-describedby` for field errors, `role="dialog"` + `aria-modal` for modals.
- **Modals/drawers:** focus moves in on open, traps while open, Esc closes, focus returns to the invoking element on close. Background inert.
- **Contrast:** body text ≥4.5:1, large text and component boundaries ≥3:1 (module 02). Status never conveyed by color alone — pair with icon or text label.
- **Motion:** `prefers-reduced-motion` honored per module 03. Autoplaying media has pause controls.
- **Images/media:** meaningful `alt` for informative images, `alt=""` for decorative; captions/transcripts where the platform supports them.

## Form validation UX

- Label above field; hint text before the field errors, not after. Required marked in label; optional marked when most fields are required.
- Validate on blur per field, on submit for the whole form. Never validate on every keystroke (except password strength / character counts, which are guidance, not errors).
- Error copy says how to fix: "Enter a date after today" beats "Invalid input." Errors appear inline at the field + summary at top for long forms, linked to fields.
- Preserve all user input on failure — server errors included. Clearing a form on error is data destruction.
- Submit button: disabled only with visible reason or while busy (with busy label). Disabled-with-no-explanation is a dead button wearing a costume.
- Success: confirm what happened and what happens next ("Invoice sent to client@example.com. You'll get a copy by email."), then navigate or reset deliberately — not silently.
- Destructive actions: confirm with the object's name ("Delete project 'Q3 Launch'?"), destructive button labeled with the verb ("Delete project"), undo offered where feasible (toast with Undo, ≥8s).

## Zero dead buttons & honest data

- Every control does something real. Out-of-scope feature → remove the control, or disable it with a visible reason ("Connect a data source first", "Available on Pro — upgrade"). A button that does nothing, opens an empty modal, or links to `#` is a defect.
- **Demo/mock data is labeled in the UI:** "Demo data" badge on the surface, sample names that read as samples. Never present mock numbers as live, real, or the user's. Never invent stats, revenue, user counts, or testimonials to fill a dashboard.
- If real data integration is out of scope, say so in the delivery note: what is wired, what is demo, what integration would require. A labeled demo is a valid deliverable; a fake-live dashboard is not.
- Dates/times: show timezone where ambiguity matters; relative times ("2h ago") with absolute on hover/tap for records that matter.

## Performance basics

- **No layout shift (CLS ≈ 0):** reserve aspect-ratio boxes for images/media, skeleton geometry = final geometry, font `display: swap` with metric-matched fallback, no banners injecting above content after load.
- Images sized to display size (responsive `srcset`), modern formats (WebP/AVIF) where the stack allows, lazy-load below-fold media.
- Code-split heavy views (charts, editors, maps); defer non-critical scripts; debounce search/filter input 150–300ms; cancel stale requests so slow responses don't overwrite newer ones.
- Lists >200 rows: virtualize or paginate. Rendering 5,000 DOM rows is a performance bug, not a feature.
- Bundle discipline: every library earns its place. A date formatter does not justify a 70KB dependency when `Intl.DateTimeFormat` exists.

## State persistence

Remember what users expect remembered:

- Theme choice, sidebar collapsed state, last-used filters/sort, table column visibility, draft form input (autosave with "Draft saved" indicator), dismissed banners.
- URL state for shareable views: filters, search query, selected tab, pagination — back button must work as users expect.
- Storage: `localStorage` for preferences/drafts, URL for view state, server for anything multi-device. **Never persist secrets, tokens, or passwords in client storage.**
- Version persisted state; migrate or discard gracefully on schema change instead of crashing on old data.

## Data display discipline

- Numbers: tabular figures in tables/metrics (`font-variant-numeric: tabular-nums`), aligned by decimal or right edge, thousands separators, units in headers not repeated per cell.
- Precision matches meaning: "1,284 users" not "1,284.00"; currency with consistent decimals; percentages one decimal max unless the domain demands more.
- Sort state visible (arrow + column highlight); filters show active count + one-click clear; search highlights or at least reports result count.
- Charts: axis labels with units, zero baseline for bar charts, direct labeling over legends where space allows, colorblind-safe series palette (never red/green as the only distinction).

## RTL-capable surfaces (tools and dashboards included)

- Logical properties are mandatory in product UI, not only marketing pages: CSS `margin-inline-start/end`, `padding-inline`, `inset-inline-start/end`, `text-align: start`; Tailwind `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`. Physical `ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left/right` are banned for layout.
- Sidebars, table alignment, pagination, breadcrumbs, and directional icons mirror with `dir="rtl"`; charts' time axis, media controls, and code blocks stay LTR-isolated with `<bdi>` / `unicode-bidi: isolate` where embedded.
- Audit before delivery: `grep -rE '\b(ml|mr|pl|pr|left|right)-|text-(left|right)\b' src/` returns zero layout hits, and the 375px check runs once with `dir="rtl"` when the product serves RTL users.

## Do / don't

| Don't | Do |
|---|---|
| Dashboard with 4 stat cards, fake numbers, no states | Same dashboard: demo badge, empty state with connect action, skeleton geometry, error retry per widget |
| "Submit" button, disabled, no reason | "Send invoice" enabled; on click busy state "Sending…"; errors inline, input preserved |
| Table squeezed to 11px on mobile | Stacked label:value cards at 375px; full table ≥768px |
| Toast: "Error!" | Toast: "Export failed — file too large (max 25MB). Reduce the date range and retry." + Retry button |
| Settings page that forgets everything on reload | Preferences persisted, "Saved" indicator, URL reflects active tab |

## Output format

Record with the build:

```
Surfaces & states: [list] — Empty/Loading/Error/Success each: yes/no + gaps
Verified: 375px / 768px / 1280px · keyboard path · focus visible · reduced-motion
Data honesty: [real / demo-labeled / mixed — what is wired, what is not]
Known limits: [unwired features with disabled-reason, untested surfaces]
```

---

## Copy Rules — Human Copywriting (apply in every layer)

## Purpose

Copy is where slop is easiest to smell. Generic words signal a generic product before the design gets a chance. This module enforces concrete language: real nouns, real verbs, true numbers, and microcopy that teaches instead of blaming.

## Banned copy list (canonical — identical everywhere)

Never use in generated copy:

> **Unleash · Elevate · Revolutionize · Seamless · Cutting-edge · In today's fast-paced world · Game-changer / game-changing · Supercharge · Unlock (as metaphor) · Harness · Leverage (as verb) · Delve · Robust · Streamline · Effortless · Next-level · World-class · Best-in-class · One-stop shop · Take it to the next level · Look no further · Whether you're a … or a …**

Why each family fails, and the replacement move:

| Banned pattern | Problem | Replacement move |
|---|---|---|
| Unleash / Supercharge / Unlock / Harness | Metaphor with no information | Name the actual action: "Export", "Automate", "Connect", "Publish" |
| Elevate / Revolutionize / Game-changer / Next-level | Claims magnitude, proves nothing | State the change: "Reports that took an hour now take four minutes" (only if true) |
| Seamless / Effortless / Streamline | Adjectives doing the product's job | Show the step count: "Two clicks: pick a file, pick a format" |
| Cutting-edge / Robust / World-class / Best-in-class | Unverifiable superlatives | Specific capability: "Handles 10,000-row imports without timing out" (only if true) |
| In today's fast-paced world / Look no further / Whether you're a… | Filler openers; reader leaves | Start with the reader's situation or the outcome |
| Leverage (verb) / Delve | Corporate/AI register | "Use" / "look at", "dig into", "read" |

If banned words appear in user-supplied copy, flag once, offer concrete replacements, and let the user decide. Do not silently ship them; do not silently rewrite the user's voice either.

## Core rules

1. **Concrete nouns, active verbs.** "Export your invoices as PDF" beats "Streamline your billing workflow." If a sentence survives swapping in a competitor's name, it says nothing — rewrite until it only fits this product.
2. **Specific numbers only when true and sourced.** No invented stats, percentages, user counts, time savings, or ratings — ever, in any deliverable. True-but-unflattering beats invented-and-shiny. If no true number exists, use a concrete mechanism instead ("built for teams of 2–20" if that is the actual design target).
3. **One idea per sentence; sentences under ~25 words** in UI and marketing copy. Vary length: short sentence. Then a longer one that carries the detail. Short again.
4. **Second person, present tense** for product copy: "You get a draft in your inbox" not "Users will receive drafts."
5. **Cut adjectives first.** Every adjective must earn its place with information ("offline-first", "two-way", "read-only") rather than praise ("powerful", "amazing", "innovative" — also banned in spirit).
6. **Read it aloud.** If it sounds like a press release, a keynote, or a LinkedIn post, rewrite it as a sentence to one specific person.
7. **No exclamation inflation.** Maximum one exclamation mark per page/screen, reserved for genuine good news. Most professional copy needs zero.

## Headlines

Headline = specific outcome or specific tension, in the audience's words. Formulas that stay specific (fill with true specifics or don't use):

| Formula | Example (specific) | Slop version to avoid |
|---|---|---|
| `[Do hard thing] without [named pain]` | "Close the month without chasing receipts" | "Revolutionize your finance workflow" |
| `[Number] [concrete units] in [time]` (true only) | "Turn 40 voice notes into a searchable archive in an afternoon" | "Supercharge productivity 10x" |
| `The [category] for [specific audience] who [specific job]` | "The invoicing tool for freelancers who bill in three currencies" | "The all-in-one platform for modern teams" |
| `[Named enemy/problem], handled` | "Duplicate charges, caught before your customers notice" | "Seamless payment solutions" |
| Question the reader actually asks | "Where did Tuesday go?" (time-tracking) | "Ready to take it to the next level?" |

Subhead job: mechanism + proof or scope. "Connect your bank, tag expenses as they land, export one file your accountant accepts." The headline promises; the subhead explains how; neither repeats the other.

Eyebrow/kicker: category or audience label in mono uppercase ("FOR FREELANCE DESIGNERS", "INVOICING · V2.4") — never a slogan.

## CTAs

- **Verb + outcome:** "Start free trial", "Export report", "Book a 20-minute demo", "Send invoice". The button says what happens when clicked.
- Never "Click here", never "Submit" when a specific verb exists, never "Get started" alone when the actual first step has a name ("Create your first project").
- One primary CTA per view. Secondary action is a text link or quiet button with its own specific verb ("See pricing", "Watch 2-minute tour").
- Friction reducers sit next to the CTA as plain facts, only when true: "Free for 14 days · No card required · Cancel in settings". Never invent terms.
- Destructive CTAs carry the verb + object: "Delete project", "Revoke access" — never "Yes" / "OK" on a confirmation dialog.

## Microcopy

Microcopy is where products feel human or hostile. Rules by surface:

| Surface | Rule | Example |
|---|---|---|
| Empty state | Teach + first action | "No invoices yet. Create your first one — it takes about a minute." [Create invoice] |
| No search results | State scope + escape | "No results for 'q3 report' in Projects. Try fewer words, or search everywhere." |
| Error | What happened + data safety + fix | "Upload failed — the file is 41MB, limit is 25MB. Your other files are unaffected." [Retry] |
| Form hint | Format before failure | "Use the email you check daily — receipts go here." |
| Form error | How to fix, at the field | "Enter a date after today." |
| Confirmation | What happened + what next | "Invoice #1042 sent to client@example.com. You'll get a copy by email." |
| Loading (long) | Stage, not spinner poetry | "Importing 1,284 rows… 60% done. You can leave this page; we'll email you." |
| Permission ask | Why, before the system prompt | "Allow notifications so we can tell you when an export finishes. Nothing else." |
| Onboarding step | One job per step, skippable | "Connect your bank (optional). You can do this later in Settings." [Skip] |

Never blame the user ("You entered an invalid…"), never use error codes as the message (codes go in details/support copy), never say "Oops!" for serious failures (payments, data loss) — match gravity.

## Tone dials (from module 01)

- **Visual Boldness ↑** → shorter, sharper lines; fragments allowed; a point of view stated plainly. Boldness 1–2 → measured, complete sentences, institutional trust.
- **Minimalism ↑** → fewer words everywhere; cut adjectives, then clauses, then whole sentences. Minimalism 5 headline + CTA may be the entire hero copy.
- **Motion Intensity** does not change copy tone; it changes how much copy appears at once (staggered reveals need short lines that land one at a time).
- Humor: allowed when the brand and stakes allow; one joke per screen maximum; never in errors involving money, health, or data loss; never at the user's expense. If a line needs explaining, cut it.

## Long-form & editorial copy

- Structure with descriptive subheads that carry information ("Pricing: free until 100 invoices"), not teasers ("And there's more…").
- Front-load each section: conclusion first, evidence after. Readers scan subheads + first sentences; make that scan tell the whole story.
- Examples beat abstractions: one named scenario with concrete details outperforms three paragraphs of capability claims.
- Quotes/testimonials: real people, real words, permission obtained. No invented names, no composite quotes, no stock-photo avatars on fabricated praise.

## Multilingual copy

- **Write natively per language.** Word-for-word translation carries source-language sentence structure and reads as machine output everywhere. Brief the intent, write fresh in the target language.
- Idioms, humor, and CTA conventions do not transfer literally; find the target language's equivalent move or drop it.
- **Persian standard:** plain, human, spoken-natural where the brand allows; concrete details stated plainly; no translated-from-English structure, no cliché filler, no corporate register for consumer products. Formal «شما» vs informal «تو» is a brand decision — pick one per product and stay consistent. Numbers/dates follow the digit-system decision in module 02.
- RTL copy length: Persian/Arabic text often runs longer vertically (line-height 1.8–2.0); design containers for expansion, test with real translated strings, never truncate meaning to fit a Latin-sized button.
- Mixed-language UI: keep product terms consistent (glossary per project); don't translate code, commands, or established technical terms where the audience uses the English term.

## Self-check before delivery

- [ ] Zero banned-list words (grep the deliverable).
- [ ] Headline fits only this product; subhead explains mechanism.
- [ ] Every CTA is verb + outcome; one primary per view.
- [ ] Every number true and sourced, or removed.
- [ ] Empty/error/confirmation microcopy teaches, fixes, or confirms — never blames.
- [ ] Read aloud: sounds like a person; exclamation count ≤1 per screen.
- [ ] Native phrasing in target language; tone matches dials.

---

## Layer 4 — Mandatory Self-Audit Gate

## Purpose

Generation is optimistic; delivery must be verified. This gate is a silent 5-point inspection run **before** presenting results. Violations get fixed automatically — never presented with an apology. Checks that cannot pass (missing asset, missing data, platform limit) get stated plainly in the delivery note instead of faked.

## Operating rules

1. **Silent:** run the inspection without narrating it. The user sees the fixed deliverable + delivery note, not the audit process — unless they ask for the full checklist.
2. **Fix, don't flag-and-ship:** any fixable violation is fixed before delivery. Flagging is reserved for what cannot be fixed inside the task (missing real data, missing assets, user-mandated choices that break a rule).
3. **Never claim a check you did not run.** "Verified at 375px" means the layout was rendered or traced element-by-element at 375px. "Keyboard path verified" means tab order was walked. Unrun checks go in Known limits, not Verified.
4. **Dial fidelity:** the build must visibly reflect the locked dials. A Minimalism 5 brief that ships a dense page fails the gate even if the page is well-made. Same for Motion and Boldness.
5. **Regression guard on revisions:** when fixing flagged items, re-check that approved parts did not change. Fix only what was flagged plus direct consequences.

## The 5-point inspection

### 1. Anti-Slop Check

- [ ] No banned default present: purple/blue neon gradient background, glassmorphism everywhere, stock hero (centered headline + 2 buttons + logo strip), icon-in-a-circle feature grid, emoji as UI icons, wall-of-text, centered everything, shadow/radius on everything. (Explicit user request for a banned item = pass, noted in delivery note.)
- [ ] Concept sentence still describes this build; pass the competitor-logo test ("If we swapped in a competitor's logo, would this still feel right?" — if yes, it is too generic; fix before delivery).
- [ ] No fake stats, testimonials, client logos, or ratings. Demo/mock data labeled "Demo data" in the UI.
- [ ] Imagery is real/specific or honestly typographic/diagrammatic; no stock-smiling filler, no unlabeled fake screenshots.
- [ ] Dial fidelity: density matches Minimalism, contrast/rule-breaking matches Visual Boldness.

**Fail examples:** gradient hero shipped because "it looked fine"; three feature cards with interchangeable copy; "10,000+ happy customers" with no source.

### 2. Typography & Hierarchy

- [ ] Maximum 3 type roles (display / body / mono); sizes on the modular scale (1.2 / 1.25 / 1.333); no invented in-between sizes.
- [ ] Display line-height 1.0–1.15; body 1.5–1.65 (Persian/Arabic body 1.8–2.0); measure 55–75ch; no centered paragraphs >2 lines; no letterspaced lowercase body; letter-spacing 0 on connected scripts.
- [ ] One clear focal point per view. Squint test: headings + labels alone tell the story in order.
- [ ] Contrast: body text ≥4.5:1, large text ≥3:1, component boundaries ≥3:1. Secondary text checked, not assumed.
- [ ] Color system intact: 60-30-10, one accent, neutrals one temperature, semantic colors distinct from accent. Dark mode (if shipped) is a designed palette, not inversion.
- [ ] Spacing on the 4/8pt scale; radius scale consistent; grouping by proximity before boxes.
- [ ] RTL (if applicable): `dir`/`lang` set, logical properties used, bidi isolation on embedded Latin/numbers, directional icons mirrored, proper script font with real weights.

**Fail examples:** four font families; 15px/17px/19px/22px ad-hoc sizes; gray #9CA3AF body text on white; headline line-height 1.5.

### 3. Motion Physics

- [ ] No `linear` on UI transitions (loops excepted); no default `ease`/`ease-in-out`; named curves only: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`, `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)`, `--ease-in: cubic-bezier(0.4, 0, 1, 1)`, springs within module 03 parameter bands.
- [ ] Durations in bands: micro 120–200ms, standard 200–350ms, large/scene 400–700ms, nothing UI over 700ms. Exits 60–75% of enters.
- [ ] Transform/opacity only; no animated width/height/top/left/margin. Stagger 30–60ms, total span ≤~400ms, reading order (mirrored in RTL).
- [ ] Nothing blocks input, delays readable content, or replays on scroll. Content readable with JS disabled.
- [ ] Hover / focus-visible / active / disabled states exist on every interactive element; press feedback ≤120ms.
- [ ] `prefers-reduced-motion` honored in CSS and JS: transforms/parallax/stagger removed, instant or ≤100ms fade state change remains.
- [ ] Decoration within budget: Motion 1–2 feedback only; Motion 3 one signature moment; Motion 4–5 choreography still bound by the rules above.

**Fail examples:** `transition: all .3s ease`; hero reveal totaling 1.8s; parallax under reduced-motion; bounce spring on a finance dashboard.

### 4. Product Completeness

- [ ] Every data surface has Empty / Loading / Error / Success states. Empty distinguishes "nothing yet" from "no filter results." Error offers retry and preserves input/filters.
- [ ] Skeleton vs spinner per module 04; skeleton geometry = final geometry; no layout shift on data arrival.
- [ ] Zero dead buttons: every control wired, or disabled with a visible reason, or removed. No `#` links, no empty modals.
- [ ] Forms: labels, hints, blur validation, fix-it error copy, input preserved on failure, submit busy state, destructive confirmations named.
- [ ] Keyboard: full path, logical order, visible focus ring, modal trap + Esc + focus return. Semantic HTML; ARIA only where needed (`aria-expanded`, `aria-live`, field error wiring).
- [ ] Responsive verified at 375px (no horizontal scroll, targets ≥44px), 768px, 1280px — or untested widths declared in Known limits.
- [ ] Persistence where expected: theme/filters/drafts survive reload; URL reflects shareable view state; no secrets in client storage.
- [ ] Performance basics: reserved media space, sized images, debounced search, heavy views split.

**Fail examples:** dashboard that only works with perfect data; "Submit" disabled with no reason; table unreadable at 375px; focus invisible.

### 5. Human Copy

- [ ] Zero words from the canonical banned list. Grep the deliverable; do not eyeball it.
  **Unleash · Elevate · Revolutionize · Seamless · Cutting-edge · In today's fast-paced world · Game-changer / game-changing · Supercharge · Unlock (as metaphor) · Harness · Leverage (as verb) · Delve · Robust · Streamline · Effortless · Next-level · World-class · Best-in-class · One-stop shop · Take it to the next level · Look no further · Whether you're a … or a …**
- [ ] Headline specific to this product (competitor-swap test); subhead explains mechanism; eyebrow is a label, not a slogan.
- [ ] CTAs verb + outcome; one primary per view; no "Click here" / bare "Submit" / bare "Get started" where a specific verb exists.
- [ ] Every number true and sourced, or removed. No invented proof anywhere, including the delivery summary.
- [ ] Microcopy teaches/fixes/confirms; no user-blaming errors; exclamation marks ≤1 per screen.
- [ ] Read aloud: sounds like a person. Native phrasing in the target language (Persian: plain human standard, module 05); tone matches dials.

**Fail examples:** "Seamless, cutting-edge platform to elevate your workflow"; CTA "Get started" above a form that actually creates an invoice; error toast "Oops! Something went wrong."

## Scoring & decision

| Result | Action |
|---|---|
| All 5 pass | Deliver with delivery note. |
| Fixable violation | Fix silently, re-run the failed check, then deliver. |
| Unfixable inside task (missing asset/data/access) | Deliver the honest version (labeled demo, typographic visual, disabled-with-reason control) + state the gap in Known limits + what would close it. |
| User-mandated violation (they explicitly asked for a banned item) | Ship their choice, note it in one line in the delivery note, do not relitigate. |

There is no partial-credit delivery: "mostly passed" means the failed check was either fixed or declared.

## Delivery note format

Attach to every non-trivial deliverable. Five lines, no padding. Exception: for pure copywriting or short text-only deliverables, omit the full delivery note (or keep it to a single optional line) so the user can copy-paste the text cleanly without stripping metadata.

```
Dials: Minimalism _ · Motion Intensity _ · Visual Boldness _
Concept: [1 sentence]
Verified: [only checks actually run — e.g. "states on all 3 surfaces, 375/768/1280px, keyboard path, reduced-motion, contrast, banned-word grep"]
Known limits: [missing assets, demo data scope, untested surfaces — or "none"]
Why this direction: [one strong sentence of point of view]
```

Example:

```
Dials: Minimalism 4 · Motion Intensity 3 · Visual Boldness 4
Concept: A field notebook for engineers — ruled lines, mono labels, ink-black type, signal-orange accent.
Verified: empty/loading/error states, 375px + 1280px layouts, keyboard path + focus ring, reduced-motion, banned-word grep (0 hits).
Known limits: product screenshots are labeled mockups — swap in real captures before launch; tablet width reasoned, not rendered.
Why this direction: engineers trust instruments, not marketing pages — so the page behaves like a notebook, not a billboard.
```

## Audit / Retheme format (existing projects)

When the user brings an existing website, app, or dashboard to strip slop, fix typography/motion/copy, or retheme without a rewrite: inspect the existing stack, layout, and design tokens first; do not break business logic, data flows, routing, or working state; refactor visual hierarchy, typography, color tokens, motion curves, microcopy, and missing UI states (Empty/Loading/Error) incrementally. Dials are inherited from the existing product unless the user redirects. Deliver this summary, then the exact fixes applied:

```
5-Point Audit Summary
1. Anti-Slop: PASS/FAIL — [one-line evidence]
2. Typography & Hierarchy: PASS/FAIL — [one-line evidence]
3. Motion Physics: PASS/FAIL — [one-line evidence]
4. Product Completeness: PASS/FAIL — [one-line evidence]
5. Human Copy: PASS/FAIL — [one-line evidence]
Fixes applied: [exact list; logic/data/routing untouched, stated explicitly]
```

FAIL means the violation existed in the incoming product and was fixed, or could not be fixed inside the task and is declared in Known limits. Never report PASS for a check that was not run on the actual existing surface.

## Audit shortcuts (fast passes for small tasks)

- **Copy-only task:** checks 1 (fake proof) + 5 in full; others n/a, declared as such.
- **Motion-only task:** check 3 in full + reduced-motion + dial budget.
- **Trivial fix:** confirm the fix, confirm no regression in the touched area, 1-line note. Full gate not required; honesty still is.

## Operating rules

- **Opinionated by default.** When the user gives freedom, take a position (type, color, layout) and state it. Presenting 5 neutral options is abdication; present 1 strong direction, 2 at most, with a recommendation.
- **Explain changes before rebuilds.** On revision requests, echo the exact change list, preserve approved parts, change only what was flagged. Never regress an approved design while fixing a detail.
- **Honest limits.** If fidelity, data, or assets are unavailable, say what is missing and what you substituted. A labeled substitute beats a fake.
- **No invented proof.** No fabricated metrics, testimonials, adoption numbers, or benchmarks — in the build, the copy, or your summary.
- **Token discipline.** Tables over prose. State decisions once. Do not re-explain the skill to the user unless asked.
