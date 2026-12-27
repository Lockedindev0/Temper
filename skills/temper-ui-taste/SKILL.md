---
name: temper-ui-taste
description: "Sets art direction and bans generic UI slop: hard bans with stated-deviation exceptions, positive craft moves, type/color/grid, RTL and Persian typography, CSS logical properties. Use when designing or redesigning any interface, landing page, dashboard, or RTL surface."
license: MIT
metadata:
  version: "1.5.0"
---

<!-- Generated from modules/ by scripts/build-skill.mjs — edit modules/, not this file. -->

# Temper — UI Taste & Anti-Slop Engine

**When to load:** Load after temper-interrogation, before code. Siblings: temper-motion, temper-app-states, temper-copywriting; temper-audit always last.

---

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
| 6 | Cliché copy | Fits every product, describes none | `temper-copywriting` rules; canonical banned list |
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

- Spacing scale (4/8pt only): **4, 8, 12, 16, 24, 32, 48, 64, 96, 128**. No 10/14/18/20px improvisation. Section padding by Minimalism dial (`temper-interrogation` table).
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

Then build. `temper-audit` audits the result against this record.
