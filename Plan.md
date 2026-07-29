# Best Studios Târgu Mureș — Rebuild Plan

**Type:** Angular 21 (standalone, SSR/prerendered), multi-page marketing/presentation site — Regular tier per `angular-presentation-blueprints`.
**Language:** Romanian only at launch, built on an i18n architecture (ngx-translate) so a second language can be added later without refactor.
**Source:** `beststudiostargumures.ro` (current one-page site with anchor-menu sections) → full multi-page rebuild.

---

## 0. Open items — needs your input before/while building

The live site got scraped successfully once Chrome connected (full homepage content retrieved — see §5 for the real copy now folded into this plan). What's still open:

| # | Item | Status | What I need |
|---|---|---|---|
| 1 | **Legal pages are broken on the live site** | `/politica-cookies`, `/gdpr`, and `/termeni-conditii` all return a Netlify "Page not found" — both on direct load and via the footer links from the live homepage. This isn't a limitation on my end; the links appear to be dead on the current site itself. | I can't migrate content that isn't reachable. Either send me the text for these three pages directly, or confirm they were never actually built and I'll draft new standard cookie/GDPR/terms pages for you to review. |
| 2 | **"Credit Intervenții Plastice" section** | The homepage has a whole section (up to €20,000 credit for cosmetic procedures — breast augmentation, liposuction, rhinoplasty — with partner clinics) that you didn't mention in your page list. It's full of € figures, which conflicts with "no earning/money numbers anywhere," and it wasn't one of the six pages you named. | Flagged as a question below — see §0.1. |
| 3 | **Testimonial stat card** | Alexandra M.'s testimonial on the current site is paired with a "Rezultate în cifre" box showing €3,500/month and 24 months collaboration. | The quote itself has no numbers, so I'll keep the quote and drop the stats box (matches "no earnings numbers anywhere"). Flag if you'd rather drop this testimonial entirely. |
| 4 | **Contact email discrepancy** | The contact section body says `contact@beststudios-tgmures.ro`, the footer says `contact@beststudiostargumures.ro`. | I'll default to the footer version (matches the actual domain) unless you tell me otherwise. |
| 5 | **Second studio location** | Confirmed: the current site only has one address (Târgu Mureș). You said to use franchise data already found for the placeholder. | Using **Brașov** as the placeholder second card (name, generic description, "contact for address" CTA) since the sister franchise site names it but gives no address. Swap in real data whenever you have it — address, phone, 1 photo, Google Maps link. |
| 6 | **Brand palette / tone** | Not specified. | I'll propose a palette in step 1 of the build (via `ui-ux-pro-max` + `theme-factory`) — subtle, upscale, editorial (boutique studio / talent agency, not nightlife). You approve or redirect before it's applied site-wide. |
| 7 | **EmailJS / form backend** | Contact form needs a send mechanism. | I'll scaffold EmailJS (frontend-only, matches sibling projects) unless you'd rather wire a serverless function later. |
| 8 | **Google Reviews API** | You said testimonials will connect to Google later. | Out of scope for this build — testimonials page ships with static content in a component shaped so a Google Places/Reviews integration can drop in later without a redesign. |

### 0.1 On the Credit Intervenții Plastice section specifically

This section doesn't fit any of the six pages you listed, and it's the single most "earnings/money-forward" block on the current site (rates, credit amounts, per-procedure pricing) — the opposite direction of "more subtle." My default assumption, consistent with dropping Câștiguri and scrubbing earnings numbers: **drop it entirely**, same as Câștiguri. If it's actually a valued benefit you want kept (e.g., as a low-key mention under Training or Contact with no figures attached), tell me and I'll fold it in without the pricing/credit numbers.

---

## 1. Tone & positioning

The current site is a webcam-studio model-recruitment page (earnings claims, "become a model" framing). You want it **subtler** — read as a professional studio/production company, not a recruitment funnel. Concretely:

