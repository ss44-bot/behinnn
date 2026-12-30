/* ==========================================================================
   BEHINTECK — auto-motion showcase
   Industries cinematic auto-slideshow · applications auto-tour ·
   hero dock auto-scroll · products marquee + details modal.
   Everything pauses on hover/focus/visibilitychange and is disabled
   entirely under prefers-reduced-motion.
   ========================================================================== */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var hoverCapable = function () { return window.matchMedia("(hover: hover)").matches; };
  var lang = function () { return document.documentElement.lang === "fa" ? "fa" : "en"; };
  var t = function (fa, en) { return lang() === "fa" ? fa : en; };

  /* restartable pause-aware interval ------------------------------ */
  function autoTimer(ms, fire) {
    var paused = false, timerId = null;
    function arm() {
      if (timerId) window.clearTimeout(timerId);
      timerId = window.setTimeout(function () {
        timerId = null;
        if (!paused && !document.hidden) fire();
        arm();
      }, ms);
    }
    function pause() { paused = true; if (timerId) { window.clearTimeout(timerId); timerId = null; } }
    function resume() { if (!paused) return; paused = false; arm(); }
    arm();
    return {
      fireNow: function () { fire(); timerId = null; arm(); },
      pause: pause,
      resume: resume,
      restart: function () { arm(); }
    };
  }

  /* ---------- industries cinematic auto slideshow ---------- */
  function initIndustries() {
    var stage = document.querySelector("#indCineStage");
    if (!stage) return;
    var scenes = [].slice.call(stage.querySelectorAll(".ind-cine-scene"));
    if (!scenes.length) return;
    var counterNum = stage.querySelector(".ind-cine-counter b");
    var progress = stage.querySelector(".ind-cine-progress i");
    var prevBtn = stage.querySelector('[data-dir="prev"]');
    var nextBtn = stage.querySelector('[data-dir="next"]');
    var autoBtn = stage.querySelector(".ind-cine-auto");

    var AUTO_MS = 6800;
    var current = -1;
    var hovering = false, focusing = false, toggled = false;
    var timer = null;

    function sceneIndex(i) { return ((i % scenes.length) + scenes.length) % scenes.length; }

    function effectivePaused() { return toggled || hovering || focusing; }

    function restartProgress() {
      if (!progress) return;
      progress.style.animation = "none";
      void progress.offsetWidth;
      progress.style.animation = "";
    }

    function drawAutoBtn() {
      if (!autoBtn) return;
      var paused = effectivePaused() || document.hidden;
      autoBtn.setAttribute("data-paused", String(paused));
      autoBtn.setAttribute("aria-label", paused ? t("اجرای نمایش خودکار", "Resume auto-play") : t("توقف نمایش خودکار", "Pause auto-play"));
      autoBtn.innerHTML = paused
        ? '<svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4l12 8-12 8z"/></svg>'
        : '<svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 5v14M17 5v14"/></svg>';
    }

    function setScene(i, restart) {
      current = sceneIndex(i);
      scenes.forEach(function (scene, k) {
        var active = k === current;
        scene.setAttribute("data-active", String(active));
        scene.removeAttribute("aria-hidden");
        scene.removeAttribute("tabindex");
        // inert removes inactive scenes from keyboard focus and the a11y tree
        if (active) scene.removeAttribute("inert");
        else scene.setAttribute("inert", "");
      });
      if (counterNum) counterNum.textContent = String(current + 1).padStart(2, "0");
      restartProgress();
      tickAuto();
      if (restart && !reduce.matches) timer && timer.restart();
      drawAutoBtn();
    }

    function tickAuto() {
      if (!timer) return;
      if (effectivePaused() || document.hidden) timer.pause();
      else timer.resume();
      if (progress) progress.style.animationPlayState = effectivePaused() || document.hidden ? "paused" : "running";
      drawAutoBtn();
    }

    // On narrow viewports (and reduced motion) the section shows as a static
    // grid — a carousel would clip tall scene copy and aria-hidden inactive
    // scenes, so we take the static presentation over there too.
    var narrowMq = window.matchMedia("(max-width: 760px)");

    function staticMode() { return reduce.matches || narrowMq.matches; }

    function applyStatic() {
      var statics = staticMode();
      var slides = stage.querySelector(".ind-cine-slides");
      if (statics) {
        if (timer) timer.pause();
        slides.classList.add("is-static");
        scenes.forEach(function (scene) {
          scene.setAttribute("data-active", "true");
          scene.removeAttribute("aria-hidden"); scene.removeAttribute("tabindex"); scene.removeAttribute("inert");
        });
        if (progress) progress.style.display = "none";
        var hud = stage.querySelector(".ind-cine-hud");
        if (hud) hud.style.display = "none";
      } else {
        slides.classList.remove("is-static");
        scenes.forEach(function (scene) { scene.removeAttribute("tabindex"); scene.removeAttribute("inert"); });
        if (progress) progress.style.display = "";
        var hud2 = stage.querySelector(".ind-cine-hud");
        if (hud2) hud2.style.display = "";
        if (!timer && !reduce.matches) timer = autoTimer(AUTO_MS, function () { setScene(current + 1, false); });
        else if (timer) { timer.pause(); }
        setScene(current < 0 ? 0 : current, false);
      }
    }

    if (!staticMode()) {
      timer = autoTimer(AUTO_MS, function () { setScene(current + 1, false); });
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { setScene(current - 1, true); });
    if (nextBtn) nextBtn.addEventListener("click", function () { setScene(current + 1, true); });

    if (autoBtn) {
      autoBtn.addEventListener("click", function () {
        toggled = !toggled;
        drawAutoBtn();
        if (!toggled && !hovering && !focusing && !document.hidden) {
          if (timer) timer.resume();
          else if (!reduce.matches) timer = autoTimer(AUTO_MS, function () { setScene(current + 1, false); });
        } else {
          if (timer) timer.pause();
          if (progress) progress.style.animationPlayState = "paused";
        }
      });
    }

    if (hoverCapable()) {
      stage.addEventListener("pointerenter", function () { hovering = true; tickAuto(); });
      stage.addEventListener("pointerleave", function () { hovering = false; tickAuto(); });
    }
    stage.addEventListener("focusin", function () { focusing = true; tickAuto(); });
    stage.addEventListener("focusout", function () { focusing = false; tickAuto(); });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { if (timer) timer.pause(); if (progress) progress.style.animationPlayState = "paused"; }
      else tickAuto();
      drawAutoBtn();
    });

    setScene(0, false);

    applyStatic();
    if (reduce.addEventListener) reduce.addEventListener("change", function () { applyStatic(); });
    if (narrowMq.addEventListener) narrowMq.addEventListener("change", function () { applyStatic(); });
  }

  /* ---------- applications auto-tour ---------- */
  function initTour() {
    var grid = document.querySelector(".act-grid");
    if (!grid || reduce.matches) return;
    var cards = [].slice.call(grid.querySelectorAll(".act-card"));
    if (!cards.length) return;
    var current = 0;

    function paint() {
      cards.forEach(function (c, i) { c.classList.toggle("is-active", i === current); });
    }
    paint();

    var timer = autoTimer(4600, function () {
      current = (current + 1) % cards.length;
      paint();
    });

    var band = document.querySelector(".act-band");
    if (band) {
      band.addEventListener("pointerenter", function () { timer.pause(); });
      band.addEventListener("pointerleave", function () { timer.resume(); });
      band.addEventListener("focusin", function () { timer.pause(); });
      band.addEventListener("focusout", function () { timer.resume(); });
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) timer.pause();
      else timer.resume();
    });
  }

  /* ---------- hero dock auto-scroll ---------- */
  function initDockAuto() {
    var track = document.querySelector("#tiDockTrack");
    if (!track || reduce.matches) return;
    var rtl = document.documentElement.getAttribute("dir") === "rtl";

    // detect scrollLeft model (modern browsers allow positive RTL scrollLeft)
    var maxPos = function () { return Math.max(0, track.scrollWidth - track.clientWidth); };
    var s0 = track.scrollLeft;
    track.scrollLeft = 1;
    var probe = track.scrollLeft;
    track.scrollLeft = s0;
    var modern = probe >= 1;

    function itemStep() {
      var first = track.querySelector(".ti-dock-item");
      return first ? first.offsetWidth + 4 : Math.max(90, track.clientWidth * 0.5);
    }
    function currentDistance() {
      // distance content has been scrolled away from the reading start
      var first = track.querySelector(".ti-dock-item");
      if (!first) return Math.abs(track.scrollLeft);
      var cr = track.parentElement.getBoundingClientRect();
      var r = first.getBoundingClientRect();
      return rtl ? (cr.right - r.right) : (r.left - cr.left);
    }
    function setDistance(d) {
      var max = maxPos();
      var target = Math.max(0, Math.min(max, d));
      var desired = (rtl && !modern) ? -target : target;
      track.scrollTo({ left: desired, behavior: "smooth" });
    }
    function step() {
      var max = maxPos();
      var d = currentDistance();
      if (max <= 0) return;
      if (d >= max - 2) { setDistance(0); return; }
      setDistance(d + itemStep());
    }

    var paused = false;
    var timer = autoTimer(4200, step);

    var dock = track.closest(".ti-dock");
    if (dock) {
      dock.addEventListener("pointerenter", function () { paused = true; timer.pause(); });
      dock.addEventListener("pointerleave", function () { paused = false; timer.resume(); });
      dock.addEventListener("focusin", function () { paused = true; timer.pause(); });
      dock.addEventListener("focusout", function () { paused = false; timer.resume(); });
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) timer.pause();
      else if (!paused) timer.resume();
    });
  }

  /* ---------- continuous product marquee + details modal ---------- */
  function initProductModal() {
    var modal = document.getElementById("productModal");
    if (!modal) return;
    var items = [].slice.call(document.querySelectorAll(".prod-item"));
    if (!items.length) return;
    var DATA = window.BEHINTECK && window.BEHINTECK.products ? window.BEHINTECK.products : [];
    var langNow = function () { return lang(); };

    var imgEl = modal.querySelector("#prodModalImg");
    var idEl = modal.querySelector("#prodModalId");
    var nameEl = modal.querySelector("#prodModalName");
    var stdKicker = modal.querySelector("#prodModalStdKicker");
    var stdEl = modal.querySelector("#prodModalStd");
    var descEl = modal.querySelector("#prodModalDesc");
    var eyebrow = modal.querySelector("#prodModalEyebrow");
    var link = modal.querySelector("#prodModalLink");
    var noteEl = modal.querySelector("#prodModalNote");
    var closeBtn = modal.querySelector("#prodModalClose");
    var lastTrigger = null;

    function render(product) {
      if (!product) return;
      var fa = langNow() === "fa";
      var imgSrc = product.img ? "images/" + product.img : "";
      imgEl.src = imgSrc;
      imgEl.alt = product.fa || product.name || "";
      eyebrow.textContent = fa ? "محصول شاخص" : "Featured product";
      idEl.textContent = product.id;
      nameEl.textContent = (fa && product.fa) ? product.fa : (product.name || "");
      stdKicker.textContent = fa ? "استاندارد مرجع" : "Reference standard";
      stdEl.textContent = product.std || "";
      descEl.textContent = (fa && product.desc_fa) ? product.desc_fa : (product.desc_en || product.desc_fa || "");
      link.href = "product.html?id=" + encodeURIComponent(product.id);
      link.querySelector("#prodModalCtaText").textContent = fa ? "مشاهده محصول" : "View product";
      var grades = Array.isArray(product.grades) && product.grades.length ? product.grades.length : 0;
      var stdNote = product.verification || "";
      noteEl.textContent = fa
        ? "گریدهای معمول: " + grades + (stdNote ? " · " + stdNote : "")
        : grades + " grade(s) listed" + (stdNote ? " · " + stdNote : "");
      closeBtn.setAttribute("aria-label", fa ? "بستن" : "Close");
    }

    function focusables() {
      return Array.prototype.slice.call(
        modal.querySelectorAll("button, a[href], [tabindex]:not([tabindex=\"-1\"])")
      ).filter(function (el) { return !el.hasAttribute("disabled"); });
    }

    function bindItemClicks() {
      [].slice.call(document.querySelectorAll(".prod-item")).forEach(function (item) {
        item.addEventListener("click", function () {
          var id = item.getAttribute("data-product");
          var product = DATA.find(function (p) { return p.id === id; });
          if (!product) return;
          render(product);
          lastTrigger = item;
          if (typeof modal.showModal === "function") modal.showModal();
          else modal.setAttribute("open", "");
          if (closeBtn) closeBtn.focus();
        });
      });
    }

    bindItemClicks();
    // expose a rebinder so a language switch can refresh the marquee items
    modal.__bhRebindItems = bindItemClicks;

    modal.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var list = focusables();
      if (!list.length) { e.preventDefault(); return; }
      var first = list[0], last = list[list.length - 1];
      var active = document.activeElement;
      if (e.shiftKey && (active === first || !modal.contains(active))) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && (active === last || !modal.contains(active))) {
        e.preventDefault(); first.focus();
      }
    });

    closeBtn.addEventListener("click", function () { modal.close(); });
    modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
    modal.addEventListener("close", function () {
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
      lastTrigger = null;
    });
    // Escape: native close fires the close event; this guards non-native dialogs
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.open && typeof modal.close === "function") modal.close();
    });
  }

  /* ---------- featured products: build the marquee from catalog data ---------- */
  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function stdCode(std) {
    if (!std) return "";
    var m = /(ASTM\s+[A-Za-z0-9()./-]+)/i.exec(std);
    if (m) return m[1];
    var s = String(std).split(";")[0].trim();
    return s.length <= 32 ? s : s.slice(0, 31).trim() + "\u2026";
  }

  var FEATURED_IDS = ["TI-BAR-001", "TI-SHEET-001", "TI-PIPE-001", "TI-FORG-002", "TI-FAST-001", "TI-POW-001", "TI-WIRE-001", "TI-NITI-001", "TI-MESH-001", "TI-CLAD-001"];

  function buildFeaturedProducts() {
    var track = document.getElementById("prodStripTrack");
    if (!track) return;
    var DATA = window.BEHINTECK && window.BEHINTECK.products ? window.BEHINTECK.products : null;
    if (!DATA) return;
    var fa = document.documentElement.lang === "fa";
    var items = [];
    FEATURED_IDS.forEach(function (id) {
      var p = DATA.find(function (x) { return x.id === id; });
      if (!p) return;
      var name = fa ? (p.fa || p.name || id) : (p.name || p.fa || id);
      var std = stdCode(p.std);
      var img = p.img ? "images/" + p.img : "";
      items.push(
        '<button class="prod-item" type="button" data-product="' + escHtml(p.id) + '" aria-haspopup="dialog" aria-label="' + escHtml(name) + '">' +
        '<span class="prod-item-media"><img src="' + escHtml(img) + '" alt="" loading="lazy" decoding="async" width="236" height="140"/></span>' +
        '<span class="prod-item-copy">' +
        '<span class="prod-item-name">' + escHtml(name) + '</span>' +
        '<span class="prod-item-code">' + escHtml(p.id) + (std ? " · " + escHtml(std) : "") + '</span>' +
        '<span class="prod-item-arrow"><span data-i18n="prodItemDetails">' + (fa ? "جزئیات" : "Details") + '</span><svg aria-hidden="true" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg></span>' +
        "</span></button>"
      );
    });
    if (!items.length) return;
    track.innerHTML = items.join("");
  }

  /* ---------- continuous product marquee: build the second loop from the first ---------- */
  function initProdMarquee() {
    var track = document.getElementById("prodStripTrack");
    if (!track) return;
    var items = [].slice.call(track.children);
    if (!items.length) return;
    // clones are inert so they can't receive focus, clicks or be read by screen readers
    items.forEach(function (item) {
      var clone = item.cloneNode(true);
      clone.setAttribute("inert", "");
      clone.setAttribute("aria-hidden", "true");
      clone.setAttribute("tabindex", "-1");
      track.appendChild(clone);
    });
  }

  /* ---------- language-change rebuild ----------
     The marquee content depends on the active language, so rebuild it on
     language toggle (called from site.js applyLang). */
  function languageRefresh() {
    buildFeaturedProducts();
    initProdMarquee();
    var modal = document.getElementById("productModal");
    if (modal && typeof modal.__bhRebindItems === "function") modal.__bhRebindItems();
  }
  window.BEHINTECK_SHOWCASE_REFRESH = languageRefresh;

  /* ---------- run ---------- */
  function init() {
    initIndustries();
    initTour();
    initDockAuto();
    buildFeaturedProducts();
    initProductModal();
    initProdMarquee();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
