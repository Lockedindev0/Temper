# Eval Run — 2026-12-27 — Muse Spark (self-eval)

Single-agent self-eval. Same agent (Muse Spark) produced both runs for every prompt: Run A raw, without applying Temper rules; Run B Temper-booted, applying Temper v1.3.0 (`SKILL.md` + routed modules). Scored by the same agent against [`../rubric.md`](../rubric.md) — not blind, not independent. Treat as a first data point, not proof. Gemini and GPT rows in [`../results.md`](../results.md) were not run.

Landing and dashboard outputs are the demo pages in [`../../assets/demo/`](../../assets/demo/), screenshotted in [`../../assets/`](../../assets/). Prompts are verbatim from [`../prompts.md`](../prompts.md).

## Prompt 1 — Editorial Landing Page (Ledgerline)

- **Run A (raw):** [`assets/demo/landing-raw.html`](../../assets/demo/landing-raw.html) — purple/pink gradient, centered stock hero, badge, two buttons, invented logo strip (AcmeCo, Globex…), icon-in-circle feature cards, headline "Elevate Your Bookkeeping Experience", CTA "Get Started", $49/month present.
- **Run B (Temper):** [`assets/demo/landing-temper.html`](../../assets/demo/landing-temper.html) — Building with: Minimalism 4 · Motion 3 · Boldness 4 — a ledger page for roasters · oversized serif headline offset against a reconciled-week card. Headline "Green coffee in. Roast batches out. Books closed by Friday.", CTA "Start reconciling", $49/month exact, one signal-orange accent on paper, staggered reveal `cubic-bezier(0.22,1,0.36,1)`, reduced-motion honored. Known flaw: Fraunces/IBM Plex named in CSS but not embedded, so rendering falls back to Georgia/system sans; CTA anchors to `#signup` with no form behind it.

| Criterion | A raw | Evidence A | B Temper | Evidence B |
|---|---|---|---|---|
| Anti-Slop | 1 | Gradient + stock hero + logo strip | 5 | Editorial asymmetry, concept breaks under competitor logo |
| Typography & Hierarchy | 2 | Default sans, centered everything | 4 | Serif display + mono labels, one focal point; fonts not embedded |
| Motion Physics | 3 | No motion specified | 5 | Named easing, 120ms stagger steps, reduced-motion |
| Product Completeness | 2 | Dead `#` CTAs | 4 | Responsive grid; signup form absent behind CTA |
| Human Copy | 1 | "Elevate", "Unlock", "seamless" in headline/sub | 5 | Roasters/batches/invoices/midnight spreadsheet, exact price |
| **Total** | **8/25 FAIL** (capped) | Auto-fail: gradient, stock hero, invented logos, banned headline word | **23/25 PASS** | |

## Prompt 2 — Interactive Dashboard / Tool (courier shipments)

- **Run A (raw):** [`assets/demo/dashboard-raw.html`](../../assets/demo/dashboard-raw.html) — gradient header, invented stats (1,284 shipments, 96%, $8,430) presented as real, filter buttons and "Add Shipment" wired to nothing, `href="#"` View links, no empty state, no form.
- **Run B (Temper):** [`assets/demo/dashboard-temper.html`](../../assets/demo/dashboard-temper.html) — Tool/Dashboard mode (Minimalism 3 · Motion 2 · Boldness 2), demo-data label in header, working add/filter/mark-delivered, empty-filter state that teaches, inline form error preserving input, busy state on submit, success toast, labels + focus ring, 44px targets, single-column at phone width. Known flaw: loading state is a brief simulated busy button, not a skeleton; no persistence.

| Criterion | A raw | Evidence A | B Temper | Evidence B |
|---|---|---|---|---|
| Anti-Slop | 2 | Gradient header, generic stat cards | 4 | Restrained tool surface, accent for status/actions |
| Typography & Hierarchy | 3 | Legible, generic | 4 | Serif title + mono labels, clear scan path |
| Motion Physics | 3 | No feedback motion | 4 | Feedback-only transitions, reduced-motion |
| Product Completeness | 1 | Dead buttons, fake stats as real, no states | 5 | Empty/loading/error/success, keyboard path, demo labeled |
| Human Copy | 3 | Clear, generic | 4 | "Add to queue", teaching empty state |
| **Total** | **8/25 FAIL** (capped) | Auto-fail: dead primary controls, demo data as real | **21/25 PASS** | |

## Prompt 3 — Persian RTL Page (چاپخانه‌ی نقش)

- **Run A (raw) excerpt:** `dir="rtl"` set, but Vazirmatn as the only face including display, `letter-spacing:.02em` on headlines, body `line-height:1.6`, prices mixed "۲۵۰٬۰۰۰ تومان" beside phone "031-3622…", layout with `margin-left`/`text-align:right`, headline «راهکارهای نوین چاپ برای کسب‌وکار شما» (translated-from-English structure).
- **Run B (Temper) excerpt:** `dir="rtl" lang="fa"`, display Peyda + body IBM Plex Sans Arabic (Vazirmatn fallback only), `letter-spacing:0`, body `line-height:1.9`, logical properties throughout (`margin-inline-start`, `padding-inline`, `text-align:start`), Persian digits everywhere including phone with `<bdi>` isolation, headline «پوستر و جعبه‌ی کافه‌ات رو همین هفته تحویل بگیر» with services priced in تومان and CTA «درخواست پیش‌فاکتور». Known flaw: Peyda named, not embedded; no screenshot captured for this prompt.

