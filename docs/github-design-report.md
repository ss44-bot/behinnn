# BEHINTECK — GitHub Design Research & Reference-to-Implementation Report

**Date:** 2026-12-22 · **Purpose:** master-brief deliverable #7 · **Method:**
repository READMEs, GitHub API license checks, and selective source inspection.
License status below was verified against the GitHub API on 2026-12-22.

**Policy followed throughout:** no repository templates were copied or
vendored. Only design patterns were extracted and implemented natively in
the existing static site (vanilla HTML/CSS/JS + the already-vendored
GSAP/Lenis/AOS/Three.js). Vanilla JS implementations were preferred so no new
dependency, framework, or bundler is introduced. Repositories without an
explicit license are used as **design references only**.

---

## 1. Repository audit

| # | Repository | What it demonstrates | License (API, 2026-12-22) | Reusable? |
|---|------------|----------------------|---------------------------|-----------|
| 1 | [MohammadSami9555/gsap-product-landing-page](https://github.com/MohammadSami9555/gsap-product-landing-page) | Hero intro animation, scroll-triggered section reveals, parallax backgrounds, card hover zoom + glow, sticky nav, active-section tracking. React + GSAP, glass-morphism. | **None (no LICENSE file)** | **Reference only** — pattern ideas, not code |
| 2 | [Relaxkartikey/prior-gsap-animation-portfolio-website-template](https://github.com/Relaxkartikey/prior-gsap-animation-portfolio-website-template) | Canvas frame-by-frame scroll scrub (Apple-style), fixed parallax video sections, clip-path reveal galleries, cinematic preloader, staggered text reveals, dark premium type. Vanilla HTML/CSS/JS, no build step. | **None (no LICENSE file)** | **Reference only** — pattern ideas, not code |
| 3 | [wsmr/UI-HTML-GSAP-scrolltrigger_showcase](https://github.com/wsmr/UI-HTML-GSAP-scrolltrigger_showcase) | 10 self-contained ScrollTrigger techniques: fade-in on scroll, horizontal scroll pinning, parallax, pin & rotate, word-by-word text reveal, scale on scroll, stagger, image wipe reveal, counters, progress indicators (bar + nav dots). Single-file HTML, MIT-branded. | **MIT** | Patterns may be adapted with attribution (MIT) |
| 4 | [P-Sach/scroll-animation-template](https://github.com/P-Sach/scroll-animation-template) | Next.js + GSAP + ScrollTrigger scroll-synced video background, smooth reveals, immersive storytelling composition. | **MIT** | Patterns may be adapted with attribution (MIT); framework not adopted (project is static) |
| 5 | [sadeniemela/velox](https://github.com/sadeniemela/velox) | Pinned horizontal scroll section, Lenis + ScrollTrigger sync via a shared `raf` loop, magnetic CTA hover, word/char text reveals, counters, parallax hero, page-transition animation. Next.js 15 + TS + Tailwind. | **MIT claimed in README; no LICENSE file committed** | **Reference only** — treat as MIT-per-README but do not vendor code |

**Why none of these are vendored:** none of the five is a light-industrial
premium-specialist-metals site; all are dark/gradient/SaaS-forward landing
pages. Their value is structural (patterns), not visual.

**Extra references consulted:** Aceternity UI, Magic UI, shadcn/ui, HyperUI,
Uiverse, 21st.dev — noted in the master audit as **style references only, no
code copied** (the project's framework is static HTML/CSS/vanilla JS, not
React/Tailwind).

---

## 2. Reference-to-implementation table

Mapping of each pattern to where it is actually implemented in the BEHINTECK
site today. “Implemented” = present and verified; “adapted” = new code written
for this brief, inspired by the reference.

| Pattern | Reference | Implemented in BEHINTECK at | Status |
|---------|-----------|------------------------------|--------|
| Hero parallax / scroll-scrub image layers | 1, 2, 5 | `css/style.css` `.hero-media.parallax` + `js/motion.js` (`parallax` init, GSAP `scrub` with vanilla fallback) | Existing |
| Scroll progress indicator | 3 | `#atlas` segment bar + fill animation (`.atlas-segment i`) — the atlas is the brief's showcase for a live, tied-to-state progress indicator | **Adapted (new)** |
| Staggered text reveal | 3, 5 | `js/motion.js` `splitText()` (word-level for Persian) + `.stagger` reveal; atlas slide content uses staggered fade/slide (`.atlas.is-playing`) | Existing + **Adapted (new)** |
| Image reveal / wipe | 2, 3 | Atlas image transitions use scale/opacity/clip-style reveal between slides (`.atlas-stage.is-next-prev .atlas-stage`) | **Adapted (new)** |
| Card hover zoom + glow | 1 | `.fam-card` / `.card` hover `img { transform: scale(1.05) }` (`css/style.css`); atlas stage hover-nudges the render (`.atlas:hover .atlas-image`) | Existing + **Adapted (new)** |
| Card stacking / overlapping layouts | 1, 5 | Atlas two-column stage (image + editorial panel) overlapping the trust bar; hero quick-access dock overlaps the fold | **Adapted (new)** |
| Split-screen editorial layouts | 2 | `#applications` stage + the atlas stage (image left / content right, `dir=rtl` flip) | **Adapted (new)** |
| Counters on scroll | 3, 5 | `js/motion.js` `.counter[data-to]` counter init (hero stats) | Existing |
| Sticky navigation + scrollspy | 1, 2 | Existing navy/glass header (`css/header.css` `.topnav.is-scrolled`); atlas does not re-implement nav | Existing |
| Clip-path / frame reveals | 2, 3 | Header brand badge `.brand-mark` clip-path hexagon (`css/header.css`) | Existing |
| Cinematic autoplay slideshow with pause on hover/manual | 2, 3, 5 (structure) | `js/atlas.js` — independent timing loop, `visibilitychange` + intersection observer, `prefers-reduced-motion` static path, reduced-motion/manual/hover pause, reduced transitions on mobile | **Adapted (new)** |

---

## 3. Explicit non-adoptions (documented, not forgotten)

- **Swiper** — the atlas is a native scroll-snap + JS component; adding a
  carousel library would not be justified.
- **Lottie / SVG motion** — no SVG/Lottie assets in the design; inline SVG is
  used for icons only.
- **shadcn/ui, Magic UI, Aceternity, HyperUI, Uiverse** — React/Tailwind
  component systems; this is a static HTML/CSS/JS project and would import
  incompatible frameworks and dependency trees.
- **Canvas frame-scrub hero** (prior-gsap template) — the existing hero
  already renders a live Three.js scene (Phase 2); replacing it with a 147-frame
  scrub sequence would add hundreds of assets for no visual gain.
- **Horizontal pinned sliders** (velox / scrolltrigger showcase) — not
  needed; the atlas is a cinematic vertical section with a live stage.
- **Parallax fixed video** — no license-clean video source exists; the atlas
  uses verified/original renders instead.

## 4. License posture

- **MIT-licensed references** (`wsmr`, `P-Sach`): patterns may be adapted with
  attribution kept. No source files.js or templates were copied; the atlas and
  scroll patterns are written natively from the pattern in place.
- **Unlicensed references** (`MohammadSami9555`, `Relaxkartikey`,
  `sadeniemela/velox` per committed files): **design references only** — no
  code, no images, no fonts, no video are taken from them.
- **Assets of the atlas** are BEHINTECK-owned original renders, per
  `docs/atlas-assets.md`. None are the images, videos or fonts of any
  reference repository.

**Attribution statement (required for MIT references):** design inspiration
taken from `wsmr/UI-HTML-GSAP-scrolltrigger_showcase` (MIT) and
`P-Sach/scroll-animation-template` (MIT). Inspired patterns were implemented
as original code.
