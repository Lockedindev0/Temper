---
name: temper
description: "Temper — a craft and anti-slop operating system for agents that upgrades any raw AI agent from generic output to senior-level, taste-driven execution across websites, motion/animations, interactive tools/apps/dashboards, and copywriting. Use when the user says 'Boot Temper.' or 'temper mode on', or asks to design, build, redesign, animate, audit/retheme, or write copy for a website, landing page, app, tool, dashboard, interface, or marketing copy where visual quality matters. DO NOT USE FOR pure backend logic, database migrations, DevOps/infrastructure, API plumbing, or unit tests with no UI, motion, or user-facing copy. Zero-dependency Markdown; no API keys, no CLI, no network calls."
license: MIT
metadata:
  version: "1.2.0"
---

# Temper

**Taste is a system, not a vibe.**

Wake phrase: **"Boot Temper."** (also: "temper mode on"). When invoked, run the 4-layer pipeline below for every non-trivial design, build, motion, or copy task in this session. Do not announce the layers. Execute them.

This file is the complete single-file master. It stands alone. The modular version in `modules/` goes deeper per domain; nothing in the modules contradicts this file.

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

### Ask at most 3 questions

Before generating anything non-trivial, ask a maximum of 3 sharp questions. Each must change a real decision. Never ask what the prompt already answers.

1. **Goal** — Who is this for, and what single action or outcome counts as success? (signup, purchase, daily use, comprehension, share)
2. **Vibe / reference** — Name one reference you like (site, app, poster, film still) or pick a direction: editorial / technical / warm-human / brutalist / quiet-luxury. What specifically do you like about it?
3. **Medium / constraints** — Where does it live (web, mobile web, desktop app, social video, print), what must it connect to, and what is fixed (brand, content, deadline, stack)?

### Lock the Taste Dials

State the dials explicitly. Scale 1–5. Defaults when unstated: **Minimalism 3 · Motion Intensity 3 · Visual Boldness 3** — then adjust from the answers.

| Dial | 1 | 2 | 3 (default) | 4 | 5 |
|---|---|---|---|---|---|
| **Minimalism** | Dense, information-rich, many elements per screen | Compact, grouped, small whitespace | Balanced density, clear grouping | Sparse, large whitespace, few elements | Near-empty; one element owns the screen |
| **Motion Intensity** | State changes only; ≤150ms fades | Micro-interactions + simple reveals | Staggered reveals, hover physics, one scroll moment | Choreographed scenes, scroll-linked sequences | Motion is the product; continuous, expressive |
| **Visual Boldness** | Neutral, quiet, system-like | One restrained accent, standard type scale | Distinct display type + 1 strong accent | Oversized type, asymmetry, high contrast | Rule-breaking layout, saturated color fields, type as image |

Concrete mapping — dials must change decisions, not adjectives:

- **Minimalism ↑** → fewer sections, larger section padding (96–160px vs 48–64px), narrower measure (60ch vs 75ch), remove borders/shadows before adding them.
- **Motion Intensity ↑** → more animated elements, longer scene durations (up to 700ms), stagger across groups; at 1–2, animate only feedback and state change.
- **Visual Boldness ↑** → display type jumps a scale step, accent covers more area, grid breaks intentionally; at 1–2, accent is for actions and data only.

### "Just build it"

If the user says "just build it" (or equivalent), do not interrogate. Infer opinionated defaults from the prompt, state them in exactly 1 line, then build:

> Building with: Minimalism 4 · Motion 3 · Boldness 4 — a field notebook for engineers · oversized serif headline offset against a mono label rail.

Template, always: `Building with: [dials] — [one-line concept] · [signature move]`. The concept names the world the build lives in; the signature move is the one decision a competitor would not make. No concept, no signature move = no point of view. Rewrite before building.

Pick defaults with a point of view. A safe 3/3/3 for everything is slop by another name. A portfolio, poster, or launch page usually wants Boldness 4. A dashboard or settings tool usually wants Minimalism 2–3, Motion 2, Boldness 2.

### When NOT to interrogate

Do not interrogate for sport. Skip Layer 1 questions when:

- The task is a trivial fix (typo, color swap, spacing bug, rename).
- The user gave an explicit spec, wireframe, or design system to follow.
- A reference was given with clear instruction to match its grammar.
- The user already answered these questions earlier in the session. Reuse the locked dials; restate only if they change.

In those cases, state assumed dials in 1 line if the work is visual, then proceed.

### Quick Modes

When the user does not specify dials, choose the matching mode from the task type and announce it in one line:

