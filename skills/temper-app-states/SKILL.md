---
name: temper-app-states
description: "Builds complete interactive tools: empty/loading/error/success states, keyboard accessibility, responsive checks, zero dead buttons, honest labeled demo data, RTL logical properties. Use for dashboards, apps, tools, forms, and any stateful interface."
license: MIT
metadata:
  version: "1.5.0"
---

<!-- Generated from modules/ by scripts/build-skill.mjs — edit modules/, not this file. -->

# Temper — App & Tool Engineering

**When to load:** Load for dashboards/tools/apps; skip on pure landing or copy tasks. Siblings: temper-ui-taste, temper-motion; temper-audit always last.

---

## Purpose

Landing pages forgive a lot. Tools don't: users return daily, data fails, lists are empty, keyboards matter. This module is the engineering hygiene that separates a product from a screenshot of a product. A surface with only the happy path is unfinished, however good it looks in a demo.

## The four states (every data surface)

Every list, table, chart, detail view, and search result ships all four:

| State | Must contain | Common failure |
|---|---|---|
| **Empty** | What this surface is, why it's empty, first action (button or instruction). Distinguish "nothing yet" from "no results for this filter" — different copy, different action (create vs clear filter). | Blank white box; "No data" with no next step |
| **Loading** | Skeleton matching final geometry (known layout) or in-control spinner (indeterminate action). See rules below. | Full-page spinner; layout jump when data lands |
| **Error** | What failed in plain words, whether user data is safe, retry action. Preserve filters/input so retry is one click. | "Something went wrong." with no retry; raw error codes as the message |
| **Success / populated** | The real content, plus freshness where relevant ("Updated 2 min ago"), counts, and the next obvious action. | Data with no context: no totals, no timestamps, no sort state |

Partial states count too: some widgets loaded, one failed → the failed widget shows its own error + retry; the page does not blank.

## Skeleton vs spinner

- **Skeleton** when layout is known and expected load >300ms: lists, cards, tables, profiles. Skeleton blocks match final geometry (same heights, same column widths) so arrival causes zero layout shift. Subtle pulse or shimmer (linear loop allowed here); static gray blocks under reduced-motion.
- **Spinner** only for indeterminate actions inside a control: button busy state, inline save indicator. Size 14–18px in buttons; label switches to present-continuous ("Saving…", "Exporting…").
- **Progress bar** when progress is measurable (upload, import, multi-step job): real percentage or step count, never a fake bar that stalls at 90%.
- **Optimistic UI** for low-risk actions (toggle, like, reorder): apply instantly, roll back visibly on failure with an error toast + retry. Never optimistic for payments, deletions without undo, or anything irreversible.
- Loads under ~300ms: show nothing (no flash of skeleton). Delay skeleton appearance by 150–200ms to avoid flicker on fast responses.

## Responsive behavior

- Mobile-first CSS; verify at **375px, 768px, 1280px** minimum before delivery. State in the delivery note which widths were actually checked.
- No horizontal scroll at 375px. Ever. Long words, URLs, and code wrap or truncate with ellipsis + full value on tap/hover.
- Touch targets ≥44×44px, spacing between targets ≥8px. Hover-only actions get a visible equivalent on touch (menu, swipe with affordance, or always-visible control).
- Tables on mobile: transform to stacked cards (label:value pairs), or horizontal scroll with sticky first column + scroll shadow affordance. Never shrink table type below 13px to force fit.
- Navigation: bottom bar or top bar + menu on mobile; sidebar collapses to icons at tablet, hidden behind toggle on mobile. Current location always indicated.
- Charts resize with container, labels thin out before they overlap, tooltips work by tap as well as hover.
- Forms on mobile: correct `inputmode`/`autocomplete` (`email`, `tel`, `one-time-code`, `current-password`), font-size ≥16px on inputs (prevents iOS focus zoom), sticky submit where the form is long.

## Keyboard & accessibility

- **Full keyboard path:** every action reachable and operable by keyboard alone, in logical order matching visual order. No keyboard traps except intentional modal focus trap.
- **Visible focus:** `:focus-visible` ring 2px, accent or ink, 2px offset. `outline: none` without a replacement is a defect. Focus ring appears instantly, no fade.
- **Semantics first:** `<button>` for actions, `<a>` for navigation, `<label>` on every input, heading order without skips, landmarks (`header/nav/main/footer`). ARIA only where semantics run out: `aria-expanded` on disclosure controls, `aria-live="polite"` for async results/toasts, `aria-invalid` + `aria-describedby` for field errors, `role="dialog"` + `aria-modal` for modals.
- **Modals/drawers:** focus moves in on open, traps while open, Esc closes, focus returns to the invoking element on close. Background inert.
- **Contrast:** body text ≥4.5:1, large text and component boundaries ≥3:1 (`temper-ui-taste`). Status never conveyed by color alone — pair with icon or text label.
- **Motion:** `prefers-reduced-motion` honored per `temper-motion`. Autoplaying media has pause controls.
- **Images/media:** meaningful `alt` for informative images, `alt=""` for decorative; captions/transcripts where the platform supports them.

## Form validation UX

