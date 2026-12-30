/* Build the five core product family pages from structured catalog data.
   Removes static-HTML duplication: each page is generated from a single
   template + the canonical data in behinteck/js/data.js.
   Run: node scripts/build-family-pages.cjs
*/
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const SITE_DIR = path.join(root, "behinteck");

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(SITE_DIR, "js/data.js"), "utf8"), ctx);
const D = ctx.window.BEHINTECK;

const SITE_URL =
  process.env.SITE_URL ||
  "https://ss44-bot.github.io/behinnn/behinteck";

const meta = D.meta;
const CORE = D.core_products;

const HEAD_BASE = `
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&family=Manrope:wght@500;600;700;800&amp;family=Vazirmatn:wght@300;400;500;600;700;800&amp;family=JetBrains+Mono:wght@400;600;700&amp;display=swap" rel="stylesheet"/>
<link href="css/style.css" rel="stylesheet"/>
<link href="css/core.css" rel="stylesheet"/>
<link rel="stylesheet" href="css/header.css?v=metal3"/>
<script defer="" src="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.js"></script>
`;

const EMBED_HEAD = `<script type="application/ld+json">
{"@context":"https://schema.org","@type":"Organization","name":"${meta.brand}","url":"${SITE_URL}/","email":"${meta.email}","description":"${meta.brandSub_en}"}
</script>
`;

function pageFor(core) {
  const faName = core.fa;
  const enName = core.name;
  const faIntro = core.intro_fa;
  const enIntro = core.intro_en;
  const titleEn = `${enName} Supplier | ${meta.brand}`;
  const titleFa = `${faName} | ${meta.brand}`;
  const descFa = faIntro + " — " + meta.brandSub_fa;
  const descEn = enIntro + " — " + meta.brandSub_en;
  const url = `${SITE_URL}/${core.href}`;

  return `<!DOCTYPE html>
<html data-theme="light" dir="rtl" lang="fa">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>${titleFa}</title>
<meta content="${descFa.replace(/"/g, "&quot;")}" name="description"/>
<meta content="${titleFa}" property="og:title"/>
<meta content="${descEn.replace(/"/g, "&quot;")}" property="og:description"/>
<meta content="${url}" property="og:url"/>
<meta content="${meta.brand}" property="og:site_name"/>
<meta content="${META_IMG(core)}" property="og:image"/>
<meta content="website" property="og:type"/>
<meta content="fa_IR" property="og:locale"/>

<link href="${url}" rel="canonical"/>
<link href="${url}" hreflang="fa-IR" rel="alternate"/>
<link href="${url}" hreflang="en" rel="alternate"/>
<link href="${url}" hreflang="x-default" rel="alternate"/>
${EMBED_HEAD}
${HEAD_BASE}
</head>
<body class="fam-page">
<div class="scroll-progress"></div>
<div id="header-slot"></div>
<div id="famApp"></div>
<div id="footer-slot"></div>
<script src="js/data.js"></script>
<script src="js/datasets.js"></script>
<script src="js/site.js?v=metal1"></script>
<script defer src="js/family-page.js?v=core1" data-family="${core.id}"></script>
</body>
</html>
`;
}

function META_IMG(core) {
  return `${SITE_URL}/images/${core.image}`;
}

CORE.forEach((core) => {
  const html = pageFor(core);
  fs.writeFileSync(path.join(SITE_DIR, core.href), html);
  console.log("built", core.href, "—", core.name);
});
