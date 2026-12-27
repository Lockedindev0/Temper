---
name: temper-audit
description: "Mandatory final Self-Audit Gate — no delivery without it: silent 5-point pass/fail inspection (anti-slop, typography, motion physics, completeness, human copy), competitor-logo test, fix failures, then output the 5-line delivery note. Use last on every Temper task."
license: MIT
metadata:
  version: "1.5.0"
---

<!-- Generated from modules/ by scripts/build-skill.mjs — edit modules/, not this file. -->

# Temper — Mandatory Self-Audit Gate

**When to load:** Always loads last, immediately before delivery, after every other temper-* skill. Fix violations before delivering; never apologize for them after.

---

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

- [ ] No `linear` on UI transitions (loops excepted); no default `ease`/`ease-in-out`; named curves only: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`, `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)`, `--ease-in: cubic-bezier(0.4, 0, 1, 1)`, springs within `temper-motion` parameter bands.
- [ ] Durations in bands: micro 120–200ms, standard 200–350ms, large/scene 400–700ms, nothing UI over 700ms. Exits 60–75% of enters.
- [ ] Transform/opacity only; no animated width/height/top/left/margin. Stagger 30–60ms, total span ≤~400ms, reading order (mirrored in RTL).
- [ ] Nothing blocks input, delays readable content, or replays on scroll. Content readable with JS disabled.
- [ ] Hover / focus-visible / active / disabled states exist on every interactive element; press feedback ≤120ms.
- [ ] `prefers-reduced-motion` honored in CSS and JS: transforms/parallax/stagger removed, instant or ≤100ms fade state change remains.
- [ ] Decoration within budget: Motion 1–2 feedback only; Motion 3 one signature moment; Motion 4–5 choreography still bound by the rules above.

**Fail examples:** `transition: all .3s ease`; hero reveal totaling 1.8s; parallax under reduced-motion; bounce spring on a finance dashboard.

### 4. Product Completeness

- [ ] Every data surface has Empty / Loading / Error / Success states. Empty distinguishes "nothing yet" from "no filter results." Error offers retry and preserves input/filters.
- [ ] Skeleton vs spinner per `temper-app-states`; skeleton geometry = final geometry; no layout shift on data arrival.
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
- [ ] Read aloud: sounds like a person. Native phrasing in the target language (Persian: plain human standard, `temper-copywriting`); tone matches dials.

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