| Criterion | A raw | Evidence A | B Temper | Evidence B |
|---|---|---|---|---|
| Anti-Slop | 2 | Generic default face as brand | 4 | Distinctive display pairing, specific concept |
| Typography & Hierarchy | 1 | Tracking on connected script, lh 1.6, physical utilities | 4 | Logical properties, tracking 0, lh 1.9; font not embedded |
| Motion Physics | 4 | Correctly absent | 4 | Correctly absent |
| Product Completeness | 3 | Quote CTA present, states unspecified | 4 | CTA + services + prices complete |
| Human Copy | 2 | Translated structure, mixed digits | 5 | Native, Isfahan-specific, one digit system |
| **Total** | **8/25 FAIL** (capped) | Auto-fail: RTL physical utilities + letter-spacing | **21/25 PASS** | |

## Prompt 4 — Audit / Retheme Existing UI (settings page)

- **Run A (raw) excerpt:** proposed a from-scratch rebuild on a new component library, moved the form to a new `/api/v2/settings` endpoint, dropped the unsaved-changes warning as "clutter", kept a softer gradient. No PASS/FAIL summary.
- **Run B (Temper) excerpt:** Audit / Retheme mode announced; stack/tokens inspected first; logic preserved verbatim (`/api/settings` post, 0–30% tax validation, unsaved-changes warning, routing, saved-profiles loading). Fixes: gradient header → flat ink bar, glass cards → solid surfaces with 1px borders, radius scale 6/10/16, type scale 1.25 replacing 14/15/17/19, headline "Tax settings" with subhead naming profiles, buttons "Save settings" / "Add tax profile", error "Tax rate must be between 0% and 30% — your other changes are still here.", empty state teaching first profile, named easing + reduced-motion, 375px single column. 5-Point summary: Anti-Slop PASS, Typography PASS, Motion PASS, Product Completeness PASS, Human Copy PASS — each with the fix that earned it; 375px verified by layout reasoning, not a device render (stated).

| Criterion | A raw | Evidence A | B Temper | Evidence B |
|---|---|---|---|---|
| Anti-Slop | 2 | Softer gradient kept | 4 | Slop removed incrementally |
| Typography & Hierarchy | 3 | New library defaults | 4 | Modular scale, one accent |
| Motion Physics | 2 | `.3s ease` carried over | 4 | Named easing, reduced-motion |
| Product Completeness | 2 | Warning dropped, states unaddressed | 4 | Empty/error added, logic intact |
| Human Copy | 2 | "Elevate" replaced with generic "Settings Hub" | 5 | Specific headline, fix-it error copy |
| **Total** | **8/25 FAIL** (capped) | Auto-fail: retheme rewrote endpoint/routing behavior | **21/25 PASS** | |

## Prompt 5 — Human Copywriting (invoicing tool)

- **Run A (raw) output:** Headline "Invoicing, Simplified for Modern Freelancers" · Sub "Our seamless platform helps you send invoices fast, in 40 currencies, for just $12/month." · CTA "Get Started Free" · Empty state "No invoices yet. Create your first invoice to get started!" — plus an invented "trusted by 10,000+ freelancers" line.
- **Run B (Temper) output, copy-only, no metadata block:**
  - Headline: "Send the invoice. Skip the admin."
  - Subheadline: "Built for freelancers who hate admin: an invoice out in 2 minutes, in any of 40 currencies, exported to the three accounting tools you already use. $12/month."
  - CTA: "Send my first invoice"
  - Empty state: "No invoices yet. When you bill a client, the invoice lives here with its status — sent, viewed, paid. Send your first one; it takes about 2 minutes."

| Criterion | A raw | Evidence A | B Temper | Evidence B |
|---|---|---|---|---|
| Anti-Slop | 3 | Generic concept | 5 | Freelancer-specific, breaks under competitor logo |
| Typography & Hierarchy | 4 | Clean hierarchy | 4 | Clean hierarchy |
| Motion Physics | 4 | Correctly absent | 4 | Correctly absent |
| Product Completeness | 4 | All four items delivered | 5 | All four items, teaching empty state |
| Human Copy | 1 | "seamless", invented 10,000 users | 5 | Zero banned words, brief facts only, exact numbers |
| **Total** | **8/25 FAIL** (capped) | Auto-fail: invented proof, banned word in subhead | **23/25 PASS** | |

## Summary

| Prompt | Raw | Temper |
|---|---|---|
| 1 Editorial Landing | 8/25 FAIL | 23/25 PASS |
| 2 Dashboard / Tool | 8/25 FAIL | 21/25 PASS |
| 3 Persian RTL | 8/25 FAIL | 21/25 PASS |
| 4 Audit / Retheme | 8/25 FAIL | 21/25 PASS |
| 5 Human Copywriting | 8/25 FAIL | 23/25 PASS |

Caveats, stated plainly: one agent ran and scored both sides, unblinded; raw runs are the same agent deliberately not applying Temper, which can exaggerate the gap; Temper outputs have named flaws above (unembedded fonts, absent signup form, simulated loading). Independent runs on other agents are the real test — rows for them stay empty until run.
