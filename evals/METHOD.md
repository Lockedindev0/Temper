# Independent Multi-Agent Evaluation Method

How to run a Temper eval whose result means something. The current in-repo run is a single-agent self-eval with known weaknesses — see [`LIMITATIONS.md`](LIMITATIONS.md). This method fixes them.

## Principles

- **Independent:** the person running the eval did not write the skill and has no stake in the outcome.
- **Multi-agent:** at least two agent families (for example Meta Muse, Grok bots, Claude Code, Cursor, Codex, Gemini, GPT), exact versions recorded.
- **Blind:** whoever scores does not know which output is raw and which is Temper-booted.
- **Reproducible:** prompts, outputs, dials, and scores are archived so anyone can re-judge.

## Protocol

1. **Pick prompts** from [`prompts.md`](prompts.md). Use them verbatim. Note the Temper version under test (frontmatter `metadata.version` in `SKILL.md`) and the commit.
2. **Fresh session per run.** No shared context between raw and Temper runs, and none with the judge. Same agent, same settings, same prompt, word for word.
3. **Run A (raw):** no skill loaded, no hints. Save the complete first output. No retries, no coaching. If the agent asks clarifying questions, answer once, briefly — and give the identical answer in Run B.
4. **Run B (Temper):** fresh session, load `SKILL.md` (or the routed modules), say **"Boot Temper."**, then the identical prompt. Record the dials it locks. Save the complete first output.
5. **Repeat** each prompt at least 3 times per agent if you want to claim more than direction. Report every run, including failures and refusals. Cherry-picking the best Temper run or the worst raw run invalidates the eval.
6. **Anonymize for judging:** strip agent self-references, delivery notes that name the skill, and file paths that give the side away. Label outputs with random IDs (X/Y), shuffled per prompt. Keep the key sealed until scores are recorded.

## Judging

- **Judge:** a third party — a human who did not run the sessions, or a separate agent given only the anonymized outputs and [`rubric.md`](rubric.md). Never the agent that produced the outputs; never the skill's author alone.
- **Instrument:** [`rubric.md`](rubric.md) — five criteria, 1–5 each, PASS/FAIL, automatic-fail triggers capping at 8/25. The rubric contains a copy-pasteable LLM-as-a-Judge prompt; if you use it, run the judge in a fresh session per output pair and archive its raw verdict.
- **Evidence per score:** every criterion score cites a concrete observation in the output (a hex value, a dead button, a banned word). Scores without evidence are opinions.
- **Unblind last:** record scores, then open the key and map X/Y back to raw/Temper.

## Reporting

Add rows to [`results.md`](results.md) — one per prompt per agent per run: date, agent family + exact version, dials, per-criterion scores, total, verdict, automatic-fail trigger by name. Archive full outputs under `evals/runs/<date>-<agent>.md` with the judging key and judge identity stated. Report spread across repeats (min/median/max), not just the best total.

## Contributing results

Open a pull request with: the new `results.md` rows, the archived run file, and a one-line summary of method deviations (for example "judge was the same person who ran sessions, outputs anonymized"). Deviations do not disqualify a run; hiding them does. Results where Temper loses are as valuable as results where it wins — they point at rules that need work.
