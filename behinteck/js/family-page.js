/* ==========================================================================
   BEHINTECK — family pages (reusable product-family template)
   Renders the 10-section family layout from structured catalog data.
   Consumed by round-bar / sheet / plate / tube / coil dedicated pages.
   ========================================================================== */
(function () {
  "use strict";

  var L = {
    en: {
      bcHome: "Home", bcProducts: "Products",
      coreTag: "Core supply form", forms: "Common forms & configurations",
      dims: "Dimensional range", specTitle: "Technical information",
      gradesLbl: "Grades & standards", inquiryRequirements: "Common inquiry requirements",
      reqLead: "Not sure which grade or specification you need? Share your application and our team can review your requirement.",
      reqForm: "Product form", reqFormP: "e.g. seamless, welded, rolled, ground",
      reqGrade: "Grade", reqGradeP: "Trade or material grade, e.g. Grade 2 or Grade 5",
      reqStd: "Standard & edition", reqStdP: "Requested reference standard and part of the specification",
      reqDims: "Dimensions", reqDimsP: "Diameter, thickness, width, length or other defining size",
      reqQty: "Quantity", reqQtyP: "Estimated quantity in weight or unit",
      reqDoc: "Documentation", reqDocP: "MTC 3.1 or equivalent, PMI reports, additional requirements",
      reqDest: "Delivery destination", reqDestP: "Destination and port of entry",
      reqNotes: "Additional notes", reqNotesP: "Surface finish, tolerances, packing or other details",
      cta1: "Request a Quote", cta2: "View all products",
      galleryCap: "Product reference photograph — not a specification image",
      related: "Related core forms", relatedAll: "All products",
      stdLbl: "Reference standard", formLabel: "Form",
      gradesValue: "verified grades", productsValue: "products",
      gradeNote: "Grade confirmed at order — technical details verified before purchase.",
      standardValue: "Reference standard", dimsValue: "Dimensions",
      noGrade: "Grade confirmed at order — technical details verified before purchase.",
      titleSuffix: " | BEHINTECK",
      metaSuffix: " | Titanium Supply"
    },
    fa: {
      bcHome: "خانه", bcProducts: "محصولات",
      coreTag: "فرم اصلی تأمین", forms: "فرم‌ها و پیکره‌های رایج",
      dims: "محدوده ابعاد", specTitle: "اطلاعات فنی",
      gradesLbl: "گرید‌ها و استانداردها", inquiryRequirements: "نیازمندی‌های رایج استعلام",
      reqLead: "مطمئن نیستید که گرید یا مشخصات مناسب شما چیست؟ کاربرد و نیاز خود را ارسال کنید تا تیم ما بررسی کند.",
      reqForm: "فرم محصول", reqFormP: "مثلاً بدون‌درز، جوش‌داده‌شده، نوردشده یا پرداخت‌شده",
      reqGrade: "گرید", reqGradeP: "گرید تجاری یا معرفتی، مثلاً گرید ۲ یا گرید ۵",
      reqStd: "استاندارد و ویرایش", reqStdP: "استاندارد مرجع و بخشی از مشخصات مورد درخواست",
      reqDims: "ابعاد", reqDimsP: "قطر، ضخامت، عرض، طول یا سایز تعریف‌کننده دیگر",
      reqQty: "تعداد", reqQtyP: "میزان تقریبی به وزن یا واحد",
      reqDoc: "مستندات", reqDocP: "MTC 3.1 یا معادل، گزارش PMI و نیازهای دیگر",
      reqDest: "مقصد تحویل", reqDestP: "مقصد و بندر ورود",
      reqNotes: "یادداشت‌های اضافی", reqNotesP: "پرداخت سطح، تلرانس، بسته‌بندی یا جزئیات دیگر",
      cta1: "ارسال استعلام", cta2: "مشاهده همه محصولات",
      galleryCap: "تصویر مرجع محصول — تصویر مشخصات نیست",
      related: "فرم‌های اصلی مرتبط", relatedAll: "همه محصولات",
      stdLbl: "استاندارد مرجع", formLabel: "فرم",
      gradesValue: "گرید تأییدشده", productsValue: "محصول",
      gradeNote: "گرید در زمان سفارش تأیید می‌شود؛ مشخصات فنی قبل از خرید توسط تیم تأیید می‌شود.",
      standardValue: "استاندارد مرجع", dimsValue: "ابعاد",
      noGrade: "گرید در زمان سفارش تأیید می‌شود؛ مشخصات فنی قبل از خرید توسط تیم تأیید می‌شود.",
      titleSuffix: " | BEHINTECK",
      metaSuffix: " | تأمین تیتانیوم"
    }
  };

  var P = {
    arrow: '<path d="M4 12h16M13 5l7 7-7 7"/>',
    std: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14.5 14.5 0 0 1 0 18 14.5 14.5 0 0 1 0-18z"/>',
    grade: '<path d="m12 2.5 8 4.5v9.5l-8 4.5-8-4.5V7l8-4.5z"/><path d="m12 17.5 7-4-7-4-7 4 7 4z"/>',
    box: '<path d="m12 2.5 8 4.5v9.5l-8 4.5-8-4.5V7l8-4.5z"/>',
    doc: '<path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h8M8 17h5"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    note: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>',
    form: '<path d="M4 20 10 6l4 8 3-5 3 11z"/>',
    ruler: '<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 1.5 1.5M10 10l1.5 1.5M13 7l1.5 1.5"/>'
  };
  var icon = function (path, w) {
    return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + path + '</svg>';
  };

  /* ---------- resolve family ---------- */
  var scriptTag = document.querySelector("script[data-family]");
  var familyId = scriptTag ? scriptTag.getAttribute("data-family") : null;
  if (!familyId) {
    var metaEl = document.querySelector('meta[name="family-id"]');
    familyId = metaEl ? metaEl.getAttribute("content") : null;
  }
  var D = window.BEHINTECK;
  if (!D || !D.core_products || !D.meta) return;
  var core = D.core_products.find(function (c) { return c.id === familyId; });
  if (!core) return;

  var fa = (window.BEHINTECK_I18N && window.BEHINTECK_I18N.lang && window.BEHINTECK_I18N.lang() === "fa");
  var t = fa ? L.fa : L.en;

  function render() {
    fa = (window.BEHINTECK_I18N && window.BEHINTECK_I18N.lang && window.BEHINTECK_I18N.lang() === "fa");
    t = fa ? L.fa : L.en;

    var name = fa ? core.fa : core.name;
    var intro = fa ? core.intro_fa : core.intro_en;
    var dims = fa ? core.dims_fa : core.dims_en;
    var forms = fa ? core.forms_fa : core.forms_en;
    var alts = fa ? core.alt_fa : core.alt;
    var note = fa ? core.note_fa : core.note_en;

    var std = (D.standards || []).filter(function (s) { return s.code === core.standard; })[0];
    var grades = (D.grades || []).filter(function (g) { return core.grades.indexOf(g.id) >= 0; });
    var products = (D.products || []).filter(function (p) { return core.products.indexOf(p.id) >= 0; });
    var otherCore = D.core_products.filter(function (c) { return c.id !== core.id; });

    var html = '';
    var iconArrow = icon(P.arrow);
    var iconStd = icon(P.std);

    html += '<main class="fam-page">';

    /* breadcrumb + hero */
    html += '<header class="fam-hero"><div class="core-wrap">';
    html += '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">' + t.bcHome + '</a><span aria-hidden="true">/</span><a href="products.html">' + t.bcProducts + '</a><span aria-hidden="true">/</span><span aria-current="page">' + name + '</span></nav>';
    html += '<div class="fam-hero-grid"><div>';
    html += '<span class="core-eyebrow">' + t.coreTag + '</span>';
    html += '<h1>' + name + '</h1>';
    html += '<p class="fam-intro">' + intro + '</p>';
    html += '<div class="fam-badges">';
    html += '<span class="fam-badge fam-badge--std">' + iconStd + '<span>' + core.standard + '</span></span>';
    html += grades.length
      ? '<span class="fam-badge">' + icon(P.grade) + '<span>' + grades.length + ' ' + t.gradesValue + '</span></span>'
      : '<span class="fam-badge">' + icon(P.grade) + '<span>' + t.noGrade + '</span></span>';
    html += products.length ? '<span class="fam-badge">' + icon(P.box) + '<span>' + products.length + ' ' + t.productsValue + '</span></span>' : '';
    html += '</div>';
    html += '<div class="fam-hero-actions">';
    html += '<a class="core-btn core-btn-primary" href="rfq.html?product=' + core.id + '">' + t.cta1 + ' ' + iconArrow + '</a>';
    html += '<a class="core-btn core-btn-ghost" href="products.html">' + t.cta2 + '</a>';
    html += '</div></div>';
    html += '<figure class="fam-figure"><img src="images/' + core.image + '" alt="' + alts + '" loading="eager" decoding="async" width="900" height="700"/><span class="fam-fig-cap">' + t.galleryCap + '</span></figure>';
    html += '</div></div></header>';

    /* forms & configurations */
    html += '<section class="fam-section"><div class="core-wrap">';
    html += '<div class="fam-head-row"><div><span class="core-eyebrow">01</span><h2 class="core-h2" style="margin-top:12px;">' + t.forms + '</h2></div></div>';
    html += '<ul class="fam-forms" role="list">';
    forms.forEach(function (f) { html += '<li class="fam-form-chip">' + icon(P.form) + '<span>' + f + '</span></li>'; });
    html += '</ul>';
    html += '<div class="fam-std" style="margin-top:22px;"><span class="fam-std-badge">' + icon(P.ruler) + '</span><div class="fam-std-body"><b>' + t.dimsValue + '</b><p>' + dims + '</p><p class="fam-std-note">' + iconRulerNote(note) + '</p></div></div>';
    html += '</div></section>';

    /* technical information */
    html += '<section class="fam-section fam-section--alt"><div class="core-wrap">';
    html += '<div class="fam-head-row"><div><span class="core-eyebrow">02</span><h2 class="core-h2" style="margin-top:12px;">' + t.specTitle + '</h2></div></div>';
    html += '<table class="fam-spec-table"><caption>' + (fa ? "مشخصات فنی" : "Technical information") + '</caption><thead><tr><th scope="col">' + (fa ? "مورد" : "Item") + '</th><th scope="col">' + (fa ? "مقدار" : "Value") + '</th></tr></thead><tbody>';
    var specRows = [
      [t.formLabel, name],
      [t.dimsValue, dims],
      [t.standardValue, core.standard + (std ? " — " + (fa ? (std.fa || std.title) : std.title) : "")],
      [fa ? "گرید‌های مرجع" : "Reference grades", grades.length ? grades.map(function (g) { return fa ? (g.fa || g.code) : g.code; }).join(" · ") : (fa ? "به‌صورت سفارشی" : "To order")],
      [fa ? "فرم‌های عرضه" : "Supply forms", forms.join(" · ")],
      [fa ? "محصولات" : "Products in this form", products.map(function (p) { return p.id; }).join(" · ")]
    ];
    specRows.forEach(function (row) { html += '<tr><th scope="row">' + row[0] + '</th><td>' + row[1] + '</td></tr>'; });
    html += '</tbody></table>';
    html += '</div></section>';

    /* grades & standards */
    html += '<section class="fam-section"><div class="core-wrap">';
    html += '<div class="fam-head-row"><div><span class="core-eyebrow">03</span><h2 class="core-h2" style="margin-top:12px;">' + t.gradesLbl + '</h2></div></div>';
    if (grades.length) {
      html += '<div class="fam-grade-grid">';
      grades.forEach(function (g) {
        html += '<article class="fam-grade"><div class="fam-grade-top"><div><div class="fam-grade-code">' + (fa ? (g.fa || g.code) : g.code) + '</div><div class="fam-grade-name">' + g.designation + '</div></div><a class="text-link" href="grade.html?id=' + g.id + '" aria-label="' + g.code + '">' + icon(P.arrow) + '</a></div>';
        html += '<div class="fam-grade-meta"><span>' + g.composition + '</span><span>' + g.density + ' g/cm³</span><span>UTS ' + g.uts + ' MPa</span><span>YS ' + g.ys + ' MPa</span></div></article>';
      });
      html += '</div>';
    } else {
      html += '<p class="core-lead">' + t.noGrade + '</p>';
    }
    html += '<div style="margin-top:22px;" class="fam-std"><span class="fam-std-badge">' + iconStd + '</span><div class="fam-std-body"><b>' + core.standard + (std && std.edition ? " · " + (fa ? "ویرایش" : "Edition") + " " + std.edition : "") + '</b><p>' + (fa ? (std ? (std.fa || std.title) : "") : (std ? std.title : "")) + '</p><p class="fam-std-note">' + (fa ? (std ? (std.scope_fa || std.scope) : "") : (std ? std.scope : "")) + '</p></div></div>';
    html += '</div></section>';

    /* inquiry requirements */
    html += '<section class="fam-section fam-section--alt"><div class="core-wrap"><div class="fam-inquiry">';
    html += '<span class="core-eyebrow">04</span><h2 class="core-h2" style="margin-top:12px;">' + t.inquiryRequirements + '</h2>';
    html += '<p class="core-lead" style="margin-top:14px;">' + t.reqLead + '</p>';
    html += '<div class="fam-inquiry-grid">';
    var req = [
      [P.form, t.reqForm, t.reqFormP],
      [P.grade, t.reqGrade, t.reqGradeP],
      [P.std, t.reqStd, t.reqStdP],
      [P.ruler, t.reqDims, t.reqDimsP],
      [P.box, t.reqQty, t.reqQtyP],
      [P.doc, t.reqDoc, t.reqDocP],
      [P.pin, t.reqDest, t.reqDestP],
      [P.note, t.reqNotes, t.reqNotesP]
    ];
    req.forEach(function (r) {
      html += '<div class="fam-inquiry-item">' + icon(r[0]) + '<div><strong>' + r[1] + '</strong><br><span style="color:var(--txt-mute);">' + r[2] + '</span></div></div>';
    });
    html += '</div>';
    html += '<div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:26px;align-items:center;">';
    html += '<a class="core-btn core-btn-primary" href="rfq.html?product=' + core.id + '">' + t.cta1 + ' ' + iconArrow + '</a>';
    html += '<a class="core-btn core-btn-ghost" href="products.html">' + t.cta2 + '</a>';
    html += '</div></div></div></section>';

    /* related core forms */
    html += '<section class="fam-section"><div class="core-wrap">';
    html += '<div class="fam-head-row"><div><span class="core-eyebrow">05</span><h2 class="core-h2" style="margin-top:12px;">' + t.related + '</h2></div><a class="core-btn core-btn-ghost core-btn-sm" href="products.html">' + t.relatedAll + '</a></div>';
    html += '<div class="fam-related">';
    otherCore.forEach(function (c) {
      html += '<a href="' + c.href + '"><span class="fr-mono">' + c.short.charAt(0) + '</span><span><b>' + (fa ? c.fa : c.name) + '</b><small>' + c.standard + '</small></span></a>';
    });
    html += '</div></div></section>';

    html += '</main>';

    var target = document.getElementById("famApp");
    if (target) {
      target.innerHTML = html;
    } else {
      document.body.insertAdjacentHTML("beforeend", html);
    }

    /* document title + meta description (bilingual) */
    document.title = name + " | BEHINTECK";
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", intro + " " + (fa ? "— تأمین تیتانیوم و آلیاژهای خاص در BEHINTECK" : "— titanium and specialty materials supply"));
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", name + " | BEHINTECK");
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", intro + " " + (fa ? "— تأمین تیتانیوم و آلیاژهای خاص در BEHINTECK" : "— titanium and specialty materials supply"));
    var ogLoc = document.querySelector('meta[property="og:locale"]');
    if (ogLoc) ogLoc.setAttribute("content", fa ? "fa_IR" : "en_US");
  }

  function iconRulerNote(note) {
    return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l2.5 2.5"/></svg> ' + note;
  }

  window.BEHINTECK_FAMILY_REFRESH = render;

  render();
})();
