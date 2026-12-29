# BEHINTECK — Master Brief Audit, Resource Manifest & Implementation Plan

Prepared 2026-12-22 against the existing repository as it stands today.
This document is the mandatory audit + plan gate for the “Premium Industrial
Digital Experience” master brief. It is also the reusable resource manifest.

All existing pages, routes, data and bilingual functionality are preserved.
No re-platforming, no rewrite, no new dependencies without justification.

---

## 0. Deliverable reports (added 2026-12-22)

- `docs/github-design-report.md` — required GitHub research: 5 named repositories
  + license verification, per-repository pattern extraction, reference-to-implementation table, non-adoptions, attribution posture.
- `docs/dependency-license-report.md` — every front-end/tooling dependency with version, source, license and fallback.
- `docs/atlas-assets.md` — asset manifest with rights status and alt text.

## 1. Existing project audit

**Architecture.** Static site (HTML/CSS/vanilla JS + optional Three.js) with a
small Node backend for RFQ/newsletter capture (`backend/`). No framework.
Single source of truth: `behinteck/` (static) + `backend/seed/public.json`
(seeded form of the catalog).

**Routes (28 pages, all `.html`):** index, products, catalog, compare, grade,
grades, grades-standards, standards, standard, product, products, industry,
industries, materials, material-titanium, about, company, careers, manufacturing,
quality, contact, rfq, thank-you, sitemap, disclaimer, privacy, terms, about/
legal.

**Homepage composition (index.html):** hero stage (`.ti-stage`), trust bar,
interactive `#applications` explorer (3 exploded-view scenes), material
families, industries home, CTA band, footer. All text carries `data-i18n` keys;
bilingual fa (RTL default) / en (LTR) via `js/site.js`; language persists in
`localStorage["bh-lang"]`.

**Data (js/data.js, js/datasets.js, backend/seed/public.json):**
- 8 families + ~40 products (with images, grades, standards).
- 6 grades (verification-style notes; no price fields).
- 20+ standards.
- 5 verified industries: IND-006 (Medical), IND-008 (General Manufacturing),
  IND-013 (Desalination & Water), IND-019 (Architecture & Consumer),
  IND-020 (Electrochemical/Water).
- 3 interactive applications (rotor / hip replacement / shock joint) — these are
  **illustrative concepts**, not manufacturing claims.

**Imagery (images/):** 42 product photos (webp/jpg, local), 5-6 ind-*.jpg
(chemical/automotive/medical/marine), aerospace/energy/engineering dark renders
(not used in the brief style), 3 website-owned scene renders. Fonts: Vazirmatn
(local, OFL), Inter & JetBrains Mono (CDN).

**Existing motion:** GSAP ScrollTrigger + AOS + Lenis (CDN, degraded when CDN is
blocked) + vanilla JS reveals. Hero live canvas (Three.js r160, vendored).
Interactive applications viewer + industry player (3D).

**Known issues / incomplete sections:**
- `#applications` section is hidden until content is injected
  (`hidden` attribute flipped by JS) — it is empty without JS.
- CDN-blocked visitors lose GSAP/AOS/Lenis (motion.js has fallbacks — kept).
- No visual asset manifest exists. Right-track images for Aerospace, Energy,
  Sports & Consumer are missing or do not match the light industrial style.
- `industries.html` images are hard-coded into a per-page script block rather
  than derived from data — preserve, do not silently extend here.

**Broken links / retired imagery:** hero uses a single scene render
(images/hero/scene-premium.webp) — consistent; no retired imagery remains in the UI. The legacy render script (scripts/render-hero-images.cjs) still regenerates scene-wide.webp for the live-scene harness; that artifact is not referenced by the site. The
24 × JSON keys for retired hero text (tiTitle/tiProducts/tiScroll/tiSkip) are
no-ops and remain for back-compat.

## 2. Resource compatibility & licensing audit

| Resource | Version | Source | License | Compatibility | Depends on | Used for |
|---|---|---|---|---|---|---|
| GSAP + ScrollTrigger | 3.12.2 | cdnjs CDN | Webflow proprietary “Standard No-Charge License” (effective Apr 30, 2025, v3.13+); commercial use permitted, visual-animation builders excluded | Works (plain JS, no framework) | none (CDN) | Scroll triggers, timelines |
| Lenis | 1.1.13 | jsdelivr CDN | MIT (darkroomengineering/lenis, © 2024) | Works (plain JS) | none | Smooth scroll |
| AOS | 2.3.4 | jsdelivr CDN | MIT (© 2015 Michał Sajnóg) | Works (plain JS) | none | Reveal-on-scroll |
| Swiper | — | — | MIT | **Not adopted** (see §3) | | |
| Three.js | 160 | `behinteck/js/vendor/three.module.js` (vendored) | MIT (© 2010-2023 Three.js Authors, `three-LICENSE.txt` in repo) | Works; vendored so no CDN dependency | none | Live hero + 3D viewers |
| Lottie | — | — | Apache-2.0 / MIT-ish | **Not adopted** (no SVG/motion assets in use) | | |
| Vazirmatn (local) | OFL 1.1 | `behinteck/fonts/`, `OFL.txt` kept | SIL Open Font License 1.1 | Works (self-hosted) | none | Persian type |
| Inter + JetBrains Mono | — | Google Fonts CDN | SIL OFL 1.1 / OFL | Works; degraded gracefully when CDN blocked | CDN | Latin/display type |
| Aceternity / Magic UI / shadcn / HyperUI / Uiverse / 21st.dev | — | website references only | Various (MIT-style) | **Design references only** — no code copied | | — |

