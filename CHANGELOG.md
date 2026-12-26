# Changelog

All notable changes to Temper are listed here. Versions follow semantic versioning: rule changes that alter agent behavior bump the minor version; wording fixes bump the patch version.

## 1.3.0

Progressive disclosure, single source of truth, IDE integration, judge rubric, visual-proof scaffolding.

### Added

- **Routing Table** at the top of `SKILL.md`: task type → modules to load/skip (copy-only skips 03+04, motion-only loads 03+06, Audit/Retheme loads all, RTL adds 02+05). Module 06 always last; modular agents never load all modules by default.
- **Token Budget** table in README: approximate tokens per file (chars ÷ 4) for `SKILL.md` and each module, with typical routed-load totals.
- **Single source of truth:** `modules/` is canonical. `scripts/build-skill.mjs` (Node built-ins only, zero dependencies) deterministically compiles `SKILL.md` from modules 01–06 plus frontmatter, header, and routing table. `.github/workflows/sync-skill.yml` rebuilds and commits `SKILL.md` on pushes touching `modules/**` or `scripts/**`. Distributed skill stays 100% pure Markdown.
- **IDE integration:** `.cursor/rules/temper.mdc` (description, frontend/UI/copy globs, `alwaysApply: false`, routing workflow) plus ready-to-copy `CLAUDE.md` and `AGENTS.md` blocks with conditional module loading in README and QUICKSTART.
- **Eval rubric and results:** `evals/rubric.md` (5 criteria matching the Self-Audit Gate, PASS/FAIL + anchored 1–5 scale, automatic-fail triggers, LLM-as-a-Judge prompt, human scoring notes) superseding the 0–2 scale in `evals/README.md`; `evals/results.md` Raw vs Temper results template across the 5 prompts and Claude/Gemini/GPT agent families, linked from README.
- **Visual proof scaffolding:** Before/After section in README with pending-screenshot layout and commented image lines; `assets/README.md` capture checklist with exact filenames, dimensions, source prompts, and capture settings. No staged or fake proof.

### Changed

- **Code-level RTL enforcement** (modules 02 + 04): Tailwind logical utilities required (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`), physical layout utilities banned (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left/right`), with an audit grep agents run before delivery. Module 04 gains an RTL-capable surfaces section for tools/dashboards.
- **Motion performance** (module 03): layout-triggering property animation banned by name (`width`, `height`, `top`, `left`, `right`, `bottom`, `margin`, `padding`, `font-size`, `border-width`), `transition: all` banned, GPU-composited `transform`/`opacity` required, audit grep added. `prefers-reduced-motion` remains mandatory.
- **Operating rules** moved from the hand-maintained master into module 06 so generated `SKILL.md` loses nothing; version bumped to `1.3.0` inside frontmatter `metadata` (agentskills.io top-level keys unchanged).

### Unchanged

- The 4-layer structure, hard bans, Taste Dials, Quick Modes, and self-audit gate. No rule was removed or softened in this release.

## 1.2.0

