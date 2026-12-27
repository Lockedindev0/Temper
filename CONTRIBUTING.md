# Contributing

Temper is a small, strict skill. Contributions are welcome under four non-negotiable rules:

1. **Do not soften the bans or the dials.** Hard bans stay hard. Dial levels keep concrete meanings. A change that makes the skill more permissive needs a stronger reason than convenience.
2. **Keep the 4-layer structure.** Rapid Interrogation → Core Taste & Anti-Slop Engine → Motion Craft & Tool Engineering → Mandatory Self-Audit Gate. New rules go inside a layer; no new layers, no reordering.
3. **Keep the distributed skill zero-dependency Markdown.** No runtime CLIs, no API keys, no network calls. If an agent cannot use it by reading a file, it does not belong here. The one exception is repo tooling that never ships to the agent: `scripts/build-skill.mjs` (Node built-ins only) and its GitHub Action.
4. **`modules/` is the single source of truth.** Root `SKILL.md` and every `skills/*/SKILL.md` (standard Agent Skills format: `temper` orchestrator + six `temper-*` skills) are generated from `modules/01`–`06` by `scripts/build-skill.mjs`; per-skill frontmatter and intros live in that script's skill config. Never hand-edit generated `SKILL.md` files. Edit the module (or the skill config), run `node scripts/build-skill.mjs`, commit everything it regenerates. The `sync-skill` GitHub Action rebuilds and commits generated files on pushes touching `modules/**` or `scripts/**`, but a pull request that arrives already synced is the standard. The version lives in `package.json` (repo tooling only, zero dependencies) — bump it there; the build script reads it into the frontmatter.

## Writing rules

- Precise, imperative English. Concrete values and constraints over adjectives. "Make it modern" is not a rule; "section padding ≥64px, one accent, 60-30-10" is.
- Always say **agent**, never "model". This skill is given to an agent so the agent levels up.
- No invented proof: no fake stats, testimonials, adoption numbers, or benchmarks — in the skill, the docs, or your pull request.
- New bans need a "do instead". New craft moves need a test an agent can run on its own output.

## Pull requests

- One change per pull request, with the before/after stated plainly.
- Say which modules changed and confirm `node scripts/build-skill.mjs` was run and `node scripts/build-skill.mjs --check` passes (second build produces no diff; `--check` covers root `SKILL.md` and all `skills/*/SKILL.md`, exiting non-zero if any is stale).
- Add a CHANGELOG entry under the next version.
- Examples must be concrete: named fonts, real hex values, named easing, real copy. No filler text.

## Evaluations

Independent eval results are a contribution, not a favor. Follow [`evals/METHOD.md`](evals/METHOD.md): fresh sessions, identical prompts, anonymized outputs, blind judging with [`evals/rubric.md`](evals/rubric.md). Add rows to [`evals/results.md`](evals/results.md) and archive full outputs under `evals/runs/`. State method deviations plainly. Results where Temper loses are welcome — read [`evals/LIMITATIONS.md`](evals/LIMITATIONS.md) for why the current scores need independent company.

## Translations

README ships in 8 languages (`README.md` plus `README.fa.md`, `README.zh-CN.md`, `README.ar.md`, `README.es.md`, `README.tr.md`, `README.ru.md`, `README.ja.md`). A pull request that changes README structure, claims, numbers, or links must update all translations in the same change — or say explicitly which ones it leaves stale and why. Code blocks, commands, paths, and the wake phrase stay byte-identical across languages. Honesty caveats (evaluation limits, context warning, Known Limitations) are part of the content, not decoration: never drop them in translation.

## Issues

Report where an agent followed the skill and still shipped slop: the prompt, the dials, the output, and which rule failed to catch it. That is the most useful contribution there is.

`README.md` is the canonical English source. When a major section changes there, update the localized `README.*.md` files in the same change, or declare them stale in the PR.
