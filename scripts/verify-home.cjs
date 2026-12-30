/* Smoke-test the homepage in a headless DOM (default fr).
 * Run: node scripts/verify-home.cjs
 */
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");
const SITE = path.join(__dirname, "..", "behinteck");
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function stripRemote(html) {
  return html
    .replace(/<link[^>]*href="https?:\/\/[^"]*"[^>]*>/g, "")
    .replace(/<script[^>]*src="https?:\/\/[^"]*"[^>]*><\/script>/g, "")
    .replace(/<script[^>]*src="https?:\/\/[^"]*"[^>]*\/>/g, "");
}

async function check(page, lang) {
  const file = path.join(SITE, page);
  const dom = new JSDOM(stripRemote(fs.readFileSync(file, "utf8")), {
    url: "http://127.0.0.1:8345/" + page,
    runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
    beforeParse(window) {
      window.matchMedia = window.matchMedia || (() => ({ matches: false, media: "", addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, onchange: null, dispatchEvent: () => false }));
      try { window.localStorage.setItem("bh-lang", lang); } catch (e) {}
    }
  });
  await sleep(1100); await sleep(200);
  const doc = dom.window.document;
  const errors = [];
  const isResources = page === "resources.html";
  const techpanel = doc.querySelector("#techpanelList");
  const grid = doc.querySelector("#coreProductsGrid");
  const band = doc.querySelector("#additionalBand");
  if (!isResources) {
    if (!techpanel) errors.push("no techpanel");
    if (!grid) errors.push("no core grid");
    if (!band) errors.push("no additional band");
    if (!doc.querySelector(".core-hero")) errors.push("no hero");
    if (!doc.querySelector(".core-cta")) errors.push("no final cta");
  } else {
    if (!doc.querySelector(".res-grid")) errors.push("no resources grid");
    if (!doc.querySelector(".res-main")) errors.push("no res main");
    if (!doc.querySelector(".final-inquiry")) errors.push("no final inquiry");
    if (doc.querySelectorAll(".res-card").length < 6) errors.push("too few res cards");
  }
  if (!doc.querySelector(".site-header")) errors.push("no header");
  if (!doc.querySelector(".site-footer")) errors.push("no footer");
  if (!doc.querySelector("#fhWidget")) errors.push("no widget");
  const checks = {
    title: doc.title, dir: doc.documentElement.dir, lang: doc.documentElement.lang,
    techpanelItems: techpanel ? techpanel.querySelectorAll("a").length : -1,
    gridCards: grid ? grid.querySelectorAll(".core-card").length : -1,
    bandText: band ? band.textContent.replace(/\s+/g, " ").trim().slice(0, 100) : "",
    gridAlts: grid ? Array.from(grid.querySelectorAll(".core-card img")).map(i => i.getAttribute("alt")).join(" | ") : "",
    gridSrcs: grid ? Array.from(grid.querySelectorAll(".core-card img")).map(i => i.getAttribute("src")).join(" | ") : "",
    resCount: doc.querySelectorAll(".res-card").length,
    resources: !!doc.querySelector("#resources") || !!doc.querySelector(".res-main")
  };
  return { page, lang, checks, errors, dom };
}

(async () => {
  let fail = 0;
  for (const page of ["index.html", "resources.html"]) {
    for (const lang of ["fa", "en"]) {
      const r = await check(page, lang);
      const pass = r.errors.length === 0;
      if (!pass) fail++;
      console.log((pass ? "PASS" : "FAIL") + ` ${page} [${lang}]  title=${r.checks.title.slice(0,60)}`);
      console.log(`      dir=${r.checks.dir} lang=${r.checks.lang} techpanel=${r.checks.techpanelItems} grid=${r.checks.gridCards} resources=${r.checks.resources}`);
      console.log(`      band: ${r.checks.bandText}`);
      console.log(`      alts: ${r.checks.gridAlts.slice(0, 120)}`);
      if (r.errors.length) console.log("      errors: " + r.errors.join("; "));
    }
  }
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error("FATAL", e); process.exit(2); });