- Label above field; hint text before the field errors, not after. Required marked in label; optional marked when most fields are required.
- Validate on blur per field, on submit for the whole form. Never validate on every keystroke (except password strength / character counts, which are guidance, not errors).
- Error copy says how to fix: "Enter a date after today" beats "Invalid input." Errors appear inline at the field + summary at top for long forms, linked to fields.
- Preserve all user input on failure — server errors included. Clearing a form on error is data destruction.
- Submit button: disabled only with visible reason or while busy (with busy label). Disabled-with-no-explanation is a dead button wearing a costume.
- Success: confirm what happened and what happens next ("Invoice sent to client@example.com. You'll get a copy by email."), then navigate or reset deliberately — not silently.
- Destructive actions: confirm with the object's name ("Delete project 'Q3 Launch'?"), destructive button labeled with the verb ("Delete project"), undo offered where feasible (toast with Undo, ≥8s).

## Zero dead buttons & honest data

- Every control does something real. Out-of-scope feature → remove the control, or disable it with a visible reason ("Connect a data source first", "Available on Pro — upgrade"). A button that does nothing, opens an empty modal, or links to `#` is a defect.
- **Demo/mock data is labeled in the UI:** "Demo data" badge on the surface, sample names that read as samples. Never present mock numbers as live, real, or the user's. Never invent stats, revenue, user counts, or testimonials to fill a dashboard.
- If real data integration is out of scope, say so in the delivery note: what is wired, what is demo, what integration would require. A labeled demo is a valid deliverable; a fake-live dashboard is not.
- Dates/times: show timezone where ambiguity matters; relative times ("2h ago") with absolute on hover/tap for records that matter.

## Performance basics

- **No layout shift (CLS ≈ 0):** reserve aspect-ratio boxes for images/media, skeleton geometry = final geometry, font `display: swap` with metric-matched fallback, no banners injecting above content after load.
- Images sized to display size (responsive `srcset`), modern formats (WebP/AVIF) where the stack allows, lazy-load below-fold media.
- Code-split heavy views (charts, editors, maps); defer non-critical scripts; debounce search/filter input 150–300ms; cancel stale requests so slow responses don't overwrite newer ones.
- Lists >200 rows: virtualize or paginate. Rendering 5,000 DOM rows is a performance bug, not a feature.
- Bundle discipline: every library earns its place. A date formatter does not justify a 70KB dependency when `Intl.DateTimeFormat` exists.

## State persistence

Remember what users expect remembered:

- Theme choice, sidebar collapsed state, last-used filters/sort, table column visibility, draft form input (autosave with "Draft saved" indicator), dismissed banners.
- URL state for shareable views: filters, search query, selected tab, pagination — back button must work as users expect.
- Storage: `localStorage` for preferences/drafts, URL for view state, server for anything multi-device. **Never persist secrets, tokens, or passwords in client storage.**
- Version persisted state; migrate or discard gracefully on schema change instead of crashing on old data.

## Data display discipline

- Numbers: tabular figures in tables/metrics (`font-variant-numeric: tabular-nums`), aligned by decimal or right edge, thousands separators, units in headers not repeated per cell.
- Precision matches meaning: "1,284 users" not "1,284.00"; currency with consistent decimals; percentages one decimal max unless the domain demands more.
- Sort state visible (arrow + column highlight); filters show active count + one-click clear; search highlights or at least reports result count.
- Charts: axis labels with units, zero baseline for bar charts, direct labeling over legends where space allows, colorblind-safe series palette (never red/green as the only distinction).

## RTL-capable surfaces (tools and dashboards included)

- Logical properties are mandatory in product UI, not only marketing pages: CSS `margin-inline-start/end`, `padding-inline`, `inset-inline-start/end`, `text-align: start`; Tailwind `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`. Physical `ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left/right` are banned for layout.
- Sidebars, table alignment, pagination, breadcrumbs, and directional icons mirror with `dir="rtl"`; charts' time axis, media controls, and code blocks stay LTR-isolated with `<bdi>` / `unicode-bidi: isolate` where embedded.
- Audit before delivery: `grep -rE '\b(ml|mr|pl|pr|left|right)-|text-(left|right)\b' src/` returns zero layout hits, and the 375px check runs once with `dir="rtl"` when the product serves RTL users.

## Do / don't

| Don't | Do |
|---|---|
| Dashboard with 4 stat cards, fake numbers, no states | Same dashboard: demo badge, empty state with connect action, skeleton geometry, error retry per widget |
| "Submit" button, disabled, no reason | "Send invoice" enabled; on click busy state "Sending…"; errors inline, input preserved |
| Table squeezed to 11px on mobile | Stacked label:value cards at 375px; full table ≥768px |
| Toast: "Error!" | Toast: "Export failed — file too large (max 25MB). Reduce the date range and retry." + Retry button |
| Settings page that forgets everything on reload | Preferences persisted, "Saved" indicator, URL reflects active tab |

## Output format

Record with the build:

```
Surfaces & states: [list] — Empty/Loading/Error/Success each: yes/no + gaps
Verified: 375px / 768px / 1280px · keyboard path · focus visible · reduced-motion
Data honesty: [real / demo-labeled / mixed — what is wired, what is not]
Known limits: [unwired features with disabled-reason, untested surfaces]
```
