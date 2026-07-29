# Handoff — Best Studios Târgu Mureș

**Date:** 2026-07-27
**Project root:** `d:\Repos\Websites\BestStudios` (not a git repo — `git init` has not been run)
**Source plan:** [Plan.md](Plan.md)

---

## Goal

Rebuild `beststudiostargumures.ro` as an Angular 21 multi-page marketing site per `Plan.md`
(Regular tier, Romanian-only on an i18n architecture, SSG/prerendered, no Earnings page,
subtler "professional studio" positioning).

**Phase 1 — build: DONE and verified.**
**Phase 2 — theme redesign: DONE.** "Refined Dark" direction applied and verified.

---

## Current state

### Working and verified

All 9 routes build, prerender, and pass automated checks:

| Route | Page |
|---|---|
| `/` | Home (hero + stats + 5 preview sections) |
| `/despre` | About |
| `/studio` | Studio (premium facilities + 2-up locations grid + modal) |
| `/training` | Training |
| `/testimoniale` | Testimonials |
| `/contact` | Contact (reactive form + EmailJS + deferred map) |
| `/politica-cookies`, `/gdpr`, `/termeni-conditii` | Legal (one component, three routes) |

Verification results (all re-runnable, see "How to re-verify"):

- `npm run build` → **9 static routes prerendered**, sitemap.xml generated, no budget warnings.
- Playwright smoke → **all pass**: 9 routes render, forward/back route slide, location modal
  opens + Esc closes, mobile menu opens + closes on navigation. **0 console/network errors.**
- axe-core WCAG 2.1 A/AA → **0 violations** on all 7 content routes, plus modal-open and
  mobile-menu-open states.
- Lighthouse mobile (prerendered build, gzip, throttled): **a11y 100, best-practices 100,
  SEO 100** on every page. **Performance 88–97** (see "Known gap" below).

### Decisions made (deviations from Plan.md — all deliberate)

| Plan said | Built | Why |
|---|---|---|
| `modal.service.ts` with hand-rolled focus trap | Native `<dialog>` + `showModal()` | Browser supplies focus trap, Esc, and focus restoration for free. Far less code, fewer bugs. |
| `i18n.service.ts` thin wrapper | Omitted | Single locale; `provideTranslateService` + an app initializer is the whole need. |
| `tokens/window.token.ts` | Omitted | `isPlatformBrowser(PLATFORM_ID)` covers every SSR guard used. |
| Legal pages "migrated verbatim" | **Drafted fresh** | The three live pages 404 on the current site (Plan.md §0 item 1). Drafts carry a visible amber "needs legal review" notice — `legal.draftNotice` in `ro.json`. **Remove that notice once a lawyer signs off.** |
| Credit Intervenții Plastice section | **Dropped** | Plan.md §0.1 default. |
| Alexandra M. €3,500/24-month stat card | **Dropped**, quote kept | Plan.md §0 item 3. |
| Contact email | `contact@beststudiostargumures.ro` | Plan.md §0 item 4 default (matches domain). |
| Second location | **Brașov placeholder**, `confirmed: false` | Plan.md §0 item 5. Card shows "Adresa completă se comunică la contact" and is excluded from LocalBusiness JSON-LD until real data lands. |

### Known gap — Lighthouse performance 88–97 (target ≥ 90)

Not a code defect; it is bandwidth contention under Lighthouse's simulated mobile
throttling (1.6 Mbps). The two preloaded woff2 files total ~86 kB at High priority and sit
in the critical path, pushing simulated FCP to ~2.6 s (observed FCP is 135 ms).

Measured experiment already run: **dropping the Inter preload made it worse** — FCP did not
improve and CLS rose from 0 to 0.031 because the font swap reflows body copy.

The correct fix is a `size-adjust` / `ascent-override` metric-matched fallback `@font-face`
so the swap causes no reflow, *then* dropping the preloads. **Deliberately deferred**: the
theme redesign below may change the fonts entirely, so tuning them first would be wasted work.

---

## Phase 2 — how it finished

User request: *"init [ui-ux-pro-max and impeccable] and research for multiple entertainment
websites as this one and adapt the theme to be fit for this context... A subtle theme that
will be visually pleasing and will look better at the same time."*

1. ✅ Reference-site research completed. Of 8 sites, 4 resolved with real computed styles
   (ZeroSpace, Aman, Soho House, The Line Hotel); Milk Studios (cert error), Bathhouse (DNS
   dead), Six Senses/Studio Space (blocked, returned browser-default styles only) did not.
   The 4 that resolved confirmed the earlier `ui-ux-pro-max` DB finding and added specifics:
   warm ivory/stone backgrounds, serif-display + sans-body pairing, small uppercase tracked
   eyebrow labels, restrained corner radii (2–6px except pill CTAs).
2. ✅ `PRODUCT.md` written via impeccable `init` (one `AskUserQuestion` round, 2 questions:
   primary user confirmed as prospective models only; positioning confirmed as all three of
   facilities/training/trust with no single dominant claim).
