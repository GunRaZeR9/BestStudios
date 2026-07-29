# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Prospective webcam models in and around Târgu Mureș (and reachable region, e.g. Brașov)
considering whether to apply and train at this studio. No secondary audience — the site is
not designed for partners, press, or existing-model self-service; those are out of scope.

## Product Purpose

Rebuild of `beststudiostargumures.ro`: a multi-page marketing site for a webcam-modeling
studio that helps a prospective model evaluate the studio and decide to apply, presented as
a professional production studio rather than an earnings-first recruitment funnel.

## Positioning

Combined positioning, no single dominant claim — premium physical facilities (4K rooms,
soundproofing, professional lighting), a structured training program (2-week paid onboarding
+ ongoing 1:1 mentoring), and trust/track record (8+ years experience, real testimonials)
together form the case for choosing this studio over another in the region. Do not compress
this into one headline claim in future work.

## Operating Context

- Two physical studio locations: Târgu Mureș (confirmed — Strada Fabricii de Zahar nr. 8,
  phone +40 749 324 369, hours Mon–Fri 10:00–22:00 / Sat 10:00–20:00 / Sun 12:00–18:00) and
  Brașov (placeholder only, `confirmed: false` until real address/phone/photos arrive).
- Contact funnel: reactive form (name, age, phone, email, message, honeypot) → EmailJS.
- Training is a real in-person program (2 weeks structured + ongoing mentoring), not just
  content marketing.
- Testimonials are intended to later connect to a live Google Reviews/Places feed; current
  build ships static testimonials shaped so that integration can drop in without a redesign.

## Capabilities and Constraints

- Angular 21, standalone + zoneless, SCSS, full SSG (`outputMode: "static"`), 9 prerendered
  routes, no runtime server.
- Romanian only at launch, built on an i18n architecture (`@ngx-translate/core`) so a second
  language is a content-only addition later — never hardcode copy in templates.
- No dollar/RON figures anywhere on the site (deliberate scrub from the source site's
  earnings-forward framing) — durable constraint, not just a launch-content note.
- No CMS, no NgModules, no third-party UI kit.
- `@angular/animations` is deprecated in Angular 21 (removed in 22) — used only for the
  route-slide transition; migrate to `animate.enter`/`animate.leave` before taking Angular 22.

## Brand Commitments

- Name: **Best Studios** (Târgu Mureș). Domain: `beststudiostargumures.ro`.
- Tone: professional studio/production company — explicitly not a "become a model, earn $X"
  recruitment pitch. Facts stay; hype framing (e.g. "Transformă-ți pasiunea în profit") is
  softened without changing what's true.
- Photography category: studio interiors, beauty/styling stations, professional equipment —
  no explicit or suggestive imagery.
- Social: TikTok, Facebook, Instagram (real handles not yet supplied — see Evidence gaps).

## Evidence on Hand

- Real, scraped homepage copy (About "8+ years experience" narrative, trust cards, Training's
  2-week curriculum, Studio's "Facilitati Premium" list) — already folded into the current
  build's `ro.json`.
- Real testimonials: Alexandra M., Maria D., Andreea P., Iulia R. (static quotes, no figures).
- Confirmed Târgu Mureș address/phone/hours (above).
- **Gaps future work must not fabricate:** Brașov address/phone/photos, real social handles
  (currently bare `tiktok.com`/`facebook.com`/`instagram.com` placeholders), real studio
  photography (currently generated SVG placeholders), legal-page text (drafted fresh by this
  project since the live site's legal pages 404; carries a visible "needs legal review"
  notice until a lawyer signs off), live EmailJS credentials.

## Product Principles

1. Subtlety over hype: every page reads as a professional studio, not a recruitment funnel —
   no earnings figures, ever.
2. Trust is composite, not singular: facilities + training + testimonials must each show up
   somewhere; don't let one crowd out the others.
3. i18n-first: Romanian is the only shipped language, but nothing is hardcoded outside
   `ro.json`.
4. Static by default: content is prerendered; anything dynamic (reviews, second location)
   is designed to slot in later without a rebuild.
5. Accessibility and SEO are non-negotiable floors (WCAG 2.1 AA, Lighthouse a11y/SEO 100),
   not optimization targets to trade off against visual ambition.

## Accessibility & Inclusion

WCAG 2.1 AA baseline, already verified via axe-core with 0 violations across all routes and
interactive states (modal-open, mobile-menu-open). Any redesign must not regress this.