- No dollar/RON figures anywhere (Castiguri page removed entirely, and I'll scrub any stray earnings numbers from About/Home copy during the content pass).
- Copy tone shifts from "apply now, earn $X" to "professional studio, premium facilities, structured training, real testimonials."
- Photography: studio interiors, beauty/styling stations, professional equipment — no explicit or suggestive imagery. Same category of visuals as the existing "Facilitati Premium" photos (lash/nail/makeup stations, studio rooms).

---

## 2. Tech stack (matches your other Angular projects in `Websites/`)

I checked `MarketingWebsite`, `ViLaMunteWebsite`, `SellMotionWebsite`, and `PaxFunerarWebsite` for conventions and this plan follows them directly rather than inventing new patterns:

- **Angular 21**, standalone components, signals, TypeScript, SCSS (matches ViLaMunte/SellMotion/Marketing — your newest builds).
- **Routing:** `@angular/router` with lazy `loadComponent`, `withInMemoryScrolling`, custom `animIndex` route data for direction-aware transitions (same pattern as `MarketingWebsite`).
- **Animation:** `@angular/animations` only — no Motion One/GSAP needed for this scope. Reused/extended from `MarketingWebsite/shared/animations/animations.ts` (route slide + IntersectionObserver reveal).
- **i18n:** `@ngx-translate/core` + `@ngx-translate/http-loader`, `src/assets/i18n/ro.json` (matches `ViLaMunteWebsite`). Single locale (`ro`) wired in from day one; adding `en.json` later is a content-only exercise.
- **SEO:** `SeoService` (Title/Meta/canonical/OG/Twitter) + `SchemaService` (JSON-LD) — ported and adapted from `MarketingWebsite/core/services`.
- **Forms:** Reactive forms + EmailJS, honeypot field, client rate-limit (blueprint standard, matches `MarketingWebsite`/`PaxFunerarWebsite`).
- **SSR/Prerender:** All routes are static content → full prerender (SSG) at build time. No runtime SSR server needed.
- **Icons:** inline SVG (matches sibling footers/headers) — no icon-font dependency.
- **No CMS, no NgModules, no third-party UI kit.**

---

## 3. Sitemap & routing

| Path | Page | `animIndex` | Notes |
|---|---|---|---|
| `/` | Home | 0 | Hero + one preview section per page below, each with a "Vezi mai mult" (Learn more) CTA |
| `/despre` | About | 1 | Content unchanged from current site (once scraped) |
| `/studio` | Studio | 2 | Facilitati Premium card + location cards (see §5) |
| `/training` | Training | 3 | Unchanged content |
| `/testimoniale` | Testimonials | 4 | Existing testimonials only, static |
| `/contact` | Contact | 5 | Unchanged content + form |
| `/politica-cookies` | Cookie Policy | 6 (shared, no directional slide) | Migrated verbatim |
| `/gdpr` | GDPR | 6 | Migrated verbatim |
| `/termeni-conditii` | Terms & Conditions | 6 | Migrated verbatim |
| `**` | 404 | — | Redirect to `/` |

No `/castiguri` (Earnings) route — removed entirely, not just hidden from nav.

**Direction logic:** topbar order is Home→About→Studio→Training→Testimonials→Contact. `animIndex` increasing = slide left (forward), decreasing = slide right (backward), exactly like your `MarketingWebsite` implementation. Legal pages share one index so they don't produce a confusing direction relative to main nav — consistent with how `MarketingWebsite` treats its own legal pages.

Reduced-motion: unlike the sibling implementation, I'll add a `prefers-reduced-motion` guard directly to the route transition (currently only the counter animation has it in `MarketingWebsite`) — required for WCAG 2.1 AA and called out explicitly in the blueprint's "common pitfalls."

---

## 4. Component architecture

```
src/app/
├── app.config.ts / app.routes.ts
├── core/
│   ├── services/
│   │   ├── seo.service.ts          # title/meta/canonical/OG/Twitter per route
│   │   ├── schema.service.ts       # JSON-LD: Organization, LocalBusiness ×2, WebSite, Breadcrumb
│   │   ├── i18n.service.ts         # thin wrapper over ngx-translate
│   │   ├── email.service.ts        # EmailJS wrapper
│   │   └── modal.service.ts        # focus-trapped location popup state
│   ├── models/
│   │   └── site-content.ts         # typed content shape (locations, testimonials, nav, etc.)
│   └── tokens/window.token.ts       # SSR-safe window access
├── layout/
│   ├── header/                     # topbar + expandable mobile menu
│   ├── footer/                     # legal links + social icons (replaces ratings)
│   └── cookie-banner/
├── pages/
│   ├── home/
│   │   └── sections/ (hero, about-preview, studio-preview, training-preview, testimonials-preview, contact-preview)
│   ├── about/
│   ├── studio/
│   │   ├── premium-facilities/     # the "Facilitati Premium" card, ported as-is
│   │   └── locations/
│   │       ├── location-card/      # photo, city, address, click → opens popup
│   │       └── location-modal/     # full info, gallery, map embed, contact
│   ├── training/
│   ├── testimonials/
│   ├── contact/
│   └── legal/ (cookie-policy, gdpr, terms)
└── shared/
    ├── components/ (button, section-heading, reveal-on-scroll wrapper)
    ├── directives/ (reveal-on-scroll, lazy-image)
    └── animations/ (route-slide, reveal)
```

---

## 5. Page-by-page spec (now with real copy pulled from the live site)

**Home** — Hero keeps the real headline ("Agenția premium de videochat din inima Transilvaniei") but reworded for subtlety (see tone note below); trust stats (100+ Modele Active / 5★ Rating / 24/7 Suport) stay — they're headcount/credibility signals, not earnings. Then one condensed preview block per page (About/Studio/Training/Testimonials/Contact), each ending in a "Vezi mai mult →" button that routes to the full page. No Earnings section, no Credit Intervenții Plastice section (pending your confirmation in §0.1).

**About** — Real content found: "Excelența în fiecare detaliu" intro, 8+ years experience, mission statement, "Comunitate Puternică / Siguranță Maximă / Rezultate Rapide" trust cards. Kept structurally as-is per your instruction; I'll soften phrasing like "Transformă-ți pasiunea în profit" that reads as a recruitment pitch rather than a studio description, without changing the facts.

**Studio** — Structure top to bottom:
1. Hero (page title + short intro, reusing "Facilități de ultimă generație în inima Târgu Mureșului")
2. **Facilitati Premium card** — ported verbatim from the current site: Camere 4K, Internet De Viteza, Spații Comfort, Securitate 24/7, plus the Aer condiționat / Izolare fonică / Iluminat profesional tags — directly under the hero as you specified.
3. **Locations grid** — CSS grid, `max 2 columns`, single column on mobile. Card 1 = real data: **Strada Fabricii de Zahar nr. 8, Târgu Mureș, Mureș** (photo, address, phone). Card 2 = Brașov placeholder pending your real data (§0). Each card click opens an accessible modal (focus trap, `Esc` to close, returns focus to trigger): full photo gallery, full address, phone (`tel:` link), Google Maps embed + "Get directions" link, location description.

**Training** — Real content found: 2-week program (Săptămâna 1 - Fundamente, Săptămâna 2 - Practică, mentoring continuu), free training, four pillars (Cursuri Teoretice / Sesiuni Practice / Mentoring 1:1 / Urmărire Progres). Kept as-is structurally; "Strategii de maximizare a veniturilor" bullet stays (it's a training topic, not a figure) but no dollar amounts anywhere on this page.

**Testimonials** — Real testimonials found: Alexandra M. (full quote — kept, but drop the accompanying €3,500/24-months stat card per §0), Maria D., Andreea P., Iulia R. (short quotes, no earnings figures, kept as-is). Rendered as static cards, built so a later `GoogleReviewsService` can replace the static data source without touching the template.

**Contact** — Real content found: address (Strada Fabricii de Zahar nr. 8, Târgu Mureș, Mureș, România), phone (+40 749 324 369), hours (Mon–Fri 10:00–22:00, Sat 10:00–20:00, Sun 12:00–18:00), map. Same layout/content, plus a reactive contact form (name, age, phone, email, message, honeypot field) wired to EmailJS — matches the fields already on the live form. Email address to use: see discrepancy flagged in §0.

**Legal pages** (Cookie Policy, GDPR, Terms) — The live links for all three are currently broken (404, see §0). Content will be migrated verbatim once you send it or confirm they should be drafted fresh; either way they get their own route, restyled to match the new design system, meta title/description, and `noindex: false` (crawlable but excluded from the main nav — linked only from the footer, as today).

---

## 6. Header & mobile menu

Desktop: logo left, horizontal nav (Home/About/Studio/Training/Testimonials/Contact), CTA button right.
Mobile (`<768px`): logo + hamburger button (`aria-expanded`, `aria-controls`, 3-bar icon morphing to X), tapping opens a full slide-down/overlay panel with the same nav items stacked, CTA, and social icons — same interaction pattern as your `MarketingWebsite` header, adapted to single-language (no language picker needed).

## 7. Footer

Kept structurally identical to the current site's footer **except**: the ratings block on the right is replaced with three social icons — TikTok, Facebook, Instagram (inline SVG, `target="_blank" rel="noopener noreferrer"`, real handles to be supplied by you before launch — placeholders otherwise). Legal links (Politica Cookies / GDPR / Termeni și Condiții) stay in the footer, routed to the new legal pages.

---

## 8. i18n

`src/assets/i18n/ro.json` holds every string on the site, namespaced by page:

```json
{
  "nav": { "home": "...", "about": "...", "studio": "...", "training": "...", "testimonials": "...", "contact": "..." },
  "seo": { "home": { "title": "...", "description": "..." }, "studio": { ... }, ... },
  "home": { "hero": {...}, "aboutPreview": {...}, "studioPreview": {...}, ... },
  "about": { ... },
  "studio": { "premiumFacilities": {...}, "locations": [ { "city": "...", "address": "...", "phone": "...", "mapsUrl": "...", "photo": "..." } ] },
  "training": { ... },
  "testimonials": { "items": [ { "name": "...", "quote": "..." } ] },
  "contact": { ... },
  "legal": { "cookiePolicy": {...}, "gdpr": {...}, "terms": {...} },
  "footer": { "copyright": "...", "legal": {...}, "social": {...} }
}
```

Every component pulls strings via the `translate` pipe or `TranslateService` — zero hardcoded copy in templates. This is what makes adding a second language later a content task, not a code task.

---

## 9. SEO & structured data (Lighthouse-driven, mobile-first)

- **`SeoService`** sets a unique `<title>`, meta description, canonical URL, and OG/Twitter tags per route (pattern ported from `MarketingWebsite`).
- **`SchemaService`** injects JSON-LD per page:
  - Home: `Organization`, `WebSite`
  - Studio: **two `LocalBusiness` nodes** (one per location, each with `PostalAddress`, `telephone`, `hasMap`, `openingHoursSpecification`)
  - Contact: `LocalBusiness` + `BreadcrumbList`
  - All pages: `BreadcrumbList`
  - Testimonials: `AggregateRating`/`Review` nodes once real testimonial data (and later Google Reviews) is wired in
- `sitemap.xml` + `robots.txt` generated at build time, all legal pages included but the removed Earnings route obviously absent.
- Self-hosted fonts, `font-display: swap`, `<picture>`/WebP images with explicit width/height (CLS control), lazy-loaded below-the-fold images.
- Structured data validated with Google's Rich Results Test before sign-off (per blueprint pitfalls list).

**Targets (Regular tier budget, checked mobile first then desktop):** Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95, JS ≤ 250KB gzipped, CSS ≤ 35KB, LCP < 2.0s, INP < 200ms, CLS < 0.05.

I'll run this through the `website-optimizer` skill once the build is functional, exactly like the `audits/` + `docs/design-audit.md` workflow already established in `MarketingWebsite`.

---

## 10. Accessibility

WCAG 2.1 AA baseline: keyboard-navigable menu and modal, visible focus states, sufficient color contrast in whatever palette is approved, `aria-live` region for form submit status, `prefers-reduced-motion` respected everywhere (route transitions, reveal-on-scroll, hover effects), alt text on every image, semantic landmarks (`header`/`nav`/`main`/`footer`). I'll run the `design:accessibility-review` skill as a dedicated audit pass before sign-off.

---

## 11. Tools & workflow — what you asked for vs. what's actually available here

You named `/caveman`, `/design-sync`, `/web-design-guidelines`, `/canvas-design`, `/codex:adversarial-review`, and `/code-review:code-review`. None of the first four exist in this environment, and the review tools map slightly differently than named. Here's the real mapping and what I'll use instead:

| You asked for | Available equivalent | How I'll use it |
|---|---|---|
| `/design-sync`, `/web-design-guidelines`, `/canvas-design` | `ui-ux-pro-max` (styles/palettes/font pairings/accessibility) + `theme-factory` (theme tokens) | Kickoff step: propose palette, type pairing, and design tokens before any page is built; you approve. |
| `/caveman` | *(nothing maps to this — unclear what it does)* | Tell me what this is meant to do and I'll find or build the closest equivalent. |
| `/codex:adversarial-review` | No standalone "adversarial review" tool exists here. Closest substitute: spawning an independent `general-purpose` sub-agent with no prior context to review a milestone's diff cold, plus `engineering:code-review`. | After each major milestone (Home, Studio incl. locations, remaining pages, SEO/perf pass), run `engineering:code-review` **and** a fresh independent agent review before calling it done. |
| `/code-review:code-review` | `engineering:code-review` (this is the real skill name) | Run after every page/feature is implemented, not just at the end — correctness, a11y, perf, SEO regressions. |

Additional skills I'll bring in without being asked, because they're directly relevant:
- `angular-presentation-blueprints` — the Regular-tier blueprint this whole plan follows.
- `website-optimizer` — Lighthouse audits, mobile-first then desktop, matching your existing `MarketingWebsite/audits` convention.
- `webapp-testing` (Playwright) — functional smoke tests + screenshots per milestone (route transitions, mobile menu, location modal).
- `design:accessibility-review` — dedicated WCAG pass before sign-off.

**If you can tell me what `/caveman` is supposed to do, I'll wire in the right equivalent or build it as a small custom check.**

---

## 12. Build order

1. Confirm palette/type system (`ui-ux-pro-max` + `theme-factory`) and studio-location real data (blockers in §0).
2. Scaffold Angular 21 project, install deps, design tokens (`_tokens.scss`).
3. Layout shell: header (incl. mobile menu), footer, cookie banner, route-transition wrapper.
4. Core services: SEO, Schema, i18n, Email, Modal.
5. Home page (sets the visual language for everything else).
6. About, Training, Testimonials, Contact pages.
7. Studio page: Facilitati Premium card, then locations grid + modal.
8. Legal pages migrated verbatim.
9. Animations pass (route slide with reduced-motion guard, reveal-on-scroll).
10. SEO + JSON-LD pass, sitemap/robots.
11. Performance pass → `website-optimizer` Lighthouse audit, mobile first, then desktop.
12. Accessibility pass → `design:accessibility-review`.
13. Code review pass on the full diff → `engineering:code-review` + independent agent review.
14. Cross-device QA (`webapp-testing`), documentation, handover README.

Every step in 5–10 gets its own `engineering:code-review` pass as it lands, not deferred to step 13 — matches your instruction that "the code will have review for every modification."

---

## 13. Definition of done

- [ ] All 6 main pages + 3 legal pages live at their own routes, no Earnings page/section/numbers anywhere.
- [ ] Slide transition works correctly forward and backward for every adjacent pair in the nav order, with a reduced-motion fallback.
- [ ] Mobile hamburger menu fully keyboard- and screen-reader-accessible.
- [ ] Studio page: Facilitati Premium card present under the hero; location cards capped at 2 per row; modal shows full info/photos/map/contact and traps focus correctly.
- [ ] Footer matches original structure with social icons (TikTok/Facebook/Instagram) replacing the ratings block.
- [ ] All copy sourced from `ro.json`, zero hardcoded strings.
- [ ] Lighthouse: Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95 — mobile and desktop.
- [ ] JSON-LD validated via Rich Results Test.
- [ ] Every milestone passed `engineering:code-review` + one independent agent review.

---

### Note on scraping status

Chrome connected successfully and the full homepage (Home/About/Studio/Training/Testimonials/Câștiguri/Contact anchor-sections, since it's a one-pager) was scraped — that real copy is now folded into §5 above. The only unreachable content is the three legal pages, which 404 on the live site itself (§0, item 1).
