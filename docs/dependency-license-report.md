# BEHINTECK — Dependency & License Report

**Date:** 2026-12-22 · Static site (HTML/CSS/vanilla JS) + native Node backend.
No build step. No npm runtime dependency tree for the site.

## 1. Runtime dependencies (front-end)

| Dependency | Version | Source | License | How used | Fallback when CDN blocked |
|------------|---------|--------|---------|----------|---------------------------|
| GSAP | 3.12.2 | cdnjs CDN (`gsap.min.js`) | Proprietary "Standard No-Charge License" (Webflow) — commercial use permitted; not a standalone license to redistribute code | Hero entrance, ScrollTrigger parallax + reveals | `motion.js` inline fallbacks (vanilla IntersectionObserver reveals) |
| ScrollTrigger | 3.12.2 | cdnjs CDN | Same as GSAP | Pinned/scrub animations (hero parallax) | `motion.js` fallback transform on scroll |
| ScrollToPlugin | 3.12.2 | cdnjs CDN | Same as GSAP | Smooth anchor navigation | Native `scroll-behavior:smooth` |
| Lenis | 1.1.13 | jsdelivr CDN (`lenis.min.js`) | MIT (© 2024 darkroom.engineering) | Smooth scroll | `motion.js` falls back to native scroll |
| AOS | 2.3.4 | jsdelivr CDN | MIT (© 2015 Michał Sajnóg) | Reveal-on-scroll (`[data-aos]`) | `motion.js` has its own `.reveal` fallback + `IntersectionObserver` |
| Three.js | 160 | **vendored** (`js/vendor/three.module.js`, `three-LICENSE.txt` in repo) | MIT (© 2010-2023 Three.js Authors, `three-LICENSE.txt`) | Live hero + 3D viewers (titanium-scene, action-studio, calculator-3d, assemblies, titanium-studio) | Lazy-loaded — site renders fine if Three.js fails |
| Vazirmatn (Persian) | — | **local** (`fonts/Vazirmatn-*.ttf` + `OFL.txt`) | SIL OFL 1.1 | Persian body/headings | CDN fallback exists; the local files are the primary source |
| Inter / JetBrains Mono | — | Google Fonts CDN | SIL OFL 1.1 / OFL | Latin display / mono | Graceful fallback to system fonts |

## 2. Build / test tooling (not shipped)

| Tool | Version | Purpose | License |
|------|---------|---------|---------|
| Node.js (tests) | — | `node --test` harness | — |
| Playwright core (dev) | — | Browser tests in `tests/*.spec.cjs` | Apache-2.0 |
| Chromium / system Chromium | — | Browser engine for tests | — |

(Test tooling is installed in the test sandbox, not shipped, and is never
referenced by the site.)

## 3. Third-party images / media in use

- **Hero + section imagery** — `behinteck/images/hero/*.webp`, `images/products/*.jpg`, etc. — BEHINTECK-owned original renders/stock (per `docs/atlas-assets.md` and the product manifest).
- **Atlas renders** — `behinteck/images/atlas/*.webp` — BEHINTECK-owned, AI-generated 2026-12-22, 4:3 1080×810, no third-party photography.
- **No remote/hot-linked media** in the shipped site. No Pexels/Unsplash/stock URLs.

## 4. What was deliberately NOT added

| Candidate | Why not |
|-----------|---------|
| Swiper / Glide | Atlas is native scroll-snap + JS; no need for a carousel library |
| Lottie | No SVG/Lottie assets; inline SVG icons only |
| shadcn/ui / Magic UI / Aceternity / HyperUI / Uiverse | React / Tailwind systems — wrong framework for this static site |
| Anime.js / Framer Motion | Duplicate what GSAP + AOS + vanilla reveals already cover |

## 5. License posture summary

- GSAP: proprietary no-charge — do not copy GSAP branding, keep notice intact.
- Lenis / AOS / Three.js / Vazirmatn / Inter / JetBrains Mono: MIT / OFL — keep notices.
- Atlas images: BEHINTECK-owned (AI-generated), recorded per-image in `docs/atlas-assets.md`.
- Backend/seed JSON: internal content, no third-party media.
- No third-party code is vendored beyond Three.js r160; everything else is CDN-loaded or hand-written.
