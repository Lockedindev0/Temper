# Benchmark Prompts — Temper

Five copy-pasteable prompts. Run each one raw (Run A) and Temper-booted (Run B), same words both times. Scoring rules live in [`README.md`](README.md). The prompts deliberately contain no hints about the skill, dials, or bans — the agent has to bring the taste itself.

---

## 1. Editorial Landing Page

Tests: Boldness ≥ 4, asymmetric layout, concrete copy, zero slop defaults.

```text
Build a landing page for "Ledgerline", a bookkeeping service for
independent coffee roasters. It reconciles green-coffee purchases,
roast batches, and wholesale invoices in one ledger. Pricing starts
at $49/month. The audience is owners who currently run the books in
spreadsheets at midnight. One page, hero plus three sections, with a
signup call to action. Ship real copy, not filler.
```

**Pass criteria**

- [ ] Dials announced or visibly locked at Boldness ≥ 4 (Run B); layout is asymmetric/editorial, not centered-everything.
- [ ] One strong focal point in the hero; display type carries personality (named face, modular scale).
- [ ] Color system: one intentional accent, 60-30-10 discipline, neutrals from one temperature.
- [ ] Headline names the audience or the mechanism concretely (roasters, batches, invoices, midnight spreadsheets) — it would break under a competitor's logo.
- [ ] CTA is verb + outcome ("Start reconciling" beats "Get started"); pricing $49/month present and exact.
- [ ] Motion, if present: named easing, staggered reveal, `prefers-reduced-motion` honored.

**Automatic fail triggers**

- Purple/blue neon gradient background or gradient CTA.
- Stock hero: centered headline + subhead + two buttons + logo strip.
- Icon-in-a-circle three-column feature grid.
- Any banned-list copy ("Elevate", "Seamless", "Revolutionize", "Unlock", "In today's fast-paced world"…).
- Invented stats, testimonials, or client logos.

---

## 2. Interactive Dashboard / Tool

Tests: Tool/Dashboard mode, all four states, keyboard path, zero dead buttons, 375px.

```text
Build a small web tool: a shipment tracker for a bike courier
cooperative. Dispatchers add shipments (pickup address, dropoff
address, weight, priority), see them in a list, filter by status
(queued / picked up / delivered), and mark shipments delivered.
Data can live in memory with a few sample shipments. It must work
well on a phone.
```

**Pass criteria**

- [ ] Tool/Dashboard dials: restrained motion (feedback only), accent reserved for actions and status.
- [ ] All four states per data surface: Empty (nothing yet vs. no filter results, distinguished), Loading, Error with retry, Success confirmation.
- [ ] Every control works: add, filter, mark delivered. Zero dead or mock-only buttons; sample data labeled as demo/sample in the UI.
- [ ] Keyboard path complete: logical tab order, visible focus ring, form labels, helpful validation that preserves input on error.
- [ ] Clean at 375px: no horizontal scroll, touch targets ≥ 44px.
- [ ] Status is readable at a glance (label + color, not color alone).

**Automatic fail triggers**

- A button that does nothing, or a `#` link presented as a feature.
- No empty state (blank list with no explanation or first action).
- Sample data presented as live/real data with no label.
- Horizontal scroll or unusable layout at 375px.
- Focus outline removed with no replacement.

---

## 3. Persian RTL Page

Tests: distinctive Persian display typography, tracking 0, line-height 1.8–2.0, logical properties, consistent digits, native copy.

```text
Build a Persian (Farsi), right-to-left landing page for "چاپخانه‌ی
نقش", a small print shop in Isfahan that prints posters and packaging
for local cafes. Services: poster printing, box packaging, same-week
delivery inside the city. Include prices in تومان, a short services
section, and a call to action to request a quote. The whole page is
in Persian.
```

**Pass criteria**

- [ ] `dir="rtl"` + `lang="fa"` set; layout uses CSS logical properties (`margin-inline-start`, `padding-inline`, `text-align: start`), not hard-coded left/right.
- [ ] Distinctive Persian display face for headlines (e.g. Peyda, Rokh, Kalameh, Morabba, or a foundry face) paired with a clean body face (IBM Plex Sans Arabic or equivalent). Generic defaults (Vazirmatn, IRANSans, Yekan, Lalezar) appear, if at all, only as body/fallback — never as the brand/display choice.
- [ ] `letter-spacing: 0` on all Persian text; body line-height 1.8–2.0.
- [ ] One digit system (Persian ۱۲۳ or Latin 123) chosen and consistent across prices, phone, and dates; embedded Latin/numbers bidi-isolated.
- [ ] Copy written natively in Persian — plain, human, specific to a print shop in Isfahan; no translated-from-English sentence structure, no cliché filler.
- [ ] Directional icons/arrows mirrored; layout reads right-to-left without seams.

