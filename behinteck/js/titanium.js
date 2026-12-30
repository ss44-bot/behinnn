/* ==========================================================================
   BEHINTECK — hero stage
   Cinematic entrance choreography · quick-access dock · header scroll state
   · subtle parallax. Lightweight, static-image based by design.
   Reduced motion: static poster, no motion.
   ========================================================================== */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* staggered reveal order: [selector, baseMs, stepMs for multiple elements] */
  var STAGE_REVEAL = [
    [".ti-eyebrow", 90],
    [".ti-line", 260, 170],
    [".ti-desc", 580],
    [".ti-actions", 700],
    [".ti-bg", 130],
    [".ti-indicators", 800],
    [".hero-media", 900],
    [".ti-dock-wrap", 1320]
  ];

  function init() {
    var stage = document.querySelector(".ti-stage");
    if (!stage) return;

    var media = stage.querySelector(".hero-media");
    // Read the direction lazily: the markup defaults to RTL (site.js applies the
    // saved/last language on DOMContentLoaded), so a value captured at parse
    // time would be stale.
    var isRTL = function () { return document.documentElement.getAttribute("dir") === "rtl"; };

    /* ---------- header: transparent floating → glass on scroll ---------- */
    var onHeaderScroll = function () {
      var header = document.querySelector(".site-header");
      if (!header) return;
      header.classList.toggle("scrolled", window.scrollY > 24);
    };
    onHeaderScroll();
    window.addEventListener("scroll", onHeaderScroll, { passive: true });

    /* ---------- floating buttons hidden while the hero is in view ---------- */
    var inFrame = false;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        inFrame = entries[0].isIntersecting;
        stage.classList.toggle("in-frame", inFrame);
      }, { rootMargin: "-18% 0px 0px 0px" }).observe(stage);
    } else {
      stage.classList.add("in-frame"); inFrame = true;
    }

    /* ---------- entrance choreography ----------
       The header is injected by site.js on DOMContentLoaded, which can run
       after this module — wait briefly for it, then reveal the whole hero. */
    var waitTries = 0;
    function revealAll() {
      stage.classList.add("ti-ready");
      STAGE_REVEAL.forEach(function (entry) {
        var selector = entry[0], base = entry[1] || 0, step = entry[2] || 0;
        stage.querySelectorAll(selector).forEach(function (el, i) {
          setTimeout(function () { el.classList.add("ti-in"); }, base + step * i);
        });
      });
      if (!reduced && media) {
        setTimeout(function () {
          media.classList.add("ti-sweep");
          setTimeout(function () { media.classList.remove("ti-sweep"); }, 1700);
        }, 1900);
      }
    }
    if (reduced) {
      // Static fallback: everything at once, no animation.
      stage.classList.add("ti-ready", "ti-reduced");
      stage.querySelectorAll(".ti-eyebrow, .ti-line, .ti-desc, .ti-actions, .ti-indicators, .hero-media, .ti-dock-wrap").forEach(function (el) { el.classList.add("ti-in"); });
      revealAll();
      (function waitHeader() {
        var header = document.querySelector(".site-header");
        if (header) { header.classList.add("ti-in"); return; }
        setTimeout(waitHeader, 80);
      })();
    } else {
      // Only hide content while the animation will actually run, so a broken
      // script or a browser with no JS leaves the content fully visible.
      document.documentElement.classList.add("ti-anim");
      (function waitHeaderAndReveal() {
        var header = document.querySelector(".site-header");
        if (!header) {
          if (waitTries++ < 40) { setTimeout(waitHeaderAndReveal, 50); return; }
          // site.js never injected — reveal anyway rather than staying hidden.
          revealAll();
          return;
        }
        header.classList.add("ti-in");
        revealAll();
      })();
    }

    /* ---------- dock: 6 items + RTL-aware scroll controls ---------- */
    var track = stage.querySelector("#tiDockTrack");
    var btnPrev = stage.querySelector(".ti-dock-prev");
    var btnNext = stage.querySelector(".ti-dock-next");
    function trackPos() {
      var s = track.scrollLeft || 0;
      return isRTL() ? -Math.min(0, s) : s; // 0 → max, magnitude from the reading start
    }
    function updateArrows() {
      if (!track) return;
      var max = Math.max(0, track.scrollWidth - track.clientWidth);
      var pos = Math.min(Math.abs(trackPos()), max);
      var atStart = pos <= 1;
      var atEnd = Math.abs(max - pos) <= 1;
      if (btnPrev) {
        btnPrev.toggleAttribute("disabled", atStart);
        btnPrev.setAttribute("aria-disabled", String(atStart));
      }
      if (btnNext) {
        btnNext.toggleAttribute("disabled", atEnd);
        btnNext.setAttribute("aria-disabled", String(atEnd));
      }
    }
    function scrollBy(dir) {
      if (!track) return;
      var step = Math.max(80, track.clientWidth * 0.72);
      var delta = isRTL() ? (dir === "next" ? -step : step) : (dir === "next" ? step : -step);
      track.scrollBy({ left: delta, behavior: reduced ? "auto" : "smooth" });
    }
    if (btnPrev) btnPrev.addEventListener("click", function () { scrollBy("prev"); });
    if (btnNext) btnNext.addEventListener("click", function () { scrollBy("next"); });
    if (track) {
      track.addEventListener("scroll", updateArrows, { passive: true });
      window.addEventListener("resize", updateArrows, { passive: true });
      setTimeout(updateArrows, 900);
      setTimeout(updateArrows, 2200);
    }
    updateArrows();

    /* ---------- 3D tilt + scroll parallax (one rAF loop, pointer-fine, non-reduced) ---------- */
    var mediaEl = stage.querySelector(".hero-media");
    var copyEl = stage.querySelector(".ti-copy");
    var finePointer = window.matchMedia("(pointer: fine)").matches && !reduced;
    var tiltTarget = { rx: 0, ry: 0 }, tiltCur = { rx: 0, ry: 0 };
    var targetMedia = 0, targetCopy = 0, curMedia = 0, curCopy = 0;
    var queued = false, rafIdle = 0;

    function tick() {
      tiltCur.rx += (tiltTarget.rx - tiltCur.rx) * 0.09;
      tiltCur.ry += (tiltTarget.ry - tiltCur.ry) * 0.09;
      curMedia += (targetMedia - curMedia) * 0.12;
      curCopy += (targetCopy - curCopy) * 0.12;
      if (mediaEl) {
        mediaEl.style.transform = "perspective(1100px) rotateX(" + tiltCur.rx.toFixed(3) + "deg) rotateY(" + tiltCur.ry.toFixed(3) + "deg) translate3d(0," + (-curMedia).toFixed(2) + "px,0)";
      }
      if (copyEl) copyEl.style.transform = "translate3d(0," + (-curCopy).toFixed(2) + "px,0)";
      var live = Math.abs(tiltTarget.rx - tiltCur.rx) > 0.02 || Math.abs(tiltTarget.ry - tiltCur.ry) > 0.02 || Math.abs(curMedia - targetMedia) > 0.15 || Math.abs(curCopy - targetCopy) > 0.15;
      if (live) rafIdle = requestAnimationFrame(tick);
      else rafIdle = 0;
    }
    function ensureTick() {
      if (!rafIdle) rafIdle = requestAnimationFrame(tick);
    }

    if (finePointer && mediaEl) {
      stage.addEventListener("pointermove", function (e) {
        var r = mediaEl.getBoundingClientRect();
        if (!r.width) return;
        var px = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        var py = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        tiltTarget.ry = Math.max(-1, Math.min(1, px)) * 5.2;
        tiltTarget.rx = Math.max(-1, Math.min(1, py)) * -4.2;
        ensureTick();
      }, { passive: true });
      stage.addEventListener("pointerleave", function () {
        tiltTarget.rx = 0; tiltTarget.ry = 0;
        ensureTick();
      }, { passive: true });
    }
    if (!reduced) {
      function onScroll() {
        if (queued) return;
        queued = true;
        requestAnimationFrame(function () {
          queued = false;
          var max = stage.offsetHeight || 1;
          var p = Math.min(1, window.scrollY / max);
          targetMedia = p * 46;
          targetCopy = p * 18;
          ensureTick();
        });
      }
      window.addEventListener("scroll", onScroll, { passive: true });
    }

  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
