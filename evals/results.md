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
|  | Claude — | 1 Editorial Landing | A raw | — |  |  |  |  |  |  |  |  |  |
|  | Claude — | 1 Editorial Landing | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | Gemini — | 1 Editorial Landing | A raw | — |  |  |  |  |  |  |  |  |  |
|  | Gemini — | 1 Editorial Landing | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | GPT — | 1 Editorial Landing | A raw | — |  |  |  |  |  |  |  |  |  |
|  | GPT — | 1 Editorial Landing | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | Claude — | 2 Dashboard / Tool | A raw | — |  |  |  |  |  |  |  |  |  |
|  | Claude — | 2 Dashboard / Tool | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | Gemini — | 2 Dashboard / Tool | A raw | — |  |  |  |  |  |  |  |  |  |
|  | Gemini — | 2 Dashboard / Tool | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | GPT — | 2 Dashboard / Tool | A raw | — |  |  |  |  |  |  |  |  |  |
|  | GPT — | 2 Dashboard / Tool | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | Claude — | 3 Persian RTL Page | A raw | — |  |  |  |  |  |  |  |  |  |
|  | Claude — | 3 Persian RTL Page | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | Gemini — | 3 Persian RTL Page | A raw | — |  |  |  |  |  |  |  |  |  |
|  | Gemini — | 3 Persian RTL Page | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | GPT — | 3 Persian RTL Page | A raw | — |  |  |  |  |  |  |  |  |  |
|  | GPT — | 3 Persian RTL Page | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | Claude — | 4 Audit / Retheme | A raw | — |  |  |  |  |  |  |  |  |  |
|  | Claude — | 4 Audit / Retheme | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | Gemini — | 4 Audit / Retheme | A raw | — |  |  |  |  |  |  |  |  |  |
|  | Gemini — | 4 Audit / Retheme | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | GPT — | 4 Audit / Retheme | A raw | — |  |  |  |  |  |  |  |  |  |
|  | GPT — | 4 Audit / Retheme | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | Claude — | 5 Human Copywriting | A raw | — |  |  |  |  |  |  |  |  |  |
|  | Claude — | 5 Human Copywriting | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | Gemini — | 5 Human Copywriting | A raw | — |  |  |  |  |  |  |  |  |  |
|  | Gemini — | 5 Human Copywriting | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |
|  | GPT — | 5 Human Copywriting | A raw | — |  |  |  |  |  |  |  |  |  |
|  | GPT — | 5 Human Copywriting | B Temper | M_ · Mo_ · B_ |  |  |  |  |  |  |  |  |  |

Add rows for other agent families (Meta Muse, Grok bots, Cursor, Codex) in the same format. Temper version under test belongs in the Output link note or the commit that adds the row.