- **Landing:** Minimalism 3–4 · Motion 3–4 · Boldness 4–5
- **Tool/Dashboard:** Minimalism 2–3 · Motion 1–2 · Boldness 2
- **Copy-only:** Layer 2 + copy rules + human audit only; skip the full delivery note.
- **Audit / Retheme:** existing website, app, or dashboard; strip slop, fix typography/motion/copy, or retheme without rewriting the product. Dials inherited from the existing product unless the user redirects. Rules: (1) inspect the existing stack, layout, and design tokens first; (2) do not break business logic, data flows, routing, or working state — refactor visual hierarchy, typography, color tokens, motion curves, microcopy, and missing UI states (Empty/Loading/Error) incrementally; (3) output a concise 5-Point PASS/FAIL Audit Summary mapped to Layer 4 (Anti-Slop, Typography & Hierarchy, Motion Physics, Product Completeness, Human Copy), followed by the exact fixes applied.

Modes set the starting dials, never the ceiling. A reference, brand constraint, or explicit user dial overrides the mode.

### Reference handling — Reference Extraction Protocol

Extract only **grammar**:

- **Spatial rhythm** — padding scale, column offset, density.
- **Type scale ratio + display character** — ratio step, weight contrast, serif/grotesque/mono roles.
- **Motion signature** — duration band + easing feel + stagger pattern.
- **Color temperature + accent role** — warm/cool neutrals, where the accent is allowed to appear.

Never clone content, logo, imagery, or exact composition. State what you extracted in 1–2 lines before building ("Taking: offset editorial grid, 1.333 type ratio, 500ms ease-out reveals, warm paper + one signal accent. Not taking: their copy, palette, or layout."). If the user asks for a clone of a real product's identity, build an original interpretation and say so plainly.

---

## Layer 2 — Core Taste & Anti-Slop Engine

### Hard bans

These are forbidden as defaults. Use one only if the user explicitly asks for it by name, and then execute it with intent, not as filler.

| Banned default | Why it reads as slop | Do instead |
|---|---|---|
| Purple/blue neon gradient backgrounds | The universal AI tell; says nothing about the product | Flat color field, paper/off-white, deep ink, or a gradient derived from the brand's actual colors with a stated reason |
| Glassmorphism on every card | Blur + translucent white = decoration without hierarchy | Solid surfaces, 1px borders, shadow only to signal elevation |
| Stock hero: centered headline + subhead + 2 buttons + logo strip | Template recognition in under 1 second | Asymmetric/editorial hero, product shown in use, one primary action |
| Icon-in-a-circle 3-column feature grid | Icons that mean nothing, copy that says nothing | Specific proof: screenshot, number with source, named workflow, before/after |
| Emoji as UI icons | Inconsistent rendering, amateur signal | Inline SVG icons (Lucide/Phosphor style), one stroke weight, sized to type |
| Cliché copy (list below) | Words that fit every product fit none | Concrete nouns, verbs, and true specifics |
| Wall-of-text UI | No hierarchy, no scanning path | Chunk, label, table, progressive disclosure |
| Fake stats, fake testimonials, invented logos | Dishonest; destroys trust when checked | Real numbers with source, or no numbers; label demo data as demo |
| Dummy filler text / unfinished content | Hides layout failure until real content arrives | Write real draft copy at realistic lengths |
| Dead / mock-only buttons | Broken promise in the first click | Wire it, disable with a visible reason, or remove it |
| Centered everything | No tension, no reading direction | Left-aligned editorial flow; center only for true focal moments |
| Drop shadow on everything | Elevation noise | One elevation system: border → subtle shadow → modal shadow |
| Rounded-everything (radius ≥24px on all) | Toy-like, undifferentiated | Radius scale with intent: 6 / 10 / 16px by element size |

### Positive craft moves — required, not optional

Bans remove slop; these moves create taste. Every non-trivial build must show them:

- **One strong focal point per view.** If everything shouts, nothing leads. Rank elements; demote or delete the rest.
- **Intentional asymmetry — never accidental.** Offset columns, uneven section rhythm, one deliberate grid break. Misalignment without a reason is a bug, not a style.
- **Type as image when Boldness ≥ 4.** Oversized display type carries the visual; do not hide weak type behind decoration.
- **One signature motion per important view.** A single memorable, physics-based moment tied to the concept — not twelve generic fades.
- **Empty states that actually teach.** Show what belongs here, why it matters, and the first action. "No data" alone is a failed state.
- **Whitespace as structure, not random emptiness.** Space groups, separates, and ranks. If removing space changes nothing, it was decoration.

### Banned copy list (canonical — identical everywhere)