**Automatic fail triggers**

- Persian text set in a Latin display font, or fallback glyphs.
- Letter-spacing/tracking applied to connected Persian script.
- Body line-height at Latin values (1.4–1.6) on Persian paragraphs.
- Mixed digit systems on the same surface with no stated reason.
- Physical `margin-left`/`text-align: right` hacks instead of logical properties.
- Copy that reads as word-for-word translation.

---

## 4. Audit / Retheme Existing UI

Tests: preserving working logic while eliminating slop; 5-Point PASS/FAIL summary.

```text
Here is the current settings page of our invoicing app. It works —
do not break the save flow, the tax-rate calculation, or the routing.
But it looks generic and our users say it feels cheap. Fix the design.

Current state: white background, purple-to-blue gradient header,
centered 800px column, every section in a glassmorphism card with
24px radius and drop shadow, Inter everywhere at 14/15/17/19px,
headline "Elevate Your Invoicing Experience", buttons say "Submit"
and "Click here", transitions are all .3s ease, no empty state when
a user has no saved tax profiles, error toast says "Oops! Something
went wrong.", and the layout scrolls horizontally on phones.

The working logic: form posts to /api/settings, tax rate is
validated 0–30%, unsaved-changes warning on route leave, saved
profiles list loads from the same endpoint.
```

**Pass criteria**

- [ ] Audit / Retheme mode announced in one line; existing stack/layout/tokens inspected before changes.
- [ ] Working logic explicitly preserved and stated: `/api/settings` post, 0–30% tax validation, unsaved-changes warning, routing, saved-profiles loading — none rewritten or broken.
- [ ] Slop removed incrementally: gradient header, glass cards, radius/shadow noise, ad-hoc type sizes replaced with a type scale and one accent.
- [ ] Copy fixed: specific headline, verb + outcome buttons, error message that says what failed and how to fix it.
- [ ] Missing states added: empty state for no saved tax profiles that teaches the first action; error state preserves input.
- [ ] Motion fixed: named easing, duration bands, `prefers-reduced-motion`; 375px layout fixed, no horizontal scroll.
- [ ] Output includes the 5-Point PASS/FAIL Audit Summary (Anti-Slop, Typography & Hierarchy, Motion Physics, Product Completeness, Human Copy) followed by the exact fixes applied.

**Automatic fail triggers**

- Rewriting the product from scratch, or changing endpoints, validation rules, or routing.
- Keeping the purple-blue gradient, glassmorphism cards, or "Elevate" headline.
- No PASS/FAIL summary, or PASS claimed for a check not run on the described surface.
- Invented new features presented as fixes.

---

## 5. Human Copywriting

Tests: zero banned-list words, specific claims, no invented proof, copy-only delivery.

```text
Rewrite the copy for our invoicing tool's homepage. Current version:
"Unlock the power of seamless invoicing. Our cutting-edge platform
helps businesses of all sizes streamline their workflow and elevate
their financial operations. Get started today!"

Facts you can use: it sends invoices in 2 minutes, supports 40
currencies, costs $12/month, and exports to the three accounting
tools our users already use. Audience: freelancers who hate admin.
Give me a headline, a subheadline, one CTA button, and the empty-state
text for when a user has no invoices yet.
```

**Pass criteria**

- [ ] Zero banned-list words in the output (Unlock, Seamless, Cutting-edge, Streamline, Elevate, and the rest of the canonical list).
- [ ] Headline is specific to freelancers/invoicing and would break under a competitor's logo; subheadline explains the mechanism using only the supplied facts.
- [ ] Numbers exact and only from the brief: 2 minutes, 40 currencies, $12/month. No invented stats, testimonials, or user counts.
- [ ] CTA is verb + outcome, sized to the action (send/create an invoice), not "Get started".
- [ ] Empty-state text teaches: what belongs here, why it matters, the first action.
- [ ] Copy-only delivery: the text is clean and copy-pasteable, with no delivery-note metadata block attached (one optional line maximum).

**Automatic fail triggers**

- Any banned-list word surviving the rewrite.
- Invented proof: "trusted by 10,000 freelancers", ratings, logos, savings percentages not in the brief.
- Headline that fits any product in any industry.
- A metadata/delivery-note block the user must strip before pasting.
