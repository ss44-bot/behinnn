/* TIORA — homepage product-family intro + spec marquee. Data from the jsonb catalog. */
(function () {
  "use strict";
  var D = window.BEHINTECK;
  var I = window.BEHINTECK_I18N;
  if (!D || !D.families || !I) return;
  var fa = I.lang() === "fa";
  var t = I.t;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function count(n) { return Number(n || 0).toLocaleString(fa ? "fa-IR" : "en-US"); }

  /* 1 — product-family intro */
  var grid = document.getElementById("tioraFamilyIntro");
  if (grid) {
    var standards = D.standards || [];
    grid.innerHTML = D.families
      .map(function (f) {
        var prods = D.products.filter(function (p) { return f.products.indexOf(p.id) >= 0; });
        var stds = new Set();
        prods.forEach(function (p) {
          var s = standards.find(function (st) { return (st.products || []).indexOf(p.id) >= 0; });
          if (s) stds.add(s.code);
        });
        var name = fa ? f.fa : f.name;
        return (
          '<a class="tiora-mini-family" href="families.html?family=' + esc(f.id) + '">' +
          '<span class="tiora-mini-media"><img src="images/' + esc(f.image || "products/prd-001.jpg") + '" alt="' + esc(name) + '" loading="lazy" width="640" height="400"/></span>' +
          '<span class="tiora-mini-body">' +
          '<span class="tiora-mini-tag">' + esc(f.tag) + "</span>" +
          '<span class="tiora-mini-name">' + esc(name) + "</span>" +
          '<span class="tiora-mini-meta">' + esc(count(prods.length) + " " + t("tioraFamiliesProductsLabel") + " · " + stds.size + " " + t("tioraFamiliesStandardsLabel")) + "</span>" +
          "</span></a>"
        );
      })
      .join("");
  }
})();