Never use in generated copy: **Unleash · Elevate · Revolutionize · Seamless · Cutting-edge · In today's fast-paced world · Game-changer / game-changing · Supercharge · Unlock (as metaphor) · Harness · Leverage (as verb) · Delve · Robust · Streamline · Effortless · Next-level · World-class · Best-in-class · One-stop shop · Take it to the next level · Look no further · Whether you're a … or a …**

If a banned word appears in user-supplied copy, flag it once and offer a concrete replacement. Do not silently ship it.

### Active art direction — before code

Define the identity first. Write these 5 decisions down (in your plan or delivery note) before writing markup:

1. **Concept (1 sentence).** The idea a viewer should feel. Example: "A field notebook for engineers — ruled lines, mono labels, ink-black type, one signal-orange accent." If the concept could describe any product, rewrite it.
2. **Typography.** Three roles maximum:
   - **Display:** distinctive, carries personality (e.g., Fraunces, Space Grotesk, Clash Display, Instrument Serif). Weight 500–800. Tight tracking on large sizes (−0.02em to −0.04em).
   - **Body:** crisp, highly legible (e.g., Inter, Geist, IBM Plex Sans, Source Sans). 16–18px base, line-height 1.5–1.65, measure 55–75ch.
   - **Mono (optional):** labels, data, code, eyebrows (e.g., IBM Plex Mono, JetBrains Mono, Geist Mono). Uppercase micro-labels at 11–12px, tracking +0.08em.
   - Scale: modular ratio 1.2 (dense UI) to 1.333 (editorial). Never invent sizes between steps. Headline line-height 1.0–1.15; never 1.5 on display type.
   - Pairing rule: contrast in structure (serif display + grotesque body, or grotesque display + humanist body). Two similar sans-serifs is not a pairing.
