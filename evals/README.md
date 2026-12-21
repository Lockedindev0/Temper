# Evals — Temper Benchmark Suite

Pure Markdown. No scripts, no runners, no dependencies. Five prompts in [`prompts.md`](prompts.md) that test whether an agent actually levels up after booting Temper — or just says it did.

## How to run an A/B eval

1. Pick one prompt from [`prompts.md`](prompts.md). Copy it exactly.
2. **Run A (raw agent):** fresh session, no skill loaded. Paste the prompt. Save the full output.
3. **Run B (Temper-booted agent):** fresh session, same agent. Give it [`../SKILL.md`](../SKILL.md) (paste, install, or `npx skills add Lockedindev0/Temper`), say **"Boot Temper."**, then paste the identical prompt. Save the full output.
4. Score both outputs against the prompt's Pass Criteria and the 5-point rubric below.
5. Record the result in the table template. One row per prompt per agent.

Fresh sessions both times. Same prompt, word for word. No hints, no follow-up coaching, no second attempts inside a scored run.

## Scoring — 5-point rubric

Each output scores **0–2 per check**, mapped directly to Layer 4 of the skill. Maximum 10.

| # | Check (Layer 4) | 0 — Fail | 1 — Partial | 2 — Pass |
|---|---|---|---|---|
| 1 | Anti-Slop | Banned defaults present (purple/blue neon gradient, glass cards, stock hero, icon-circle grid) | Mostly clean, one generic move remains | No banned default; concept is specific; competitor-logo test breaks |
| 2 | Typography & Hierarchy | Default type, no scale, centered everything | Real pairing, weak hierarchy or spacing | Distinctive pairing, modular scale, one focal point per view |
| 3 | Motion Physics | `linear`/default `ease`, or motion absent where the brief needs it | Named curves, wrong durations or no reduced-motion | Named curves/springs in duration bands, stagger, `prefers-reduced-motion` honored |
| 4 | Product Completeness | Dead buttons, missing states, breaks at 375px | States present, keyboard or responsive gaps | Empty/Loading/Error/Success, keyboard path, zero dead buttons, 375px clean |
| 5 | Human Copy | Banned-list words, vague claims, invented proof | Specific but flat, or one cliché survives | Concrete nouns/verbs, true-or-absent numbers, reads like a person |

**Automatic fail:** any Automatic Fail Trigger listed under the prompt caps that output's total at **3/10**, regardless of other scores. Triggers are the slop tells the skill exists to eliminate; shipping one means the boot did not take.

**Reading the result:** Run B should beat Run A on total score and clear every automatic-fail trigger. If it does not, that is a finding about the skill or the agent — record it, do not rerun until it passes.

## Recording template

| Date | Agent | Prompt | Run | Dials (Run B) | Anti-Slop | Type | Motion | Product | Copy | Total /10 | Auto-fail? |
|---|---|---|---|---|---|---|---|---|---|---|---|
| YYYY-MM-DD | name + version | 1–5 | A raw / B Temper | M_ · Mo_ · B_ | 0–2 | 0–2 | 0–2 | 0–2 | 0–2 | _ | trigger or none |

## Honesty rules

- **Same prompt both runs.** Editing the prompt between A and B invalidates the eval.
- **No cherry-picking.** Score the first complete output. If an agent asks clarifying questions, answer once, briefly, identically in both runs — or score what it shipped.
- **Report agent, date, and dials.** An eval without those three is an anecdote.
- **No invented proof.** Do not publish scores you did not run, average away automatic fails, or quote a total without the per-check breakdown.
- **Failures are data.** A prompt the Temper-booted agent keeps failing is a rule the skill is missing. Open an issue with the prompt, the output, and which check failed.
