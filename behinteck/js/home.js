/* ==========================================================================
   BEHINTECK — homepage dynamic blocks (data-driven from js/data.js)
   Renders: hero techpanel list, core-product grid, additional-sourcing band.
   Static fallback content stays in index.html; this enhances it.
   ========================================================================== */
(function () {
  "use strict";

  var L = {
    en: {
      coreTitle: "Core supply forms",
      coreStd: "Reference standards",
      coreFoot: "All forms per order — trade or material spec",
      coreNote: "Dimensions and tolerances per individual order — confirm with sourcing team.",
      gradeShort: "grades",
      link: "Details",
      additionalTitle: "Need a different form or configuration?",
      additionalLead: "Pipe, wire, forging, fittings and specialty products are supplied on request. Share your application and our team will review it.",
      additionalBtn: "Request a Quote",
      notSure: "Not sure which form fits your application?"
    },
    fa: {
      coreTitle: "فرم‌های اصلی تأمین",
      coreStd: "استانداردهای مرجع",
      coreFoot: "همه فرم‌ها بر اساس سفارش — مشخصات تجاری یا معرفتی",
      coreNote: "ابعاد و تلرانس‌ها بر اساس هر سفارش — تأیید با تیم تأمین",
      gradeShort: "گرید",
      link: "جزئیات",
      additionalTitle: "فرم یا پیکره دیگری نیاز دارید؟",
      additionalLead: "پایپ، سیم، فورج، اتصالات و محصولات ویژه بر اساس سفارش تأمین می‌شوند. کاربرد خود را ارسال کنید تا تیم ما بررسی کند.",
      additionalBtn: "ارسال استعلام",
      notSure: "مطمئن نیستید که کدام فرم مناسب شماست؟"
    }
  };

  function fa() {
    return (window.BEHINTECK_I18N && window.BEHINTECK_I18N.lang && window.BEHINTECK_I18N.lang() === "fa");
  }

  function iconArrow() {
    return '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function render() {
    var D = window.BEHINTECK;
    if (!D || !D.core_products) return;
    var isFa = fa();
    var t = isFa ? L.fa : L.en;

    /* ---- hero techpanel ---- */
    var techPanel = document.querySelector("#techpanelList");
    if (techPanel) {
      techPanel.parentElement.querySelector(".core-techpanel-head b").textContent = t.coreTitle;
      techPanel.parentElement.querySelector(".core-techpanel-head span").textContent = t.coreStd;
      techPanel.parentElement.querySelector(".core-techpanel-foot").innerHTML =
        '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5l3 2"/></svg><span>' + t.coreFoot + '</span>';
      techPanel.innerHTML = D.core_products.map(function (c, i) {
        var name = isFa ? c.fa : c.name;
        return '<a class="core-techpanel-item" href="' + c.href + '"><span class="cp-mono">0' + (i + 1) + '</span><span><span class="cp-name">' + esc(name) + '</span><br><span class="cp-std">' + esc(c.standard) + '</span></span><span class="cp-arrow">→</span></a>';
      }).join("");
    }

    /* ---- core product grid ---- */
    var grid = document.querySelector("#coreProductsGrid");
    if (grid) {
      grid.innerHTML = D.core_products.map(function (c) {
        var name = isFa ? c.fa : c.name;
        var intro = isFa ? c.intro_fa : c.intro_en;
        var meta = isFa ? c.short_fa : c.short;
        var note = isFa ? c.note_fa : c.note_en;
        return '<a class="core-card" href="' + c.href + '">'
          + '<div class="core-card-media"><img src="images/' + c.image + '" alt="' + esc(isFa ? c.alt_fa : c.alt) + '" loading="lazy" decoding="async" width="900" height="560"/><span class="core-card-tag">' + esc(meta) + '</span></div>'
          + '<div class="core-card-body"><span class="core-card-k">' + esc(c.standard) + '</span><h3>' + esc(name) + '</h3><p>' + esc(intro) + '</p>'
          + '<div class="core-card-meta"><span>' + (c.grades && c.grades.length ? c.grades.length + " " + t.gradeShort : t.notSure) + '</span></div>'
          + '<span class="core-card-foot">' + esc(t.link) + ' ' + iconArrow() + '</span>'
          + '</div></a>';
      }).join("");
    }

    /* ---- additional band ---- */
    var band = document.querySelector("#additionalBand");
    if (band) {
      var title = band.querySelector(".core-additional-copy h3");
      var lead = band.querySelector(".core-additional-copy p");
      var btn = band.querySelector(".core-btn");
      if (title) title.textContent = t.additionalTitle;
      if (lead) lead.textContent = t.additionalLead;
      if (btn) btn.textContent = t.additionalBtn;
    }
  }

  window.BEHINTECK_HOME_REFRESH = render;

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
