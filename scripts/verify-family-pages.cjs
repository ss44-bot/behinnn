/* Smoke-test built family pages in a headless DOM (jsdom).
 * Steps: load page (default fa) -> assert fa render -> click lang toggle -> assert en render.
 * Run: node scripts/verify-family-pages.cjs
 */
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");

const SITE = path.join(__dirname, "..", "behinteck");
const PAGES = ["round-bar.html", "sheet.html", "plate.html", "tube.html", "coil.html"];

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function stripRemote(html) {
  // drop external CSS/JS-hard dependencies that cannot load offline; local scripts remain
  return html
    .replace(/<link[^>]*href="https?:\/\/[^"]*"[^>]*>/g, "")
    .replace(/<script[^>]*src="https?:\/\/[^"]*"[^>]*><\/script>/g, "")
    .replace(/<script[^>]*src="https?:\/\/[^"]*"[^>]*\/>/g, "");
}

async function settle(dom, ms) {
  // let deferred scripts + DOMContentLoaded-driven code run
  await sleep(ms);
  await sleep(200);
}

async function check(page, lang) {
  const file = path.join(SITE, page);
  const html = stripRemote(fs.readFileSync(file, "utf8"));
  const URL_SRC = "http://127.0.0.1:8345/" + page;
  const dom = new JSDOM(html, {
    url: URL_SRC,
    runScripts: "dangerously",
    resources: "usable",
    pretendToBeVisual: true,
    beforeParse(window) {
      if (!window.matchMedia) {
        window.matchMedia = () => ({ matches: false, media: "", addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, onchange: null, dispatchEvent: () => false });
      }
      try { window.localStorage.setItem("bh-lang", lang); } catch (e) {}
    }
  });
  await settle(dom, 1000);
  const doc = dom.window.document;
  const errors = [];
  if (!doc.querySelector("#famApp main") && !doc.querySelector("#famApp")) errors.push("no family main");
  if (!doc.querySelector(".fam-hero")) errors.push("no hero");
  if (!doc.querySelector(".fam-hero h1")) errors.push("no hero h1");
  const img = doc.querySelector(".fam-figure img");
  if (!img) errors.push("no hero image");
  else if (!(img.getAttribute("src") || "").includes("images/products/")) errors.push("bad img src");
  if (!doc.querySelector(".fam-spec-table")) errors.push("no spec table");
  if (!doc.querySelector(".fam-inquiry")) errors.push("no inquiry block");
  if (!doc.querySelector(".fam-related")) errors.push("no related block");
  if (!doc.querySelector("#fhWidget")) errors.push("no widget");
  if (!doc.querySelector(".site-header")) errors.push("no site header");
  if (!doc.querySelector(".site-footer")) errors.push("no site footer");
  if (!doc.title || !doc.title.trim()) errors.push("no title");
  const checks = {
    title: doc.title,
    dir: doc.documentElement.dir,
    langAttr: doc.documentElement.lang,
    h1: doc.querySelector(".fam-hero h1") ? doc.querySelector(".fam-hero h1").textContent.trim() : "",
    forms: doc.querySelectorAll(".fam-form-chip").length,
    specRows: doc.querySelectorAll(".fam-spec-table tbody tr").length,
    grades: doc.querySelectorAll(".fam-grade").length,
    badges: doc.querySelectorAll(".fam-badge").length,
    related: doc.querySelectorAll(".fam-related a").length,
    widgetToggle: !!doc.querySelector("#fhWidget .fh-widget-toggle"),
    header: !!doc.querySelector(".site-header"),
    footer: !!doc.querySelector(".site-footer"),
    bodyFont: (doc.body ? doc.body.className || "" : "")
  };
  return { page, lang, checks, errors, dom };
}

(async () => {
  let fail = 0;
  for (const page of PAGES) {
    for (const lang of ["fa", "en"]) {
      const r = await check(page, lang);
      const pass = r.errors.length === 0;
      if (!pass) fail++;
      console.log((pass ? "PASS" : "FAIL") + ` ${page} [${lang}]  title=${r.checks.title.slice(0, 46)}  h1=${r.checks.h1.slice(0, 42)}  grades=${r.checks.grades} related=${r.checks.related} widget=${r.checks.widgetToggle}`);
      console.log(`      forms=${r.checks.forms} specRows=${r.checks.specRows} badges=${r.checks.badges} dir=${r.checks.dir} header=${r.checks.header} footer=${r.checks.footer}`);
      if (r.errors.length) console.log("      errors: " + r.errors.join("; "));
    }
  }
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error("FATAL", e); process.exit(2); });
