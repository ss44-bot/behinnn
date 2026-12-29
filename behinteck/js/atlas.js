/* ==========================================================================
   BEHINTECK — Titanium Application Atlas (card stack)
   Swipeable stack of 8 industry reference cards (colour-matched background).
   No autoplay, no video — cards are peelable via pointer / keyboard / buttons.
   Respects prefers-reduced-motion (no physics, arrows + dots only).
   Assets: images/atlas/*.webp — verified via docs/atlas-assets.md
   ========================================================================== */
(function () {
  "use strict";

  var root = document.getElementById("atlas");
  if (!root) return;

  var lang;
  try { lang = localStorage.getItem("bh-lang") === "en" ? "en" : "fa"; }
  catch (e) { lang = "fa"; }
  var t = function (fa, en) { return lang === "fa" ? fa : en; };

  var SVGNS = "http://www.w3.org/2000/svg";

  /* ---------- data (illustrative renders unless marked verified) ---------- */
  var CARDS = [
    {
      id: "ATLAS-01",
      img: "images/atlas/atlas-aerospace.webp",
      status: "illustrative",
      industry: t("هوافضا", "Aerospace"),
      component: t("پره کمپرسور", "Compressor Blade"),
      desc: t(
        "پره‌های باریک باید در سرعت‌های چرخشی بالا همچنان سفت و مقاوم به خستگی بمانند — تیتانیوم در یک قطعه، استحکام، عمر خستگی و جرم کم را ترکیب می‌کند.",
        "Feather-thin airfoils must stay stiff and fatigue-resistant at high rotational speeds — titanium combines strength, fatigue life and low mass in one part."
      ),
      forms: lang === "fa" ? ["فورج و ریخته‌گری", "میلگرد و شمش", "ورق و صفحه"] : ["Forging & Casting", "Bar & Billet", "Sheet, Plate & Coil"],
      grades: null,
      href: "industries.html",
      alt: t(
        "پروانه کمپرسور تیتانیوم روی پس‌زمینه روشن استودیویی",
        "Rendered titanium aerospace compressor blade on a light studio background"
      ),
      tint: "#2f7fc4", tintDeep: "#1d5a92", bg: "#e8eff7", glow: "rgba(47,127,196,.30)"
    },
    {
      id: "ATLAS-02",
      img: "images/atlas/atlas-medical.webp",
      status: "verified",
      industry: t("تجهیزات پزشکی و آزمایشگاهی", "Medical & Laboratory"),
      component: t("صفحه ارتوپدی", "Orthopedic Bone Plate"),
      desc: t(
        "تیتانیوم گرید ایمپلنت، برای اتصال به استخوان طراحی شده — ماشین‌کاری‌شده با تلرانس‌ها و پرداخت سطحی که ادغام استخوانی را پشتیبانی می‌کند.",
        "Implant-grade titanium engineered for bone integration — machined to tolerances and surface finishes that support osseointegration."
      ),
      forms: lang === "fa" ? ["ورق و صفحه", "فورج و ریخته‌گری", "اتصالات و قطعات"] : ["Sheet, Plate & Coil", "Forging & Casting", "Fittings & Components"],
      grades: "ASTM F67 / ASTM F136 · GRD-004 / GRD-009",
      href: "industry.html?id=IND-006",
      alt: t(
        "صفحه ارتوپدی تیتانیوم با سوراخ‌های رزوه‌دار",
        "Rendered titanium orthopedic bone plate with threaded holes"
      ),
      tint: "#1c8a6d", tintDeep: "#11715a", bg: "#e6f3ec", glow: "rgba(28,138,109,.28)"
    },
    {
      id: "ATLAS-03",
      img: "images/atlas/atlas-chemical.webp",
      status: "illustrative",
      industry: t("فرآیند شیمیایی", "Chemical Processing"),
      component: t("صفحه لوله‌بها", "Tubesheet & Bundle"),
      desc: t(
        "صفحات و دسته‌های لوله با سطح تماس بالا برای سرویس‌های خورنده و پرچرخه — تیتانیوم در محیط‌های کلریدی و اکسیدکننده‌ای که فولاد را حمله می‌کنند، مقاومت می‌کند.",
        "High-surface-area tubesheets and bundles for corrosive, high-cycle service — titanium resists chloride and oxidising environments that attack steel."
      ),
      forms: lang === "fa" ? ["تیوب", "پایپ", "ورق و صفحه"] : ["Tube", "Pipe", "Sheet, Plate & Coil"],
      grades: null,
      href: "industries.html",
      alt: t(
        "صفحه لوله‌بها تیتانیوم با آرایش شعاعی لوله‌های مبدل",
        "Rendered titanium tubesheet with a radial array of exchange tubes"
      ),
      tint: "#b45309", tintDeep: "#8a3f06", bg: "#faf1e7", glow: "rgba(180,83,9,.26)"
    },
    {
      id: "ATLAS-04",
      img: "images/atlas/atlas-marine.webp",
      status: "illustrative",
      industry: t("دریایی", "Marine"),
      component: t("شافت پمپ", "Pump Shaft"),
      desc: t(
        "روتورهایی که باید در آب دریا تمیز و بدون خوردگی کار کنند — تیتانیوم در نقطه تماس شافت و بلبرینگ، مقاومت بالا به خوردگی شکاف و حفره‌ای دارد.",
        "Rotors that must run clean and corrosion-proof in seawater — titanium offers strong resistance to crevice and pitting corrosion at the shaft–bearing interface."
      ),
      forms: lang === "fa" ? ["میلگرد و شمش", "فورج و ریخته‌گری"] : ["Bar & Billet", "Forging & Casting"],
      grades: null,
      href: "industries.html",
      alt: t(
        "شافت پمپ تیتانیوم ماشین‌کاری‌شده با پروفیل پله‌ای و شیار کلیدی",
        "Rendered machined titanium pump shaft with stepped profile and keyway"
      ),
      tint: "#0e7090", tintDeep: "#0a5670", bg: "#e6f1f5", glow: "rgba(14,112,144,.28)"
    },
    {
      id: "ATLAS-05",
      img: "images/atlas/atlas-energy.webp",
      status: "illustrative",
      industry: t("انرژی و نیرو", "Energy & Power"),
      component: t("دسته لوله کندانسور", "Condenser Tube Bundle"),
      desc: t(
        "دسته‌های لوله با یکپارچگی بالا برای چرخه‌های دمای و فشار بالا — تیتانیوم در محیط‌های غنی از سولفید و کلراید تولید نیرو مقاوم است.",
        "High-integrity tube bundles for high-temperature, high-pressure cycles — titanium resists sulphide- and chloride-rich atmospheres in power generation."
      ),
      forms: lang === "fa" ? ["تیوب", "پایپ", "ورق و صفحه"] : ["Tube", "Pipe", "Sheet, Plate & Coil"],
      grades: null,
      href: "industries.html",
      alt: t(
        "دسته لوله‌های کندانسور تیتانیوم با دیافراگم‌های یکپارچه",
        "Rendered titanium condenser tube bundle with integral baffles"
      ),
      tint: "#5b4ba8", tintDeep: "#443782", bg: "#efecf7", glow: "rgba(91,74,168,.26)"
    },
    {
      id: "ATLAS-06",
      img: "images/atlas/atlas-automotive.webp",
      status: "illustrative",
      industry: t("خودرو", "Automotive"),
      component: t("میل‌لنگ", "Connecting Rod"),
      desc: t(
        "قطعات دینامیک فشار بالا که جرم چرخان اهمیت دارد — تیتانیوم جرم غیرنشسته را کاهش می‌دهد و حاشیه خستگی کافی را در کارکرد پرچرخه حفظ می‌کند.",
        "High-load dynamic components where rotating mass matters — titanium lowers unsprung mass while keeping fatigue margin over high-cycle duty."
      ),
      forms: lang === "fa" ? ["فورج و ریخته‌گری", "اتصالات و قطعات"] : ["Forging & Casting", "Fittings & Components"],
      grades: null,
      href: "industries.html",
      alt: t(
        "میل‌لنگ تیتانیوم با سوراخ ماشین‌کاری‌شده و انتهای تقسیم‌شده",
        "Rendered titanium connecting rod with machined bore and split big end"
      ),
      tint: "#a8324a", tintDeep: "#85263a", bg: "#faecef", glow: "rgba(168,50,74,.26)"
    },
    {
      id: "ATLAS-07",
      img: "images/atlas/atlas-machinery.webp",
      status: "illustrative",
      industry: t("ماشین‌آلات صنعتی", "Industrial Machinery"),
      component: t("پره‌تور پمپ", "Pump Impeller"),
      desc: t(
        "روتورهای تعادل‌مخصوص‌شده که سال‌ها مایعات خورنده را جابجا می‌کنند — تیتانیوم در حالی که سبک و بی‌صدا کار می‌کند، مقاومت بالا به سایش و خوردگی دارد.",
        "Precision-balanced rotors that move corrosive fluids for years — titanium resists wear and corrosion while running light and quiet."
      ),
      forms: lang === "fa" ? ["فورج و ریخته‌گری", "میلگرد و شمش", "اتصالات و قطعات"] : ["Forging & Casting", "Bar & Billet", "Fittings & Components"],
      grades: null,
      href: "industries.html",
      alt: t(
        "پره‌تور پمپ تیتانیوم ماشین‌کاری‌شده با پره‌های عبوری شعاعی",
        "Rendered machined titanium pump impeller with radial curved vanes"
      ),
      tint: "#4b5f78", tintDeep: "#394a5e", bg: "#eceff3", glow: "rgba(75,95,120,.28)"
    },
    {
      id: "ATLAS-08",
      img: "images/atlas/atlas-sports.webp",
      status: "illustrative",
      industry: t("ورزش و کالا مصرفی", "Sports & Consumer"),
      component: t("گیره سيت دوچرخه", "Bike Stem Clamp"),
      desc: t(
        "اتصالات کوچک و ارزشمندی که هر گرم و پایان سطح اهمیت دارد — تیتانیوم جرم را کم نگه می‌دارد بدون آنکه استحکام یا کیفیت سطح را فدا کند.",
        "Small, high-value hardware where every gram and finish matters — titanium keeps mass low without sacrificing strength or surface quality."
      ),
      forms: lang === "fa" ? ["سیم و فیلر جوش", "ورق و صفحه", "اتصالات و قطعات"] : ["Wire & Welding Filler", "Sheet, Plate & Coil", "Fittings & Components"],
      grades: null,
      href: "industries.html",
      alt: t(
        "گیره سيت دوچرخه تیتانیوم با پوشش آندایز",
        "Rendered anodized titanium bike stem clamp and fork brace"
      ),
      tint: "#2f7a45", tintDeep: "#245e34", bg: "#ebf3ec", glow: "rgba(47,122,69,.26)"
    }
  ];

  /* ---------- i18n bridge ---------- */
  function tLocal(key, fallback) {
    try {
      if (window.BEHINTECK_I18N && typeof window.BEHINTECK_I18N.t === "function") {
        var v = window.BEHINTECK_I18N.t(key);
        if (v) return v;
      }
    } catch (e) { /* fall through */ }
    return fallback;
  }

  var stage = root.querySelector(".app-stack-stage");
  var stack = root.querySelector(".app-stack-stack");
  var dotsWrap = root.querySelector(".app-stack-dots");
  var counterB = root.querySelector(".app-stack-counter b");
  var counterTotal = root.querySelector(".app-stack-counter span");
  var prevBtn = root.querySelector(".app-stack-btn--prev");
  var resetBtn = root.querySelector(".app-stack-btn--reset");
  var nextBtn = root.querySelector(".app-stack-btn--next");
  var autoBtn = root.querySelector(".app-stack-btn--auto");
  var hint = root.querySelector(".app-stack-hint");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var rtl = document.documentElement.getAttribute("dir") === "rtl";

  var count = CARDS.length;
  var front = 0;
  var dragging = false;
  var peeling = false;
  var startX = 0;
  var startY = 0;
  var startT = 0;
  var PEEL_THRESHOLD = 96;
  var cards = [];
  var dots = [];

  /* ---------- build ---------- */
  function buildCard(card, i) {
    var el = document.createElement("article");
    el.className = "app-card";
    el.setAttribute("role", "group");
    el.setAttribute("aria-roledescription", "slide");
    el.setAttribute("aria-label", (i + 1) + " / " + count + " — " + card.component);
    el.setAttribute("data-id", card.id);
    el.style.setProperty("--card-tint", card.tint);
    el.style.setProperty("--card-tint-deep", card.tintDeep || card.tint);
    el.style.setProperty("--card-tint-glow", card.glow);

    var visual = document.createElement("div");
    visual.className = "app-card-media";
    var img = document.createElement("img");
    img.src = card.img;
    img.alt = card.alt;
    img.width = 1080; img.height = 810;
    img.loading = "lazy";
    try { img.draggable = false; } catch (e) { /* noop */ }
    visual.appendChild(img);

    var num = document.createElement("span");
    num.className = "app-card-num";
    num.textContent = card.id.replace("ATLAS-", "");
    visual.appendChild(num);

    var statusBadge = document.createElement("span");
    statusBadge.className = "app-card-badge " + (card.status === "verified" ? "app-card-badge--verified" : "app-card-badge--illustrative");
    var dot = document.createElement("span");
    dot.className = "dot";
    var statusTxt = document.createElement("span");
    statusTxt.textContent = card.status === "verified"
      ? tLocal("atlasVerified", "Verified application")
      : tLocal("atlasIllustrative", "Illustrative render");
    statusBadge.appendChild(dot);
    statusBadge.appendChild(statusTxt);
    visual.appendChild(statusBadge);

    var body = document.createElement("div");
    body.className = "app-card-body";

    var kicker = document.createElement("span");
    kicker.className = "app-card-kicker";
    kicker.textContent = card.industry;

    var title = document.createElement("h3");
    title.className = "app-card-title";
    title.textContent = card.component;

    var desc = document.createElement("p");
    desc.className = "app-card-desc";
    desc.textContent = card.desc;

    var chips = document.createElement("ul");
    chips.className = "app-card-chips";
    chips.setAttribute("aria-label", tLocal("atlasForms", "Titanium forms"));
    card.forms.forEach(function (f) {
      var li = document.createElement("li");
      li.textContent = f;
      chips.appendChild(li);
    });

    var meta = document.createElement("div");
    meta.className = "app-card-meta";
    var id = document.createElement("span");
    id.className = "app-card-id";
    id.textContent = card.id;
    meta.appendChild(id);
    if (card.grades) {
      var grades = document.createElement("span");
      grades.className = "app-card-grades";
      grades.textContent = card.grades;
      meta.appendChild(grades);
    }

    var cta = document.createElement("a");
    cta.className = "app-card-cta";
    cta.href = card.href;
    cta.setAttribute("aria-label", tLocal("atlasExplore", "Explore Application") + ": " + card.component);
    cta.innerHTML = '<span>' + tLocal("atlasExplore", "Explore Application") + '</span>' +
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>';

    body.appendChild(kicker); body.appendChild(title); body.appendChild(desc);
    body.appendChild(chips); body.appendChild(meta); body.appendChild(cta);

    el.appendChild(visual); el.appendChild(body);
    return el;
  }

  function sizeStage() {
    if (!window.matchMedia("(max-width: 860px)").matches) { stage.style.height = ""; return; }
    var h = 0;
    for (var i = 0; i < count; i++) h = Math.max(h, cards[i].offsetHeight);
    stage.style.height = (h + 10) + "px";
  }

  function buildDots() {
    dotsWrap.innerHTML = "";
    CARDS.forEach(function (card, i) {
      var d = document.createElement("button");
      d.type = "button";
      d.className = "app-stack-dot";
      d.setAttribute("aria-label", (i + 1) + " — " + card.component);
      d.setAttribute("aria-pressed", i === front ? "true" : "false");
      d.addEventListener("click", function () { setFront(i, false); });
      dotsWrap.appendChild(d);
      dots.push(d);
    });
  }

  function build() {
    CARDS.forEach(function (card, i) {
      var el = buildCard(card, i);
      cards.push(el);
      stack.appendChild(el);
    });
    buildDots();
    total();
  }

  function total() {
    counterTotal.textContent = "/ " + String(count).padStart(2, "0");
  }

  /* ---------- rendering ---------- */
  function positionOf(i) {
    return (i - front + count) % count;
  }

  function paint() {
    var c = CARDS[front];
    root.style.setProperty("--stack-glow", c.glow);
    root.style.setProperty("--stack-bg", c.bg);
    root.style.setProperty("--stack-accent", c.tint);

    for (var i = 0; i < count; i++) {
      var pos = positionOf(i);
      var card = cards[i];
      card.setAttribute("data-pos", String(pos));
      var top = pos === 0;
      card.classList.toggle("is-top", top);
      card.setAttribute("aria-hidden", top ? "false" : "true");
      card.querySelector("img").loading = top ? "eager" : "lazy";
      card.querySelectorAll("a, button, [tabindex]").forEach(function (el) {
        el.tabIndex = top ? 0 : -1;
      });
    }

    dots.forEach(function (d, i) {
      d.classList.toggle("is-active", i === front);
      d.setAttribute("aria-pressed", i === front ? "true" : "false");
    });

    counterB.textContent = String(front + 1).padStart(2, "0");
    stage.setAttribute("data-state", "idle");
  }

  function setFront(i, allowPeel) {
    if (peeling) return;
    front = ((i % count) + count) % count;
    paint();
  }

  /* ---------- drag-to-peel (only the top card) ---------- */
  var dragTarget = null;

  function assignDragTarget() {
    for (var i = 0; i < count; i++) {
      if (positionOf(i) === 0) { dragTarget = cards[i]; return; }
    }
    dragTarget = null;
  }

  function onPointerDown(e) {
    if (reduce.matches || peeling) return;
    assignDragTarget();
    if (!dragTarget) return;
    if (e.button !== undefined && e.button !== 0) return;
    if (e.target.closest && e.target.closest("a, button, input, textarea")) return;
    dragging = true;
    stage.setAttribute("data-state", "dragging");
    startX = e.clientX;
    startY = e.clientY;
    startT = Date.now();
    dragTarget.classList.add("is-dragging");
  }

  function onPointerMove(e) {
    if (!dragging || !dragTarget) return;
    var dx = e.clientX - startX;
    var dy = e.clientY - startY;
    var r = dx * 0.05;
    dragTarget.style.transform = "translate(" + dx + "px," + (dy * 0.35) + "px) rotate(" + r + "deg)";
  }

  function onPointerUp(e) {
    if (!dragging || !dragTarget) return;
    dragging = false;
    var target = dragTarget;
    target.classList.remove("is-dragging");
    stage.setAttribute("data-state", "idle");
    var dx = e.clientX - startX;
    var dy = e.clientY - startY;
    var dt = Math.max(1, Date.now() - startT);
    var velocity = Math.abs(dx) / dt;
    var shouldPeel = (Math.abs(dx) > PEEL_THRESHOLD)
      || (Math.abs(dy) > 160)
      || (Math.abs(dx) > 56 && velocity > 0.35);
    target.style.transform = "";
    if (shouldPeel && !reduce.matches) {
      peel(dx);
    }
  }

  function onPointerCancel(e) {
    if (!dragging || !dragTarget) return;
    dragging = false;
    dragTarget.classList.remove("is-dragging");
    dragTarget.style.transform = "";
    stage.setAttribute("data-state", "idle");
  }

  function peel(dx) {
    if (peeling) return;
    peeling = true;
    stage.setAttribute("data-state", "peeling");
    var target = null;
    for (var i = 0; i < count; i++) {
      if (positionOf(i) === 0) { target = cards[i]; break; }
    }
    if (!target) { peeling = false; stage.setAttribute("data-state", "idle"); return; }
    var dir = rtl ? -Math.sign(dx || -1) : Math.sign(dx || 1);
    var tw = stack.offsetWidth;
    var offX = dir * (tw * 0.9 + 60);
    var rot = dir * 20;
    target.style.transition = "transform .55s cubic-bezier(.36,.66,.3,1), opacity .4s ease";
    target.style.transform = "translate(" + offX + "px, -40px) rotate(" + rot + "deg)";
    target.style.opacity = "0";
    window.setTimeout(function () {
      target.style.transition = "";
      target.style.transform = "";
      target.style.opacity = "";
      peeling = false;
      setFront(front + 1, false);
    }, 540);
  }

  /* ---------- controls ---------- */
  prevBtn.addEventListener("click", function () { setFront(front - 1, false); reauto(); drawAutoBtn(); });
  nextBtn.addEventListener("click", function () { setFront(front + 1, false); reauto(); drawAutoBtn(); });
  resetBtn.addEventListener("click", function () { setFront(0, false); reauto(); drawAutoBtn(); });

  stage.addEventListener("pointerdown", onPointerDown);
  stage.addEventListener("pointermove", onPointerMove);
  stage.addEventListener("pointerup", onPointerUp);
  stage.addEventListener("pointercancel", onPointerCancel);

  document.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    if (e.target && !root.contains(e.target)) return;
    var isNext = rtl ? e.key === "ArrowLeft" : e.key === "ArrowRight";
    e.preventDefault();
    setFront(front + (isNext ? 1 : -1), false);
    reauto();
    drawAutoBtn();
  });

  /* ---------- autoplay (auto-advance stack) ---------- */
  var AUTO_MS = 5200;
  var autoToggled = false, autoHovering = false, autoFocusing = false, autoTimer = null;
  function autoPaused() { return autoToggled || autoHovering || autoFocusing; }
  function drawAutoBtn() {
    if (!autoBtn) return;
    var paused = autoPaused();
    autoBtn.setAttribute("data-paused", String(paused));
    autoBtn.innerHTML = paused
      ? '<svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4l12 8-12 8z"/></svg>'
      : '<svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 5v14M17 5v14"/></svg>';
    autoBtn.setAttribute("aria-label", paused ? tLocal("atlasResume", "Resume auto-play") : tLocal("atlasPause", "Pause auto-play"));
  }
  function stopAuto() { if (autoTimer) { window.clearTimeout(autoTimer); autoTimer = null; } }
  function autoTick() {
    if (!autoPaused() && !document.hidden && !peeling && !dragging && !reduce.matches) {
      setFront(front + 1, false);
    }
    stopAuto();
    autoTimer = window.setTimeout(autoTick, AUTO_MS);
  }
  function startAuto() { stopAuto(); if (reduce.matches || !autoBtn) return; autoTimer = window.setTimeout(autoTick, AUTO_MS); }
  function reauto() { stopAuto(); startAuto(); }
  if (autoBtn) {
    autoBtn.addEventListener("click", function () {
      autoToggled = !autoToggled;
      if (!autoToggled) reauto();
      drawAutoBtn();
    });
  }
  root.addEventListener("pointerenter", function () { autoHovering = true; drawAutoBtn(); });
  root.addEventListener("pointerleave", function () { autoHovering = false; drawAutoBtn(); reauto(); });
  root.addEventListener("focusin", function () { autoFocusing = true; drawAutoBtn(); });
  root.addEventListener("focusout", function () { autoFocusing = false; drawAutoBtn(); reauto(); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stopAuto(); else startAuto();
  });

  /* ---------- aria labels ---------- */
  function applyLabels() {
    prevBtn.setAttribute("aria-label", tLocal("atlasPrev", "Previous"));
    nextBtn.setAttribute("aria-label", tLocal("atlasNext", "Next"));
    resetBtn.setAttribute("aria-label", tLocal("appStackReset", "Reset stack"));
    if (autoBtn) autoBtn.setAttribute("aria-label", autoPaused() ? tLocal("atlasResume", "Resume auto-play") : tLocal("atlasPause", "Pause auto-play"));
  }

  if (hint) hint.setAttribute("aria-label", tLocal("appStackHint", "Drag the top card to peel it away"));

  /* ---------- init ---------- */
  if (window.ResizeObserver) {
    new ResizeObserver(sizeStage).observe(stack);
  }
  if (window.ResizeObserver) new ResizeObserver(sizeStage).observe(stage);
  window.addEventListener("resize", sizeStage);

  build();
  paint();
  applyLabels();
  drawAutoBtn();
  startAuto();
  sizeStage();
  window.addEventListener("load", sizeStage);
  document.fonts && document.fonts.ready && document.fonts.ready.then(sizeStage);
})();