Renamed from Day0 Craft OS to **Temper** before public release: skill `name: temper`, wake phrase **"Boot Temper."** (also "temper mode on"). Repository: [github.com/Lockedindev0/Temper](https://github.com/Lockedindev0/Temper). No rule changed in the rename.

Spec compliance, existing-product mode, and a benchmark suite.

### Added

- **agentskills.io spec compliance** — `SKILL.md` frontmatter now uses only the specified top-level keys (`name`, `description`, `license`, `metadata`); version moved inside `metadata` as `version: "1.2.0"`, `license: MIT` added at top level. Description tightened with an explicit **DO NOT USE FOR** boundary (pure backend logic, database migrations, DevOps/infrastructure, API plumbing, unit tests with no UI, motion, or user-facing copy) so agents do not over-trigger during routine engineering tasks.
- **One-line install** — `npx skills add Lockedindev0/Temper` documented in README and QUICKSTART for IDE/CLI agents, alongside the 30-second copy-paste path for Meta Muse, Grok bots, and chat agents. The installer is optional, for agents that support skills.sh; the skill itself keeps zero runtime dependencies.
- **4th Quick Mode: Audit / Retheme** — for existing websites, apps, and dashboards: inspect stack, layout, and design tokens first; never break business logic, data flows, routing, or working state; refactor hierarchy, typography, color tokens, motion curves, microcopy, and missing UI states incrementally; deliver a 5-Point PASS/FAIL Audit Summary mapped to Layer 4 plus the exact fixes applied. Dials inherited from the existing product unless the user redirects. Synced across `SKILL.md`, module 01, module 06, and README.
- **Benchmark suite (`evals/`)** — zero-dependency Markdown A/B evals: `evals/README.md` (raw agent vs Temper-booted agent, 5-point rubric scored 0–2 per Layer 4 check, automatic-fail cap, recording template, honesty rules) and `evals/prompts.md` (5 copy-pasteable prompts — editorial landing page, interactive dashboard/tool, Persian RTL page, audit/retheme of existing UI, human copywriting — each with concrete pass criteria and automatic fail triggers).

### Unchanged

- The 4-layer structure, hard bans, Taste Dials, and self-audit gate. No rule was removed or softened in this release.

## 1.1.0

The taste-system release: from anti-slop enforcement to positive direction.

### Added

- **Reference Extraction Protocol** (Layer 1) — extract only grammar from a reference: spatial rhythm, type scale ratio + display character, motion signature, color temperature + accent role. Never clone content, logo, imagery, or exact composition. Extraction stated in 1–2 lines before building.
- **Positive Craft Moves** (Layer 2, after Hard bans) — required good moves, not just prohibitions: one strong focal point per view, intentional asymmetry, type as image at Boldness ≥ 4, one signature motion per important view, empty states that teach, whitespace as structure.
- **Quick Modes** (Layer 1) — Landing (Minimalism 3–4 · Motion 3–4 · Boldness 4–5), Tool/Dashboard (2–3 · 1–2 · 2), Copy-only (Layer 2 + copy rules + human audit, no full delivery note). Mode chosen from task type and announced in one line when unspecified.
- **Competitor-logo audit question** (Layer 4) — "If we swapped in a competitor's logo, would this design still feel correct?" If yes, it is too generic; fix before delivery.
- **Packaging for public release** — rewritten README, new QUICKSTART.md, CHANGELOG.md, and CONTRIBUTING.md. Explicit support stated for Meta Muse, Grok bots, Claude Code, Cursor, Codex, and any agent that accepts Markdown system prompts or skills.

### Changed

- **"Just build it" strengthened** — mandatory opinionated template: `Building with: [dials] — [one-line concept] · [signature move]`. No concept and no signature move means no point of view; rewrite before building.
- **Persian/RTL typography upgraded** — distinctive display faces (Peyda, Rokh, Kalameh, Morabba, Ravi, or custom/foundry Persian faces) paired with a clean body face (IBM Plex Sans Arabic or equivalent) as mandatory structure. Overused defaults (Vazirmatn, IRANSans, Yekan, Lalezar) are generic fallbacks only, never the primary brand/display choice. Tracking on connected scripts must be 0; explicit digit system (Persian ۱۲۳ or Latin 123) kept consistent; body line-height 1.8–2.0 strictly enforced; logical properties mandatory.
- **Delivery note made human** — the 4 lines stay; a fifth is added: `Why this direction: [one strong sentence of point of view]`. Pure copywriting and short text-only deliverables omit the full note so the text copy-pastes cleanly.
- **Motion section typo fixed** — hover rule now reads `translateY(-1px)` to `translateY(-2px)`.

### Unchanged

- The 4-layer structure, hard bans, Taste Dials, and self-audit gate. No rule was removed or softened in this release.

## 1.0.0

Initial release: single-file master `SKILL.md`, six modules (interrogation and dials, UI taste and anti-slop, motion craft, app and tool engineering, human copywriting, self-audit gate), two before/after examples, MIT license. Zero-dependency Markdown.
