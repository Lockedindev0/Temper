# Example 01 — Landing Page: Before / After

How Temper transforms a generic request into a directed build. Wake phrase: **"Boot Temper."**

## The generic prompt

> "Make a landing page for my invoicing app for freelancers. Modern and clean, with hero, features, pricing, testimonials."

## Before: the slop output (sketch)

What a raw agent typically ships from that prompt:

- Purple-to-blue gradient hero (`#6366F1 → #A855F7`), centered headline: "Elevate Your Invoicing Experience" — subhead: "Seamless, cutting-edge billing for modern freelancers in today's fast-paced world."
- Two buttons: "Get Started" (gradient) + "Learn More" (outline). Logo strip of invented companies below.
- Three glassmorphism cards, icon-in-a-circle each: "Fast ⚡", "Secure 🔒", "Easy ✨" — copy interchangeable with any SaaS product.
- Testimonials from three invented people with stock avatars. Stats bar: "10,000+ happy users · 99.9% uptime" — invented.
- Pricing: three cards, middle one scaled up with a gradient "Most Popular" badge. Every button links to `#`.
- `transition: all 0.3s ease` everywhere; sections fade in over 1s; no reduced-motion handling; body text #9CA3AF on white.

Every Layer 2 ban in one page, plus fake proof and dead buttons.

## Temper process

**Layer 1 — Rapid Interrogation.** Three questions asked together:

1. Goal: "Signup or waitlist — and which freelancers exactly: solo designers, developers, consultants?"
2. Reference: "One site whose feel you like — layout, type, or energy?"
3. Medium/constraints: "Real product screenshots available? Pricing decided? Brand colors fixed?"

User answers: "Trial signup. Solo designers/developers billing clients in multiple currencies. I like editorial sites, big serif headlines. No screenshots yet, pricing is $9/mo flat, no brand colors. Just build it from there."

**Dials locked:** Minimalism 4 · Motion Intensity 3 · Visual Boldness 4 — editorial density, staggered reveals with one signature moment, oversized serif display with one strong accent.

**Layer 2 — Art direction (before code):**

```
Concept: A ledger book for people who hate bookkeeping — ruled lines,
  serif numerals, ink-black type, signal-orange used like a highlighter.
Type: Display Fraunces (600, tracking -0.03em) · Body Inter (16/1.6)
  · Mono IBM Plex Mono (11px uppercase eyebrows, tabular figures)
Color: Paper #FAF7F2 (60%) · Ink #1C1917 + warm grays (30%)
  · Signal orange #E4572E (10%, actions + key figures only)
Grid: 12-col, text offset to col 2, max-width 1240px · Spacing 4/8pt
  · Radius 8/12/16 · Flat bordered panels, shadow only on modal
Imagery: No screenshots exist → typographic invoice specimen built in
  HTML/CSS, labeled "Sample invoice" — not a fake product screenshot.
```

**Layer 3 — Motion + engineering:** `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`; hero lines stagger 60ms, 520ms scene duration; the signature moment is the sample invoice totaling itself line-by-line on scroll into view (transform/opacity, once, disabled under reduced-motion). CTA opens a working email-capture form with inline validation, busy state, and success confirmation — not a `#` link.

## After: the crafted output (sketch)

- **Hero, left-aligned, offset grid.** Mono eyebrow: `INVOICING FOR SOLO DESIGNERS & DEVELOPERS`. Fraunces headline at `clamp(2.75rem, 6vw, 4.75rem)`, line-height 1.05: **"Send the invoice. Skip the spreadsheet."** Subhead (Inter, 18px, 60ch): "Bill clients in USD, EUR, or GBP from one page. Pick a client, add line items, send — the PDF, the reminder, and the paid stamp are handled." One primary CTA, solid signal orange: **"Start 14-day trial"** + quiet text link "See a sample invoice ↓". Friction line, true terms only: "$9/month after trial · Cancel in settings".
- **Sample invoice as the visual.** A ruled, ledger-style invoice specimen (HTML/CSS) sits right of the headline, slightly rotated −1deg at Boldness 4: mono line items, tabular figures, total **$2,400.00**, an orange "PAID" stamp that lands with a 280ms `--ease-out` settle when scrolled into view — the one signature motion moment. Caption: "Sample invoice — your logo and details go here."
- **Features as a ruled list, not icon cards.** Mono numerals 01/02/03, hairline dividers, specific proof lines:
  - `01 — Multi-currency without the math.` "Invoice in EUR, get paid to your USD account. Conversion shown on the invoice, locked at send time."
  - `02 — Reminders that don't sound like you begging.` "Polite follow-ups at 3, 7, and 14 days, in your words, from your email."
  - `03 — One file for your accountant.` "Export a year of invoices as a single CSV or PDF bundle, sorted by client."
- **No testimonials, no invented stats.** In their place, a plain section: "Built by a freelancer who billed in three currencies and got tired of the spreadsheet." — honest, specific, zero fabricated proof. (When real users exist, real quotes replace this.)
- **Pricing: one honest card.** "$9/month, flat. Unlimited invoices, unlimited clients." Single tier because that is the actual pricing; no fake three-tier theater. CTA: "Start 14-day trial".
- **Footer:** real links only (Sample invoice, Pricing, Contact email). No dead social icons.

**Layer 4 — Self-Audit Gate:** banned-word grep 0 hits ("Elevate/Seamless/cutting-edge" gone); contrast ink #1C1917 on paper #FAF7F2 = 15.9:1, orange CTA text white on #E4572E checked ≥4.5:1 at button size/weight; 375px layout stacks invoice below headline, no horizontal scroll; keyboard path + focus ring verified; reduced-motion removes stamp animation and stagger; form states (empty/invalid/busy/success) implemented.

```
Dials: Minimalism 4 · Motion Intensity 3 · Visual Boldness 4
Concept: A ledger book for people who hate bookkeeping — ruled lines, serif numerals, signal-orange accent.
Verified: banned-word grep, contrast, 375/768/1280px, keyboard + focus, reduced-motion, form states.
Known limits: invoice visual is a labeled sample specimen, not a product screenshot; trial form captures email only — account creation not wired.
```

## What changed and why

| Slop default | Temper decision | Rule |
|---|---|---|
| Purple gradient hero | Paper field + ink + one orange accent (60-30-10) | Module 02, ban #1 |
| "Elevate your invoicing experience" | "Send the invoice. Skip the spreadsheet." | Module 05, banned list + specific outcome |
| Icon-circle feature cards | Ruled numbered list with specific proof | Module 02, ban #4 |
| Invented testimonials/stats | Honest builder note; no numbers | Module 02, ban #8 |
| `transition: all .3s ease` | Named curve, duration bands, stagger cap | Module 03 |
| Dead `#` buttons | Working capture form with states | Module 04 |
