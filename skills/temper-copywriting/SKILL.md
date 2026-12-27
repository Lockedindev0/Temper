---
name: temper-copywriting
description: "Writes human, concrete copy and bans cliches: headlines, CTAs, microcopy, error messages, multilingual and Persian/RTL copy. Use for landing copy, product copy, marketing text, or rewriting generic AI-sounding text into plain human words."
license: MIT
metadata:
  version: "1.5.0"
---

<!-- Generated from modules/ by scripts/build-skill.mjs — edit modules/, not this file. -->

# Temper — Human Copywriting

**When to load:** Load whenever words ship; skip only when copy is out of scope. Siblings: temper-ui-taste, temper-interrogation; temper-audit always last.

---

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

## Tone dials (from `temper-interrogation`)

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
- **Persian standard:** plain, human, spoken-natural where the brand allows; concrete details stated plainly; no translated-from-English structure, no cliché filler, no corporate register for consumer products. Formal «شما» vs informal «تو» is a brand decision — pick one per product and stay consistent. Numbers/dates follow the digit-system decision in `temper-ui-taste`.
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
