---
name: temper-motion
description: "Physics-based motion craft: named easing, springs, duration bands, stagger, GPU-composited transform/opacity only, mandatory prefers-reduced-motion. Use when animating interfaces, transitions, reveals, or micro-interactions, or reviewing motion quality and performance."
license: MIT
metadata:
  version: "1.5.0"
---

<!-- Generated from modules/ by scripts/build-skill.mjs — edit modules/, not this file. -->

# Temper — Motion Craft

**When to load:** Load for any animation work; skip on copy-only tasks. Siblings: temper-ui-taste, temper-app-states; temper-audit always last.

---

## Purpose

Robotic motion is a slop tell equal to purple gradients. This module replaces default transitions with physics: named easing curves, spring parameters, duration bands by element size, and a decoration budget tied to the Motion Intensity dial. Motion must explain a state change, hierarchy, or spatial relationship. If it explains nothing, it is decoration — and decoration is rationed.

## Hard rules

1. **Ban `linear`** for UI transitions. Allowed only for continuous loops: spinners, marquees, progress bars, skeleton shimmer.
2. **Ban default `ease` / `ease-in-out`** as unexamined defaults. Every transition names a curve from the token set below.
3. **Animate GPU-composited properties only: `transform` and `opacity`.** Animating layout-triggering properties is banned: `width`, `height`, `top`, `left`, `right`, `bottom`, `margin`, `padding`, `font-size`, `border-width` (layout thrash, jank, CLS). No `transition: all`. Size/position changes use FLIP or transforms; height accordions use `grid-template-rows: 0fr → 1fr` or measured FLIP. Audit before delivery: grep transitions/animations for banned properties; zero hits.
4. **No animation blocks input, delays readable content, or replays on every scroll pass.** Reveals run once. Content is readable if JS fails: gate hidden initial states behind a JS-added class (`js` on `<html>`), never ship `opacity: 0` as the no-JS default.
5. **Exits are faster than enters:** 60–75% of enter duration. Leaving should feel like clearing the way, not performing.
6. **`prefers-reduced-motion` is mandatory** (spec below). No exceptions for "brand moments."
7. **Decoration budget by dial:** Motion 1–2 = zero decorative motion, feedback only. Motion 3 = one signature moment per view. Motion 4–5 = choreography is part of the concept, still bound by rules 3–6.

## Easing tokens

