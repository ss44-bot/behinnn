/* ==========================================================================
   BEHINTECK — floating contact widget
   Compact, expandable panel with tel:, mailto: and inquiry-form links.
   Loaded by site.js on every page; self-contained i18n dictionary.
   ========================================================================== */
(function () {
  "use strict";

  var L = {
    en: {
      toggleLabel: "Contact us",
      primary: "Primary line",
      secondary: "Secondary line",
      email: "Email",
      inquiry: "Request a Quote",
      sub: "BEHINTECK supply team",
      followUp: "Steel-grade B2B support",
      inquirySub: "Send your application",
      close: "Close contact panel",
      hours: "Working hours"
    },
    fa: {
      toggleLabel: "تماس با ما",
      primary: "خط تلفن اول",
      secondary: "خط تلفن دوم",
      email: "ایمیل",
      inquiry: "ارسال استعلام",
      sub: "تیم تأمین BEHINTECK",
      followUp: "پشتیبانی B2B",
      inquirySub: "ارسال کاربرد شما",
      close: "بستن پنل تماس",
      hours: "ساعات کار"
    }
  };

  function icon(path) {
    return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + path + "</svg>";
  }
  var P = {
    phone: '<path d="M21 16v2a2 2 0 0 1-2 2.3c-4.9.9-10.5-1.1-14.5-5.1C1.1 11.1 1.1 6.5 4 4.4 5.9 2.7 10.3 2.7 13 4.6"/><path d="M12 8a2 2 0 0 1 2 2v3"/><circle cx="12" cy="19" r="1"/>',
    cell: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7.5 8.5 6.2 8.5-6.2"/>',
    form: '<path d="M9 3h6a2 2 0 0 1 2 2v16l-5-2.5h-8l-5 2.5V5a2 2 0 0 1 2-2z"/><path d="M9 8h6M9 12h4"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  };

  var widgetRoot = null;
  var panelOpen = false;

  function fa() {
    return (window.BEHINTECK_I18N && window.BEHINTECK_I18N.lang && window.BEHINTECK_I18N.lang() === "fa");
  }
  function t() { return fa() ? L.fa : L.en; }

  function ensureCss() {
    if (document.querySelector("link[data-widget-css]")) return;
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "css/core.css";
    l.setAttribute("data-widget-css", "");
    document.head.appendChild(l);
  }

  function tel(n) {
    return "tel:" + n.replace(/[^\d+]/g, "");
  }

  function render() {
    var t = t0();
    var D = window.BEHINTECK;
    var meta = D && D.meta;
    if (!meta || !document.body) return;

    var panel = document.getElementById("fhWidget");
    if (panel) panel.remove();

    var root = document.createElement("div");
    root.id = "fhWidget";
    root.className = "fh-widget" + (panelOpen ? " open" : "");
    root.setAttribute("role", "complementary");
    root.setAttribute("aria-label", fa() ? "میانبر تماس" : "Contact quick access");

    var isPlaceholder = function (s) { return /[…]|0000/.test(s) || /^0/.test(s); };
    var phonePrimary = (meta.phone || "").trim();
    var phoneSecondary = (meta.phoneSecondary || "").trim();
    if (isPlaceholder(phonePrimary)) phonePrimary = "";
    if (isPlaceholder(phoneSecondary) || phoneSecondary === phonePrimary) phoneSecondary = "";

    var html = '<button class="fh-widget-toggle" id="fhToggle" type="button" aria-haspopup="true" aria-expanded="' + panelOpen + '">'
      + '<span class="fh-pulse">' + icon(P.phone) + '</span>'
      + '<span>' + (t.toggleLabel) + '</span>'
      + '</button>'
      + '<div class="fh-widget-panel" role="dialog" aria-label="' + (t.toggleLabel) + '">'
      + '<header><div><h2>' + (fa() ? "تماس با ما" : "Contact us") + '</h2><small>' + (fa() ? "تیم تأمین بی‌نتک" : "BEHINTECK supply team") + '</small></div>'
      + '<button class="fh-widget-close" type="button" aria-label="' + t.close + '">×</button></header>';

    if (phonePrimary) {
      html += '<a class="fh-widget-item" href="' + tel(phonePrimary) + '" data-label="' + t.primary + '">'
        + icon(P.phone) + '<span><b dir="ltr">' + phonePrimary + '</b><small>' + t.primary + '</small></span></a>';
    }
    if (phoneSecondary && phoneSecondary !== phonePrimary) {
      html += '<a class="fh-widget-item" href="' + tel(phoneSecondary) + '" data-label="' + t.secondary + '">'
        + icon(P.cell) + '<span><b dir="ltr">' + phoneSecondary + '</b><small>' + t.secondary + '</small></span></a>';
    }
    if (meta.email) {
      html += '<a class="fh-widget-item" href="mailto:' + meta.email + '" data-label="' + t.email + '">'
        + icon(P.mail) + '<span><b dir="ltr">' + meta.email + '</b><small>' + t.email + '</small></span></a>';
    }
    html += '<a class="fh-widget-item fh-widget-item--go" href="rfq.html">'
      + icon(P.form) + '<span><b>' + t.inquiry + '</b><small>' + t.inquirySub + '</small></span></a>';
    html += '</div>';

    root.innerHTML = html;
    document.body.appendChild(root);
    widgetRoot = root;

    var toggle = root.querySelector(".fh-widget-toggle");
    var close = root.querySelector(".fh-widget-close");
    toggle.addEventListener("click", function () {
      panelOpen = !panelOpen;
      update();
      if (panelOpen) {
        var first = root.querySelector(".fh-widget-item");
        if (first) first.focus();
      } else {
        toggle.focus();
      }
    });
    if (close) close.addEventListener("click", function () {
      panelOpen = false;
      update();
      toggle.focus();
    });

    function update() {
      root.classList.toggle("open", panelOpen);
      toggle.setAttribute("aria-expanded", String(panelOpen));
    }
    update();

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panelOpen) {
        panelOpen = false;
        root.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    }, { once: false });

    window.BEHINTECK_WIDGET_REFRESH = function () { render(); };
  }

  function t0() { return t(); }

  function init() {
    ensureCss();
    render();
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