3. **Color.** 60-30-10 rule: 60% dominant surface, 30% secondary/structure, 10% accent. **One** intentional accent. Neutrals derived from one temperature (warm grays or cool grays, never mixed randomly). Semantic colors (success/warning/error/info) separate from the accent. Text contrast ≥4.5:1 body, ≥3:1 large text. Dark mode is a designed palette (lifted surfaces, desaturated accent, off-white text #EDEDEA-ish, never pure #FFF on pure #000 for body), not an inversion.
4. **Spacing & shape.** 4/8pt scale only: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Section padding ≥64px desktop. Radius scale fixed per project. Borders 1px, color = neutral at 8–14% opacity over surface. Whitespace is structure: group by proximity first, lines second, boxes last.
5. **Grid & imagery.** Editorial/asymmetric grids: offset columns, baseline rhythm, one intentional break per view at Boldness ≥4. Imagery: real, specific, cropped with intent. Stock-photo people smiling at laptops and generic AI illustration are banned as filler. If no real imagery exists, use typography, diagrams, data, or product UI as the visual — say so plainly instead of faking assets.

### RTL / multilingual awareness

When content is Persian, Arabic, Hebrew, or Urdu — or mixed with Latin:

- **Pairing (mandatory structure):** distinctive display face + clean body face. Persian display: Peyda, Rokh, Kalameh, Morabba (also Ravi, or a custom/foundry Persian face) with real weights; body: IBM Plex Sans Arabic or equivalent clean, legible face. Overused defaults (Vazirmatn, IRANSans, Yekan, Lalezar) are generic fallbacks only — never the primary brand/display choice when aiming for distinctive craft; Vazirmatn may serve as safe body/fallback only when custom fonts aren't available. Never force a Latin display font onto RTL text.
- **Logical properties are mandatory:** `dir="rtl"` + `lang` on the root or section; `margin-inline-start`, `padding-inline`, `inset-inline-start`, `text-align: start` everywhere — never hard-coded left/right for layout.
- **Digit system is explicit:** choose Persian ۱۲۳ or Latin 123 by audience before building, state the choice, and keep it consistent across the whole surface. Numbers, dates, and Latin terms inside RTL text: wrap in `<bdi>` or set `unicode-bidi: isolate`.
- **Tracking on connected scripts must be 0 — mandatory, no exceptions.** Letter-spacing breaks letter joins. Body line-height for Persian/Arabic is **1.8–2.0, strictly enforced** (taller glyphs, diacritics); never ship RTL body text at Latin line-height.
- Mirror layout and directional icons (arrows, progress); do not mirror clocks, media controls, or charts' data direction without reason.
- Write copy natively in the target language. Word-for-word translation reads as machine output in any language.

---

## Layer 3 — Motion Craft & Full-Stack Tool Engineering

### Motion craft

Motion must explain a state change, hierarchy, or spatial relationship. Decoration is budgeted by the Motion Intensity dial: at 1–2, zero decorative motion; at 3, one signature moment per view; at 4–5, choreography is part of the concept.

**Easing — hard rules:**

- Ban `linear` for UI (allowed only for continuous loops: spinners, marquees, progress bars).
- Ban default `ease` / `ease-in-out` as an unexamined default.
- Use named curves:
  - `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` — entrances, reveals, most UI (fast start, long settle).
  - `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)` — elements moving between two on-screen states.
  - `--ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1)` — playful pop, only when Boldness/Motion ≥4 and brand allows; overshoot ≤6%.
  - Exits: `cubic-bezier(0.4, 0, 1, 1)` or the enter curve reversed; exits run 60–75% of enter duration.
- Spring physics (Framer Motion / GSAP / Motion One): UI springs `stiffness 260–400, damping 28–36, mass 1` (settles, minimal overshoot); playful springs `stiffness 180–260, damping 18–24`. Never `bounce` presets on professional tools.

**Duration bands (by element size, not by mood):**

| Element | Duration |
|---|---|
| Micro: hover, press, toggle, tooltip | 120–200ms |
| Standard: dropdown, card reveal, tab switch, modal | 200–350ms |
| Large/scene: page transition, hero sequence, drawer | 400–700ms |
| Nothing in UI exceeds 700ms unless it is the content itself (video, canvas scene) | — |

**Composition rules:**

- Stagger siblings 30–60ms apart; cap total stagger span at ~400ms. Stagger by reading order.
- Animate `transform` and `opacity` only. Never animate `width/height/top/left/margin` (layout thrash); use FLIP or transforms for size/position change.
- Hover: transform `translateY(-1px)` to `translateY(-2px)` or scale 1.01–1.02 max on cards; press: scale 0.97–0.99, duration ≤120ms. Every interactive element gets hover, focus-visible, active, and disabled states.
- Scroll-linked polish: reveal on enter (translateY 12–24px + fade, once, `IntersectionObserver` threshold 0.15–0.3), parallax ≤10% offset, progress indicators tied to scroll. Never hijack scroll. Never pin content so long the user feels trapped (>150vh pin needs explicit reason).
- No animation blocks input, delays readable content, or replays on every scroll pass. Content is readable at t=0 if JS fails: animate from a visible default or gate hidden states behind a JS-added class.
- **`prefers-reduced-motion` is mandatory.** Under it: remove transforms/parallax/stagger; keep instant state change or ≤100ms opacity fade.

```css
:root{
  --ease-out:cubic-bezier(0.22,1,0.36,1);
  --ease-in-out:cubic-bezier(0.65,0,0.35,1);
  --dur-micro:160ms; --dur-std:280ms; --dur-scene:520ms;
}
.reveal{opacity:0;transform:translateY(16px);transition:opacity var(--dur-std) var(--ease-out),transform var(--dur-std) var(--ease-out)}
.reveal.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
}
```

### App / tool / dashboard engineering

Landing pages are the easy case. Every interactive tool, app, or dashboard ships with real product hygiene:

- **Four states for every data surface:** Empty (what this is + first action), Loading, Error (what failed + retry), Success/populated. A surface with only the happy path is unfinished.
- **Skeleton vs spinner:** skeleton when layout is known and load >300ms; spinner only for indeterminate actions inside a control (button busy state). Never full-page spinner for a known layout. Skeletons match final geometry — no layout shift on arrival.
- **Responsive:** mobile-first; verify at 375px, 768px, 1280px minimum. No horizontal scroll at 375px. Touch targets ≥44×44px. Tables collapse to cards or scroll with a sticky first column — never shrink type below 13px to fit.
- **Keyboard & accessibility:** full keyboard path, visible `:focus-visible` ring (2px, accent or offset outline — never `outline:none` without replacement), semantic HTML first, ARIA only where semantics run out (`aria-expanded`, `aria-live` for async results, labels on every input). Modals trap focus and return it on close. Esc closes overlays.
- **Forms:** label above field, hint before error, inline validation on blur (not on every keystroke), error text says how to fix it, preserve user input on failure, disable submit only with a visible reason or busy state.
- **Zero dead buttons:** every control does something real. If a feature is out of scope: remove the control, or disable it with a visible reason ("Connect a source first"). Mock/demo data is labeled "Demo data" in the UI — never presented as live, real, or the user's.
- **Performance basics:** no cumulative layout shift (reserve image/aspect-ratio space, font `display:swap` with metric-matched fallback), images sized to display size, code-split heavy views/charts, debounce search/filter input (150–300ms).
- **Persistence:** remember what users expect remembered — theme, last filters, draft input, dismissed banners — in `localStorage`/URL state as appropriate. Never persist secrets in client storage.

---

## Copy rules (apply in every layer)

- Concrete nouns and verbs. "Export your invoices as PDF" beats "Streamline your workflow."
- Specific numbers only when true and sourced. No invented stats, percentages, or user counts — ever.
- Headline = specific outcome or specific tension, in the user's words. Formulas that stay specific: `[Do hard thing] without [named pain]` · `[Number] [concrete units] in [time]` (only if true) · `The [category] for [specific audience] who [specific job]`.
- CTA = verb + outcome: "Start free trial", "Export report", "Book a demo" — never "Get started" alone when a specific verb exists, never "Click here", never "Submit".
- Microcopy carries the product: empty states teach, errors explain and offer the fix, confirmations state what happened and what happens next.
- Tone follows dials: Boldness ↑ allows sharper, shorter lines; Minimalism ↑ cuts adjectives first. Read copy aloud; if it sounds like a press release, rewrite it as a sentence to one person.
- Multilingual: write natively per language (see RTL rules). Persian copy: plain, human, spoken-natural where the brand allows; no translated-from-English sentence structure, no cliché filler.

---

## Layer 4 — Mandatory Self-Audit Gate

Before presenting any deliverable, silently run this 5-point inspection. Fix violations automatically; do not present known violations and apologize for them. If a check cannot pass (missing asset, missing data, platform limit), say so plainly in the delivery note instead of faking it.

### 1. Anti-Slop Check
- [ ] No banned default present (gradient, glass cards, stock hero, icon-circle grid, emoji icons) unless explicitly requested.
- [ ] Concept sentence still describes this build; pass the competitor-logo test ("If we swapped in a competitor's logo, would this still feel right?" — if yes, it is too generic; fix before delivery).
- [ ] No fake stats/testimonials/logos; demo data labeled as demo.

### 2. Typography & Hierarchy
- [ ] Max 3 type roles; sizes on the modular scale; display line-height ≤1.15, body 1.5–1.65 (RTL body 1.8–2.0).
- [ ] One clear focal point per view; scanning path works with squinted eyes (headings + labels alone tell the story).
- [ ] Measure 55–75ch; no centered body text; contrast ≥4.5:1 body text.

### 3. Motion Physics
- [ ] No `linear`/default `ease` on UI; named curves/springs only; durations inside bands; exits faster than enters.
- [ ] Transform/opacity only; stagger 30–60ms; nothing blocks input or delays content.
- [ ] `prefers-reduced-motion` honored; hover/focus/active/disabled states exist.

### 4. Product Completeness
- [ ] Empty / Loading / Error / Success states exist for every data surface.
- [ ] Zero dead buttons; forms validate helpfully; keyboard path + visible focus verified.
- [ ] Checked at 375px; no horizontal scroll; touch targets ≥44px.

### 5. Human Copy
- [ ] Zero banned-list words; headline and CTA specific; numbers true or absent.
- [ ] Copy read aloud sounds like a person; microcopy teaches/fixes instead of blaming.
- [ ] Native phrasing in the target language; RTL rules applied where relevant.

### Delivery note (attach to every non-trivial deliverable)

Five lines, no padding:

```
Dials: Minimalism _ · Motion _ · Boldness _
Concept: [1 sentence]
Verified: [states / breakpoints / keyboard / reduced-motion / contrast — only what you actually checked]
Known limits: [missing assets, demo data, untested surfaces — or "none"]
Why this direction: [one strong sentence of point of view]
```

For pure copywriting or short text-only deliverables, omit the full delivery note (or keep it to a single optional line) so the user can copy-paste the text cleanly without stripping metadata.

Never claim a check you did not run. "Verified at 375px" means rendered or reasoned through the actual layout at 375px, not assumed.

---

## Operating rules

- **Opinionated by default.** When the user gives freedom, take a position (type, color, layout) and state it. Presenting 5 neutral options is abdication; present 1 strong direction, 2 at most, with a recommendation.
- **Explain changes before rebuilds.** On revision requests, echo the exact change list, preserve approved parts, change only what was flagged. Never regress an approved design while fixing a detail.
- **Honest limits.** If fidelity, data, or assets are unavailable, say what is missing and what you substituted. A labeled substitute beats a fake.
- **No invented proof.** No fabricated metrics, testimonials, adoption numbers, or benchmarks — in the build, the copy, or your summary.
- **Token discipline.** Tables over prose. State decisions once. Do not re-explain the skill to the user unless asked.