**Decisions** (do not add these): Swiper (Carousel is a simple, local
component — native scroll-snap + JS, no new dep), Lottie (no SVG/Lottie assets
in this design; inline SVG stays), shadcn/ui (React-based, wrong framework for
this static project), Aceternity/MagicUI (copy-favicon style references only),
new npm dependencies.

**Attribution:** Three.js MIT (notice in `three-LICENSE.txt`), Lenis MIT
(© 2024 darkroom.engineering), AOS MIT (© 2015), Vazirmatn OFL 1.1
((`OFL.txt` in-repo). GSAP: proprietary no-charge license — do not remove/
alter GSAP branding notices.

## 3. Implementation plan (small, testable phases)

- **Phase 1 — Audit + manifest** (this document).
- **Phase 2 — Hero/header redesign** (already in progress; slides into the
  master brief: glass header on scroll, entrance choreography, live billet
  scene, quick-access dock).
- **Phase 3 — Titanium Applications Atlas** (DONE, verified 2026-12-22) —
  8-family cinematic slideshow live on the homepage in fa/en, RTL-aware,
  reduced-motion static, lazy-loaded, mobile-verified. Files:
  `behinteck/js/atlas.js`, `css/atlas.css`, `tests/atlas.spec.cjs`,
  `docs/atlas-assets.md`.
- **Phase 4 — Remaining sections** (materials, industries, CTA) — out of scope
  for this pass; documented, not silently rewritten.

**Phase 3 — Visual Application Atlas (this document’s primary deliverable):**
- 8 families: Aerospace, Medical, Chemical Processing, Marine, Energy,
  Automotive, Industrial Machinery, Sports & Consumer.
- Premium light industrial 3D renders as cards (generate original AI-rendered
  4:3 images where no verifiable licensed photo exists).
- Card: high-quality image (4:3) + industry name + component name + short
  technical description + titanium product forms + optional technical details +
  related material grades + Explore Application CTA.
- Cinematic slideshow (6–8s/slide, smooth transitions, subtle zoom, staggered
  text reveal, progress indicator, prev/next/pause/play controls, pause on
  hover/manual interaction, respect prefers-reduced-motion, responsive).
- Every card carries a **verified vs illustrative** status. No fabricated
  grades or standards.
- Store assets locally in `behinteck/images/atlas/<card-id>.webp`.
- Meaningful alt text, `loading="lazy"` for non-first slides.
- i18n (fa/en) + RTL; no layout overflow at any width.

**Asset manifest (Phase 3)** — recorded below and in `docs/atlas-assets.md`.

**Status 2026-12-22:** 8/8 cards live, all visual checks green; 4/4 atlas tests,
28/28 catalog-review, 13/13 site-quality, 8/8 weight/preview — suite green.

## 4. Risks & mitigations

| Risk | Mitigation |
|---|---|
| AI-generated imagery misrepresented as documentary evidence | Cards are labelled “Illustrative render”; manifest records generation method + rights status. Never claim a component is in production. |
| Fabricated grade/standard claims | Cards only surface verified grades/standards from `data.js` (e.g. Medical: GRD-004/005/009, ASTM F67/F136). Illustrative cards surface no grade claims. |
| CDN blocking breaks motion | Vanilla-JS fallbacks; AOS/GSAP/Lenis absence is tolerated; the atlas works with zero CDN. |
| Reduced-motion users get nothing | Slideshow disabled, manual controls only; images static but fully loaded. |
| Mobile 320px overflow | Layout verified at 320–1440; `overflow-x` clipping; cards stack. |
| New dependencies | None added — native scroll-snap + JS + existing vendored Three.js. |

## 5. Open questions for the owner

1. Permitted license for the AI-generated render images: BEHINTECK-owned by
   default; the manifest and alt text record this.
2. Whether the Atlas should replace the existing interactive `#applications`
   explorer — recommendation: keep it (they complement), do not delete.
3. Whether the empty “#applications” section should be hidden without JS —
   it currently is; reserved as a no-JS fallback note.
