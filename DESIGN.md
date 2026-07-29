# Design

## Direction

**Refined Dark** — editorial, upscale, warm-neutral dark theme. Chosen after researching
8 reference sites (Soho House, Aman, The Line Hotel, ZeroSpace resolved with real computed
styles; Milk Studios/Bathhouse/Six Senses/Studio Space failed to load or were blocked) and
validating against the `ui-ux-pro-max` design database. The reference sites converged on
warm ivory/cream grounds, serif-display + sans-body pairing, small tracked-uppercase eyebrow
labels, and restrained corner radii. Rather than flip to a light theme, the user kept this
project's existing near-black stone base (already DB-validated as correct for the category)
and adopted the *editorial details* the research surfaced: sharper corners, a bolder eyebrow
label, and warmer secondary text.

Two other directions were presented and declined: **Ivory Editorial** (full flip to a light
cream base) and **Warm Stone Hybrid** (light warm-greige middle ground). Both remain valid
fallback options if the dark theme is ever reconsidered — token values are in the session
scratchpad's `AskUserQuestion` record, not repeated here since they weren't built.

## Tokens (`src/styles/_tokens.scss`)

- **Surfaces:** near-black stone — `--bg: #12100e`, `--surface: #1a1714`, deeper
  `--bg-deep`/`--surface-elevated` variants for layering. No pure black.
- **Text:** warm cream `--text: #f5f1ea`; `--text-dim: #b8a996` (warmed slightly toward the
  accent hue in this pass); `--text-muted: #9a9083` (lightest tone still clearing 4.5:1 on
  `--surface`).
- **Accent:** champagne/gold `--accent: #c9ab82`, with `--accent-strong`/`--accent-soft`/
  `--accent-line` variants. Used for eyebrows, links, primary CTA fill, focus rings — never
  as a large surface fill.
- **Type:** `--font-display: 'Cormorant Garamond'` (serif, headings only) + `--font-body:
  'Inter'` (sans, everything else). No third face.
- **Shape:** `--radius-sm: 6px`, `--radius: 8px` (was 12px), `--radius-lg: 14px` (was 20px) —
  tightened this pass toward the sharper-cornered editorial look the references favored.
  Buttons/cards read as designed objects, not app chrome.
- **Motion:** `--dur-fast: 180ms`, `--dur: 320ms`, single `--ease` curve everywhere.

## Recurring components

- **`.eyebrow`** (`src/styles.scss`) — 0.72rem, uppercase, `letter-spacing: 0.22em`,
  `font-weight: 700` (bumped from 500 this pass to match the reference sites' bolder
  tracked-label weight), color `--accent`. Used above every page-hero title and section
  heading — this is the single recurring editorial device tying pages together.
- **Headings (`h1`–`h4`)** — serif display, `line-height: 1.18`, `letter-spacing: -0.01em`,
  `text-wrap: balance`. The generous line-height is deliberate: Romanian circumflexes
  (â/î) clip against tighter leading — do not reduce below ~1.15 without re-testing RO
  glyph coverage (see `zoom.mjs` in the scratchpad harness).
- **`.card`** — `--surface` fill, 1px `--line` border, `var(--radius)`.
- **`.btn--primary` / `.btn--ghost` / `.btn--link`** — three button styles, `--radius-sm`
  corners, no gradients, no shadows beyond the shared elevation scale.

## What NOT to do

- Don't add a second accent color — the palette is intentionally one warm accent against
  neutral stone.
- Don't drop the heading line-height below ~1.15 (RO diacritic clipping, verified regression
  once already — see handoff history).
- Don't round corners back up past `--radius-lg: 14px`; the sharper radius is a deliberate
  part of this direction, not an oversight.
- Don't reintroduce the `Inter` font preload removal that was tried and reverted (measured
  CLS regression) — see prior session history if touching `index.html` font loading.
