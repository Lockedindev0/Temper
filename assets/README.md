# Assets — Visual Proof Checklist

Screenshots and the motion demo for the README Before/After section. Capture from real eval runs ([`../evals/prompts.md`](../evals/prompts.md)) — same prompt, Raw Agent vs. Temper-booted Agent, no retouching beyond cropping. Drop files in this folder with the exact names below, then uncomment the matching image lines in the root README.

## Files to capture

| File | Source prompt | Dimensions | Notes |
|---|---|---|---|
| `before-landing.png` | Prompt 1, Run A (raw) | 1440×900 viewport, device scale 2 (2880×1800 px) | Above the fold only, full hero visible |
| `after-landing.png` | Prompt 1, Run B (Temper) | 1440×900 viewport, device scale 2 (2880×1800 px) | Same viewport and crop as before |
| `before-dashboard.png` | Prompt 2, Run A (raw) | 1440×900 viewport, device scale 2 (2880×1800 px) | Main data surface, populated state |
| `after-dashboard.png` | Prompt 2, Run B (Temper) | 1440×900 viewport, device scale 2 (2880×1800 px) | Same surface and data as before |
| `motion-demo.gif` | Prompt 1 or 2, Run B (Temper) | 1200×750, 6–10s, ≤ 5 MB, 24–30 fps | One signature moment: hero reveal or dashboard state change. No cuts, no speed ramps |

Optional, same settings: `before-rtl.png` / `after-rtl.png` from Prompt 3 at 1440×900, device scale 2.

## Capture settings

- Same agent, same prompt, fresh sessions for Raw and Temper runs (protocol: [`../evals/README.md`](../evals/README.md)).
- Browser chrome hidden; page at 100% zoom; scroll position identical between before/after.
- PNG, sRGB. Compress losslessly; keep each file ≤ 1.5 MB for README load time.
- GIF: record at device scale 1, trim to the motion itself plus 0.5s settle, loop cleanly.
- Record agent, date, dials, and Temper version in [`../evals/results.md`](../evals/results.md) for every captured run. A screenshot without its run record is marketing, not proof.
- Never stage a weaker Raw output or a stronger Temper output than the scored run produced.
