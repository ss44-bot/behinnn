/* TIORA — Product families overview. Built from the jsonb catalog, never fabricated. */
(function () {
  "use strict";
  var D = window.BEHINTECK;
  if (!D || !D.families) return;
  var I = window.BEHINTECK_I18N;
  var fa = I.lang() === "fa";
  var t = I.t;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function familyProducts(f) {
    return D.products.filter(function (p) {
      return f.products.indexOf(p.id) >= 0;
    });
  }

  function dimRange(f) {
    var parts = familyProducts(f).map(function (p) { return p.dims; }).filter(Boolean);
    if (!parts.length) return "—";
    return parts.slice(0, 2).join(" · ");
  }

  function standardsFor(f) {
    var ids = new Set();
    familyProducts(f).forEach(function (p) {
      var s = (D.standards || []).find(function (std) { return (std.products || []).indexOf(p.id) >= 0; });
      if (s) ids.add(s.code);
    });
    return Array.from(ids);
  }

  function gradesFor(f) {
    var ids = new Set();
    familyProducts(f).forEach(function (p) { (p.grades || []).forEach(function (g) { ids.add(g); }); });
    return ids.size;
  }

  function count(n) { return Number(n || 0).toLocaleString(fa ? "fa-IR" : "en-US"); }

  /* stats strip */
  var stats = document.getElementById("familyStats");
  if (stats) {
    var allProducts = D.products;
    var allGrades = new Set();
    allProducts.forEach(function (p) { (p.grades || []).forEach(function (g) { allGrades.add(g); }); });
    var standards = new Set();
    allProducts.forEach(function (p) {
      var s = (D.standards || []).find(function (std) { return (std.products || []).indexOf(p.id) >= 0; });
      if (s) standards.add(s.code);
    });
    stats.innerHTML = [
      [count(D.families.length), t("famStats")],
      [count(allProducts.length), t("famStatsProducts")],
      [count(allGrades.size), t("famStatsGrades")],
      [count(standards.size), t("famStatsStandards")],
    ].map(function (row) {
      return '<div class="tiora-family-fact"><b>' + row[0] + '</b><span>' + esc(row[1]) + "</span></div>";
    }).join("");
  }

  /* family cards */
  var grid = document.getElementById("familyGrid");
  if (!grid) return;

  function render() {
    grid.innerHTML = "";
    var active = (new URLSearchParams(location.search).get("family") || "").toLowerCase();
    D.families.forEach(function (f) {
      var prods = familyProducts(f);
      var card = document.createElement("a");
      card.className = "tiora-family-card";
      card.href = "products.html?category=" + encodeURIComponent(f.name);
      card.setAttribute("data-family", f.id);
      if (f.id === active) card.classList.add("tiora-family-active");
      var stds = standardsFor(f);
      var name = fa ? f.fa : f.name;
      card.innerHTML =
        '<div class="tiora-family-media"><img src="images/' + esc(f.image || "products/prd-001.jpg") + '" alt="' + esc(name) + '" loading="lazy" width="720" height="450"/></div>' +
        '<div class="tiora-family-body">' +
          '<span class="tiora-family-tag">' + esc(f.tag) + "</span>" +
          '<h2 class="tiora-family-title">' + esc(name) + "</h2>" +
          '<p class="tiora-family-leads">' + count(prods.length) + " " + esc(t("famProducts")) + "</p>" +
          '<div class="tiora-family-facts">' +
            '<div class="tiora-family-fact"><b>' + esc(dimRange(f)) + '</b><span>' + esc(t("famDims")) + "</span></div>" +
            '<div class="tiora-family-fact"><b>' + count(gradesFor(f)) + '</b><span>' + esc(t("famStatsGrades")) + "</span></div>" +
            '<div class="tiora-family-fact"><b>' + count(stds.length) + '</b><span>' + esc(t("famStds")) + "</span></div>" +
          "</div>" +
          '<div class="tiora-family-stds">' + stds.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div>" +
          '<span class="tiora-family-more">' + esc(t("famExplore")) + '<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h13m-4.5-5.5L16 10l-4.5 5.5"/></svg></span>' +
        "</div>";
      grid.appendChild(card);
    });
  }

  render();
})();
