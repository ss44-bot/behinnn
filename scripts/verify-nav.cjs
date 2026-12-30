const fs = require("node:fs"), path = require("node:path");
const { JSDOM } = require("jsdom");
const SITE = path.join(__dirname, "..", "behinteck");
function stripRemote(html) {
  return html
    .replace(/<link[^>]*href="https?:\/\/[^"]*"[^>]*>/g, "")
    .replace(/<script[^>]*src="https?:\/\/[^"]*"[^>]*><\/script>/g, "")
    .replace(/<script[^>]*src="https?:\/\/[^"]*"[^>]*\/>/g, "");
}
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function check(page, lang) {
  const file = path.join(SITE, page);
  const dom = new JSDOM(stripRemote(fs.readFileSync(file, "utf8")), {
    url: "http://127.0.0.1:8345/" + page,
    runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
    beforeParse(w){
      w.matchMedia = () => ({ matches: true, media: "", addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, onchange: null, dispatchEvent: () => false });
      try { w.localStorage.setItem("bh-lang", lang); } catch (e) {}
    }
  });
  await sleep(1100); await sleep(200);
  const doc = dom.window.document;
  const nav = doc.querySelector("#mainNav");
  const links = nav ? Array.from(nav.querySelectorAll("a")).map(a => ({text: a.textContent.trim().slice(0, 34), href: a.getAttribute("href")})) : [];
  const brands = doc.querySelector(".brand") ? doc.querySelector(".brand").textContent.replace(/\s+/g," ").slice(0,60) : "NONE";
  return { page, lang, links, brands, errors: [] };
}
(async () => {
  let ok = true;
  for (const [page, lang] of [["index.html","fa"],["index.html","en"],["round-bar.html","en"],["resources.html","fa"]]) {
    const r = await check(page, lang);
    console.log(`\n--- ${page} [${lang}] brands=${r.brands}`);
    r.links.forEach(l => console.log(`   ${l.text.padEnd(38)} -> ${l.href}`));
  }
})().catch(e => { console.error("FATAL", e); process.exit(2); });