3. ✅ Presented 3 concrete directions via `AskUserQuestion` with token-value previews: **Ivory
   Editorial** (full light flip), **Refined Dark** (keep near-black base, sharpen editorial
   details), **Warm Stone Hybrid** (light warm-greige middle ground). User chose **Refined
   Dark**.
4. ✅ Applied to `src/styles/_tokens.scss` and `src/styles.scss`: `--radius` 12px→8px,
   `--radius-lg` 20px→14px, `--text-dim` warmed (`#b3a99c`→`#b8a996`), `.eyebrow` font-weight
   500→700. Heading `line-height: 1.18` was already correct from a prior session fix — left
   unchanged.
5. ✅ Verified: `npm run build` → 9 routes prerender clean. Screenshots (home/studio) confirm
   sharper CTAs/cards, bolder eyebrow, no RO diacritic clipping. Mobile Lighthouse on `/` and
   `/studio`: perf 89, a11y/BP/SEO 100 — consistent with the pre-existing known gap (see
   below), no regression from the token change.
6. ✅ `DESIGN.md` written at project root recording the chosen direction, exact tokens, the
   two declined alternates, and "don't touch" rules (line-height floor, radius ceiling, no
   second accent color, don't re-remove the Inter preload).

**Not done in this pass** (lower priority, not blocking): the impeccable `detect.mjs` linter
was not run separately since the design hook already scanned every edit inline with no
findings; a dedicated handover `README.md` was not written (this `handoff.md` + `DESIGN.md` +
`PRODUCT.md` cover it). Live-mode config (`.impeccable/live/config.json`) was not set up —
optional, do it if live in-browser iteration is wanted later via `/impeccable live`.

---

## Next step (if continuing)

Phase 1 and 2 are both complete and verified. Nothing is blocked. Pick from "Before launch —
real blockers for the client" below, or ask the user what's next.

---

## How to re-verify (all scripts already written)

Dev server must be running on :4200 for smoke/axe; static server on :4300 for Lighthouse.

```powershell
# project
cd d:\Repos\Websites\BestStudios
npm start                      # dev server :4200
npm run build                  # prerender + sitemap

# scratchpad harness
cd "C:\Users\pault\AppData\Local\Temp\claude\d--Repos-Websites-BestStudios\e4987bb4-f627-421f-99d5-b502f4e34831\scratchpad"
node smoke.mjs                 # routes, modal, mobile menu, console errors
node a11y.mjs                  # axe WCAG 2.1 AA, scrolls first to settle reveals
node shots.mjs                 # full-page desktop + mobile screenshots
node serve.mjs                 # static host for dist on :4300 (gzip + cache headers)
node lh.mjs mobile / /studio /contact
node lh.mjs desktop / /studio /contact
```

`serve.mjs` gzips text responses on purpose — without it Lighthouse measures a handicap no
real host has, and every score drops ~25 points. Do not "fix" that by removing it.

---

## Environment

- Node v24.18.0, npm 11.16.0, Windows 11, PowerShell (Bash tool also available).
- Angular 21.2.x, standalone + zoneless, SCSS, `outputMode: "static"` (full SSG, no runtime server).
- `@angular/animations` is used for the route slide and **is deprecated in v21** (v22 wants
  `animate.enter`/`animate.leave`). It works today and is the only way to get the overlapping
  directional slide. Migrate before taking Angular 22.
- npm 11 gates install scripts: after any fresh `npm ci`, run
  `npm approve-scripts esbuild lmdb msgpackr-extract "@parcel/watcher"` or the build fails.
- Playwright + axe-core + lighthouse are installed **in the scratchpad only**, deliberately
  not in the project's `package.json`.

## Before launch — real blockers for the client

1. **EmailJS credentials** — `src/environments/environment.ts` still holds
   `YOUR_EMAILJS_SERVICE_ID` / `TEMPLATE_ID` / `PUBLIC_KEY`. The contact form cannot send until these are real.
2. **Social handles** — `SITE.social` in `src/app/core/site.config.ts` points at bare
   tiktok.com / facebook.com / instagram.com.
3. **Photography** — every image is a generated SVG placeholder in `public/images/`
   (`scripts/gen-placeholders.mjs`). Replace with real studio photos and update the
   extensions in `site.config.ts` and `home.component.ts`.
4. **Brașov data** — address, phone, photos, Maps link → `LOCATIONS[1]`, then flip
   `confirmed: true`.
5. **Legal review** — then delete `legal.draftNotice` from `ro.json` and the
   `.legal__notice` block from `legal.component.html`.

---

## Resume prompt (self-contained)

> Continue the Best Studios Târgu Mureș project at `d:\Repos\Websites\BestStudios`.
> Read `handoff.md` first, then `Plan.md`, `PRODUCT.md`, and `DESIGN.md`.
>
> Phase 1 (the full Angular 21 site) and Phase 2 (theme redesign — "Refined Dark" direction)
> are both **done and verified**. Do not rebuild or re-theme without a new explicit request.
>
> Next work is whatever the user asks for, or one of the "Before launch — real blockers for
> the client" items above (EmailJS credentials, real social handles, real photography,
> Brașov location data, legal review sign-off) — all still open and all need input only the
> client can supply.