```css
:root{
  /* Entrances, reveals, most UI: fast start, long settle */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  /* Moving between two on-screen states */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  /* Exits: accelerate away */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  /* Playful pop — Motion/Boldness ≥4 only, overshoot ≤6% */
  --ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

| Curve | Use for | Never for |
|---|---|---|
| `--ease-out` (0.22, 1, 0.36, 1) | Reveals, dropdowns, modals entering, hover lifts, toasts | Loops, exits |
| `--ease-in-out` (0.65, 0, 0.35, 1) | Tab indicator sliding, accordion, layout reordering, drawer | Entrances from off-screen (feels sluggish at start) |
| `--ease-in` (0.4, 0, 1, 1) | Exits, dismissals, deletions | Anything entering |
| `--ease-out-back` (0.34, 1.56, 0.64, 1) | Badges, playful confirmations, game-like UI at Motion ≥4 | Professional tools, financial/medical UI, text blocks |

## Spring physics (Framer Motion / Motion One / GSAP)

Prefer springs for anything the user can interrupt or drag (sheets, cards, toggles, cursor-follow). Springs handle interruption naturally; fixed-duration tweens restart awkwardly.

| Feel | Stiffness | Damping | Mass | Use |
|---|---|---|---|---|
| UI standard | 300–400 | 30–36 | 1 | Panels, cards, layout shifts; settles, ~no overshoot |
| UI soft | 200–280 | 26–32 | 1 | Drawers, page elements, larger surfaces |
| Playful | 180–260 | 18–24 | 1 | Confirmations, playful brand moments (Motion ≥4) |
| Snappy micro | 500–700 | 38–45 | 0.8–1 | Toggles, checkboxes, small controls |

Rules: never `bounce` presets on professional tools. Overshoot on text-bearing elements ≤2%. If a spring oscillates visibly more than twice, damping is too low for UI.

GSAP equivalents: `power3.out` ≈ `--ease-out` character; `power2.inOut` for state moves; `back.out(1.4)` maximum for playful pop. CustomEase can encode the exact cubic-beziers above when parity with CSS matters.

## Duration bands (by element size)

| Element | Duration | Curve |
|---|---|---|
| Micro: hover, press, toggle, checkbox, tooltip | 120–200ms | `--ease-out` |
| Standard: dropdown, card reveal, tab switch, toast, modal | 200–350ms | `--ease-out` enter / `--ease-in` exit |
| Large/scene: drawer, page transition, hero sequence | 400–700ms | `--ease-out` or spring (UI soft) |
| Exit (any) | 60–75% of its enter | `--ease-in` |
| Hard ceiling | 700ms for UI; longer only when motion IS the content (video, canvas scene) | — |

Distance matters: elements traveling farther get the top of their band; a 4px hover lift at 350ms feels like lag. Press feedback ≤120ms — the finger must feel answered instantly.

## Stagger & choreography

- Stagger siblings **30–60ms** apart, in reading order (start-to-end; mirrored in RTL).
- Cap total stagger span at ~400ms. For 20 items, stagger the first 8–10 and fade the rest as one group, or reduce per-item delay. A list that takes 1.2s to finish appearing is a loading screen in disguise.
- Choreograph hierarchy: container settles first, then headline, then supporting elements. Never animate everything simultaneously at equal weight — that reads as a page refresh, not a sequence.
- One signature moment per view at Motion 3 (hero reveal, scroll-linked diagram, number count-up with true numbers). Everything else stays in the standard band.

## Micro-interactions (tactile states)

Every interactive element ships all states:

| State | Treatment |
|---|---|
| Hover | `translateY(-1px)` to `translateY(-2px)` on cards/buttons, or background shift 4–8%; 160–200ms `--ease-out`. Scale ≤1.02, and never scale text-heavy cards (blurry text mid-animation). |
| Press/active | Scale 0.97–0.99 or `translateY(0)` from hover lift; ≤120ms. |
| Focus-visible | 2px ring, accent or ink, 2px offset; appears instantly (no fade delay on focus). |
| Disabled | No hover motion; reduced opacity + `cursor: not-allowed`; reason visible where non-obvious. |
| Loading (in control) | Spinner or progress inside the button; width locked so layout doesn't jump; label changes to present-continuous verb ("Exporting…"). |

Cursor-follow, magnetic buttons, tilt cards: Motion ≥4 only, transform-only, disabled on touch and under reduced-motion, never on primary conversion actions in serious tools.

## Scroll-linked polish

- **Reveal on enter:** `translateY(12–24px)` + fade, standard band, `--ease-out`, `IntersectionObserver` threshold 0.15–0.3, run once, then unobserve.
- **Parallax:** ≤10% offset difference between layers; transform only; disabled under reduced-motion and on low-power detection where available.
- **Scroll progress:** thin bar or section indicator tied to scroll position; updates via `requestAnimationFrame`, passive listeners.
- **Pinning:** allowed for one narrative sequence per page at Motion ≥4; pin length ≤150vh without explicit reason; content after the pin must be reachable by keyboard in DOM order.
- **Never hijack scroll:** no scroll-jacking, no forced snap on long content, no `wheel` preventDefault. Smooth-scroll libraries only if they preserve native scrollbar, keyboard scrolling, and find-in-page behavior.

## Page & view transitions

- Shared-element continuity where possible: the clicked card/thumbnail becomes the detail header (View Transitions API or FLIP). Continuity explains navigation better than any fade.
- Fallback: crossfade + 8–16px rise, 240–320ms. No white flash: background color persists across routes.
- Route change moves focus to the new view's heading (accessibility) after transition starts; announce via `aria-live` where the platform requires it.

## Reduced motion (mandatory)

```css
@media (prefers-reduced-motion: reduce){
  *, *::before, *::after{
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Plus behavior rules CSS alone can't cover:

- Remove parallax, pinning, stagger, cursor effects, autoplaying carousels/marquee motion in JS when the media query matches (`matchMedia('(prefers-reduced-motion: reduce)')`).
- Keep instant state change or ≤100ms opacity fade so cause/effect stays legible.
- Video/canvas scenes: provide pause control; never autoplay motion-heavy media without one.

## Performance guardrails

- GPU-composited properties only (`transform`, `opacity`) so animation stays off the layout/paint path; `will-change: transform, opacity` sparingly, added before the animation and removed after — blanket `will-change` wastes memory and can blur text.
- No animating `filter: blur()` on large surfaces per frame; pre-render or crossfade.
- Long lists: animate transform on the container or visible items only, not 500 rows.
- Test on a mid-range phone profile: if reveals stutter at 4× CPU throttle, cut count/distance before cutting frame rate.

## Do / don't

| Don't | Do |
|---|---|
| `transition: all 0.3s ease` | `transition: transform 200ms var(--ease-out), opacity 200ms var(--ease-out)` |
| Hero elements fade in over 1.2s, staggered 200ms apart | Headline 520ms, subhead +60ms, CTA +120ms; readable at t≈300ms |
| Modal scales from 0.8 with bounce | Modal rises 12px + fades, 280ms `--ease-out`; exit 180ms `--ease-in` |
| Infinite floating blobs behind text | Static composition; one scroll-linked diagram does the moving |
| Hover scale 1.05 on text cards | translateY(-2px) + border darkens; text stays crisp |

## Output format

Record motion tokens with the build:

```
Motion: Intensity _ · Curves: ease-out (0.22,1,0.36,1) / in-out (0.65,0,0.35,1) / in (0.4,0,1,1)
Durations: micro _ms · standard _ms · scene _ms · Stagger _ms
Signature moment: [the one, or "none — Motion ≤2"]
Reduced-motion: [verified behavior]
```
