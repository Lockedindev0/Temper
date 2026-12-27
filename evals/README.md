# Evals — Temper Benchmark Suite

Pure Markdown. No scripts, no runners, no dependencies. Five prompts in [`prompts.md`](prompts.md) that test whether an agent actually levels up after booting Temper — or just says it did.

**Status, honestly:** the only scored run so far is a single-agent, unblinded self-eval. Read [`LIMITATIONS.md`](LIMITATIONS.md) before quoting any score. For evidence that means more, run the independent, multi-agent, blind-judged protocol in [`METHOD.md`](METHOD.md) and contribute the results.

## How to run an A/B eval

1. Pick one prompt from [`prompts.md`](prompts.md). Copy it exactly.
2. **Run A (raw agent):** fresh session, no skill loaded. Paste the prompt. Save the full output.
3. **Run B (Temper-booted agent):** fresh session, same agent. Give it [`../SKILL.md`](../SKILL.md) (paste, install, or `npx skills add Lockedindev0/Temper`), say **"Boot Temper."**, then paste the identical prompt. Save the full output.
4. Score both outputs against the prompt's Pass Criteria and [`rubric.md`](rubric.md).
5. Record the result in [`results.md`](results.md). One row per prompt per agent per run.

Fresh sessions both times. Same prompt, word for word. No hints, no follow-up coaching, no second attempts inside a scored run.

## Scoring

Score both outputs with [`rubric.md`](rubric.md): five criteria mapped to Layer 4 (Anti-Slop, Typography & Hierarchy, Motion Physics, Product Completeness, Human Copy), 1–5 each with anchored descriptors, PASS/FAIL verdicts, automatic-fail triggers capping the total at 8/25, and a copy-pasteable LLM-as-a-Judge prompt. Blind the runs where possible.

The rubric supersedes the 0–2 scale this file used before v1.3.0. Conversion for old records: 0 → 1, 1 → 3, 2 → 5. Never mix scales in one table.

**Reading the result:** Run B should beat Run A on total score and clear every automatic-fail trigger. If it does not, that is a finding about the skill or the agent — record it, do not rerun until it passes.

## Recording

Record every run in [`results.md`](results.md) — one row per prompt per agent per run, with agent version, date, dials, per-criterion scores, verdict, automatic-fail trigger, and a link to the full output.

## Honesty rules

- **Same prompt both runs.** Editing the prompt between A and B invalidates the eval.
- **No cherry-picking.** Score the first complete output. If an agent asks clarifying questions, answer once, briefly, identically in both runs — or score what it shipped.
- **Report agent, date, and dials.** An eval without those three is an anecdote.
- **No invented proof.** Do not publish scores you did not run, average away automatic fails, or quote a total without the per-check breakdown.
- **Failures are data.** A prompt the Temper-booted agent keeps failing is a rule the skill is missing. Open an issue with the prompt, the output, and which check failed.
