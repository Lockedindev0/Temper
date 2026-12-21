# Example 02 — Dashboard Tool: Before / After

How Temper transforms a generic dashboard request into a real product surface. Wake phrase: **"Boot Temper."**

## The generic prompt

> "Build me an analytics dashboard for my support team. Charts, stats cards, recent tickets table. Make it look professional."

## Before: the slop output (sketch)

What a raw agent typically ships from that prompt:

- Dark navy sidebar + white content, purple/blue gradient stat cards: "Total Tickets 12,847 ↑ 12.5%", "Satisfaction 98.2%", "Avg Response 1.4h" — all invented, presented as live.
- A rainbow line chart with no axis units, red/green series as the only distinction, legend instead of labels.
- "Recent Tickets" table with fake customer names, status pills in five colors, rows that do nothing when clicked.
- Search box that filters nothing. Date-range picker that changes nothing. Export button linked to `#`. Settings gear that opens an empty modal.
- No empty state (delete the fake data and the page is blank), no loading state, no error state. Table squeezed to 11px type on mobile with horizontal page scroll. Focus outline removed (`outline: none`) for "cleanliness". Hover scale 1.05 on stat cards, text blurring mid-animation.

It demos well for eight seconds and fails the first real use.

## Temper process

**Layer 1 — Rapid Interrogation.** Three questions:

1. Goal: "Who opens this daily, and what decision do they make from it — staffing, SLA risk, agent coaching?"
2. Reference: "Dense ops console or calm weekly summary? Any tool whose feel you like?"
3. Medium/constraints: "Real ticket data source connected, or demo data for now? Desktop-first or phones too?"

User answers: "Team leads, every morning, to spot SLA risk before standup. Dense ops console. No data source yet — demo data, but I want it to feel real. Desktop mostly, but leads check phones."

**Dials locked:** Minimalism 2 · Motion Intensity 2 · Visual Boldness 2 — compact grouped panels, feedback-only motion, accent reserved for actions and status. (Dense + loud motion would be unreadable; module 01 dial interactions.)

**Layer 2 — Art direction (before code):**

```
Concept: A flight recorder for support teams — mono timestamps,
  ink panels, one amber signal color, timelines instead of cards.
Type: Display Space Grotesk (600, section titles only) · Body Inter
  (14–16px UI) · Mono IBM Plex Mono (timestamps, IDs, tabular figures)
Color: Surface #F7F5F0 warm paper (60%) · Ink #1C1917 + warm grays
  (30%) · Amber #D97706 signal (10%, SLA risk + primary actions)
  Semantic: success #15803D · warning #B45309 · error #B91C1C,
  always paired with icon/text, never color alone.
Grid: Sidebar 240px → icon rail at 768px → top bar at 375px;
  content max-width none (tool), padding 24px · Radius 8/12 ·
  Flat bordered panels, shadow only on menus/modals.
Data honesty: "Demo data" badge in the header, sample ticket IDs
  prefixed DEMO-, footer note on what a real integration needs.
```

**Layer 3 — Engineering before decoration:** every widget gets Empty/Loading/Error/Success; search and filters actually filter the demo dataset; export downloads a real CSV of visible rows; ticket rows open a detail drawer; keyboard path end-to-end. Motion stays at feedback level: 160ms hover shifts, 240ms drawer slide with `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`, exits at 160ms.

## After: the crafted output (sketch)

- **Header:** "Support — SLA risk" (Space Grotesk 20px), mono date + "Updated 08:42" freshness stamp, amber **Demo data** badge, primary action "Export CSV" (actually exports visible rows), date-range control that re-filters the dataset and updates every widget.
- **Risk strip instead of vanity stat cards.** Three compact panels, tabular figures, each answering the morning decision:
  - `AT RISK (SLA < 2H)` — **7 tickets**, oldest waiting 1h 48m, amber left border + warning icon.
  - `FIRST RESPONSE, MEDIAN` — **38 min** today vs 44 min yesterday, with the sample size stated ("n=112").
  - `UNASSIGNED` — **3 tickets**, button "Assign oldest to me" that works on the demo dataset and confirms via toast.
- **Chart with units and direct labels.** Tickets opened vs resolved by hour, two series (ink + amber, distinguishable without color vision via solid vs dashed line), y-axis labeled "tickets/hour", zero baseline, tap/hover tooltip with exact values, empty state when the range has no data: "No tickets in this range. Widen the dates or clear filters." [Clear filters]
- **Tickets table that behaves like a tool.** Columns: ID (mono, `DEMO-1042`), Subject, Requester, Waiting (tabular, sorted descending by default with visible sort arrow), SLA (icon + text: "At risk", "On track", "Breached"), Assignee. Search filters live (200ms debounce, result count announced via `aria-live`), status filter chips with active count + clear-all, row click/Enter opens detail drawer (focus trapped, Esc closes, focus returns to row), drawer actions wired: "Assign to me", "Add internal note" (saved to local state, listed in drawer).
- **States everywhere.** Initial load: skeletons matching panel/table geometry for ~600ms demo delay, zero layout shift. Filter to zero results: "No tickets match 'refund' + At risk. [Clear filters]". Simulated failure toggle in demo controls: widget-level error "Couldn't load SLA data. Your filters are kept." [Retry] — page stays usable.
- **Responsive, honestly.** 1280px: sidebar + 3-panel strip + table. 768px: icon rail, panels stack 2+1. 375px: top bar, panels stack, table becomes stacked label:value cards (Waiting and SLA first), targets ≥44px, no horizontal scroll.
- **Copy that works.** No "Seamless support analytics to elevate your team." Section labels state the job: "Needs attention before standup", "Waiting longest". Error and empty copy per module 05. Banned-word grep: 0 hits.

**Layer 4 — Self-Audit Gate:** four states verified per widget (including forced error); dead-button sweep: every control exercised; keyboard-only pass: search → filters → table → drawer → Esc; focus ring visible throughout; contrast checked (amber #D97706 used for large figures/icons/borders, body text stays ink ≥4.5:1); reduced-motion: drawer/stagger instant; 375/768/1280px checked; demo labeling present in header, IDs, and footer.

```
Dials: Minimalism 2 · Motion Intensity 2 · Visual Boldness 2
Concept: A flight recorder for support teams — mono timestamps, ink panels, one amber signal color.
Verified: empty/loading/error/success per widget, dead-button sweep, keyboard path + focus, 375/768/1280px, reduced-motion, banned-word grep (0 hits).
Known limits: demo dataset only — real use needs a helpdesk API connection (tickets, SLA clocks, assignees); export is CSV of visible rows, no scheduled reports.
```

## What changed and why

| Slop default | Temper decision | Rule |
|---|---|---|
| Invented stats presented as live | Labeled demo data, sample sizes stated | Module 02 ban #8; module 04 honest data |
| Gradient stat cards | Risk panels answering the morning decision | Layer 1 goal question; module 02 concept |
| Rainbow chart, no units | Two labeled series, units, zero baseline, colorblind-safe | Module 04 data display |
| Dead search/export/settings | Every control wired or removed | Module 04 zero dead buttons |
| Happy-path only | Empty/loading/error/success per widget | Module 04 four states |
| 11px table + page scroll on mobile | Stacked cards at 375px, ≥44px targets | Module 04 responsive |
| `outline: none`, hover scale on text | Visible focus ring; translateY(-1px) max | Module 03 + 04 accessibility |
