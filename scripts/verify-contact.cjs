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
      w.matchMedia = () => ({ matches: false, media: "", addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, onchange: null, dispatchEvent: () => false });
      try { w.localStorage.setItem("bh-lang", lang); } catch (e) {}
    }
  });
  await sleep(1100); await sleep(200);
  const doc = dom.window.document;
  const errors = [];
  const body = doc.body.textContent;
  if (/0000|\+98\s*21|\+98\s*912/.test(body)) errors.push("placeholder contact numbers still present");
  if (/تهران، منطقه صنعتی|Saturday–Thursday|۹:۰۰|9:00–18:00/.test(body)) errors.push("unverified hours/address still present");
  if (!doc.querySelector("#contactForm")) errors.push("no contact form");
  if (!doc.querySelector("a[href^='mailto:rfq@behinteck.com']")) errors.push("no email link");
  const text = body.replace(/\s+/g, " ").trim();
  const plateBodies = Array.from(doc.querySelectorAll(".plate")).map(p => p.textContent.replace(/\s+/g, " ").trim().slice(0, 160));
  return { page, lang, checks: { text: text.slice(0, 200), plates: plateBodies }, errors, dom };
}
(async () => {
  let fail = 0;
  for (const lang of ["fa", "en"]) {
    const r = await check("contact.html", lang);
    const pass = r.errors.length === 0;
    if (!pass) fail++;
    console.log((pass ? "PASS" : "FAIL") + ` contact.html [${lang}]`);
    for (const p of r.checks.plates) console.log("   plate:", p);
    if (r.errors.length) console.log("   errors:", r.errors.join("; "));
  }
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error("FATAL", e); process.exit(2); });
