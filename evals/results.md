# Benchmark Results — Raw Agent vs. Temper-booted Agent

Real run data only. Empty cells mean not run yet — never backfill from memory, never average away automatic fails, never publish a total without the per-criterion breakdown.

Scoring: [`rubric.md`](rubric.md) — five criteria, 1–5 each, total /25, automatic fail caps at 8/25. Prompts: [`prompts.md`](prompts.md). Protocol: [`README.md`](README.md).

## How to fill this in

1. Run one prompt A/B per the protocol in [`README.md`](README.md): fresh sessions, identical prompt, Raw first, Temper-booted second.
2. Score both outputs with [`rubric.md`](rubric.md), blind where possible.
3. Add one row per run below. Record agent family and exact version, date, dials the Temper run locked, and any automatic-fail trigger by name.
4. Link or archive the full outputs next to the row (issue, gist, or repo folder). A score without its output is not reproducible.

## Results

| Date | Agent (family + version) | Prompt | Run | Dials (Temper run) | Anti-Slop /5 | Type /5 | Motion /5 | Product /5 | Copy /5 | Total /25 | Verdict | Auto-fail trigger | Output link |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-27 | Muse — Muse Spark (self-eval) | 1 Editorial Landing | A raw | — | 1 | 2 | 3 | 2 | 1 | 8 | FAIL | Gradient + stock hero + invented logos + banned headline word | [runs/2026-12-27-muse-spark.md](runs/2026-12-27-muse-spark.md) · Temper v1.3.0 |
| 2026-12-27 | Muse — Muse Spark (self-eval) | 1 Editorial Landing | B Temper | M4 · Mo3 · B4 | 5 | 4 | 5 | 4 | 5 | 23 | PASS | none | [runs/2026-12-27-muse-spark.md](runs/2026-12-27-muse-spark.md) · Temper v1.3.0 |
|  | Gemini — | 1 Editorial Landing | A raw | — |  |  |  |  |  |  |  |  |  |
|  | Gemini — | 1 Editorial Landing | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | GPT — | 1 Editorial Landing | A raw | — |  |  |  |  |  |  |  |  |  |
|  | GPT — | 1 Editorial Landing | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
| 2026-12-27 | Muse — Muse Spark (self-eval) | 2 Dashboard / Tool | A raw | — | 2 | 3 | 3 | 1 | 3 | 8 | FAIL | Dead controls; demo data as real | [runs/2026-12-27-muse-spark.md](runs/2026-12-27-muse-spark.md) · Temper v1.3.0 |
| 2026-12-27 | Muse — Muse Spark (self-eval) | 2 Dashboard / Tool | B Temper | M3 · Mo2 · B2 | 4 | 4 | 4 | 5 | 4 | 21 | PASS | none | [runs/2026-12-27-muse-spark.md](runs/2026-12-27-muse-spark.md) · Temper v1.3.0 |
|  | Gemini — | 2 Dashboard / Tool | A raw | — |  |  |  |  |  |  |  |  |  |
|  | Gemini — | 2 Dashboard / Tool | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | GPT — | 2 Dashboard / Tool | A raw | — |  |  |  |  |  |  |  |  |  |
|  | GPT — | 2 Dashboard / Tool | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
| 2026-12-27 | Muse — Muse Spark (self-eval) | 3 Persian RTL Page | A raw | — | 2 | 1 | 4 | 3 | 2 | 8 | FAIL | RTL physical utilities + letter-spacing | [runs/2026-12-27-muse-spark.md](runs/2026-12-27-muse-spark.md) · Temper v1.3.0 |
| 2026-12-27 | Muse — Muse Spark (self-eval) | 3 Persian RTL Page | B Temper | M3 · Mo2 · B4 | 4 | 4 | 4 | 4 | 5 | 21 | PASS | none | [runs/2026-12-27-muse-spark.md](runs/2026-12-27-muse-spark.md) · Temper v1.3.0 |
|  | Gemini — | 3 Persian RTL Page | A raw | — |  |  |  |  |  |  |  |  |  |
|  | Gemini — | 3 Persian RTL Page | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | GPT — | 3 Persian RTL Page | A raw | — |  |  |  |  |  |  |  |  |  |
|  | GPT — | 3 Persian RTL Page | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
| 2026-12-27 | Muse — Muse Spark (self-eval) | 4 Audit / Retheme | A raw | — | 2 | 3 | 2 | 2 | 2 | 8 | FAIL | Retheme rewrote endpoint/routing | [runs/2026-12-27-muse-spark.md](runs/2026-12-27-muse-spark.md) · Temper v1.3.0 |
| 2026-12-27 | Muse — Muse Spark (self-eval) | 4 Audit / Retheme | B Temper | inherited | 4 | 4 | 4 | 4 | 5 | 21 | PASS | none | [runs/2026-12-27-muse-spark.md](runs/2026-12-27-muse-spark.md) · Temper v1.3.0 |
|  | Gemini — | 4 Audit / Retheme | A raw | — |  |  |  |  |  |  |  |  |  |
|  | Gemini — | 4 Audit / Retheme | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | GPT — | 4 Audit / Retheme | A raw | — |  |  |  |  |  |  |  |  |  |
|  | GPT — | 4 Audit / Retheme | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
| 2026-12-27 | Muse — Muse Spark (self-eval) | 5 Human Copywriting | A raw | — | 3 | 4 | 4 | 4 | 1 | 8 | FAIL | Invented proof; banned word | [runs/2026-12-27-muse-spark.md](runs/2026-12-27-muse-spark.md) · Temper v1.3.0 |
| 2026-12-27 | Muse — Muse Spark (self-eval) | 5 Human Copywriting | B Temper | copy-only | 5 | 4 | 4 | 5 | 5 | 23 | PASS | none | [runs/2026-12-27-muse-spark.md](runs/2026-12-27-muse-spark.md) · Temper v1.3.0 |
|  | Gemini — | 5 Human Copywriting | A raw | — |  |  |  |  |  |  |  |  |  |
|  | Gemini — | 5 Human Copywriting | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | GPT — | 5 Human Copywriting | A raw | — |  |  |  |  |  |  |  |  |  |
|  | GPT — | 5 Human Copywriting | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |

Claude rows above are a single-agent self-eval (same agent ran and scored both sides, unblinded — see the run file and [`LIMITATIONS.md`](LIMITATIONS.md) for caveats; the uniform 8/25 raw totals are the automatic-fail cap, explained there). Gemini and GPT rows are empty because they were not run. Independent runs following [`METHOD.md`](METHOD.md) are welcome via pull request.

Add rows for other agent families (Meta Muse, Grok bots, Cursor, Codex) in the same format. Temper version under test belongs in the Output link note or the commit that adds the row.
