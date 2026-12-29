/* Atlas: Titanium Application Atlas — reference-card stack contract.
   Verifies structure, local assets, verified-status medical card,
   manual controls (buttons/scope/dots), zero autoplay/video, reduced-motion
   and mobile overflow. Pointer-peel happens client-side (mouse/touch). */
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("@playwright/test");
const BASE = process.env.BASE_URL || "http://127.0.0.1:8080";
let browser;
before(async () => {
  browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
});
after(async () => browser?.close());

async function open(lang = "fa", width = 1280, reduced = false) {
  const context = await browser.newContext({
    viewport: { width, height: 1000 },
    reducedMotion: reduced ? "reduce" : "no-preference",
  });
  await context.route(/https:\/\/(fonts|cdn|cdnjs)/, (route) => route.abort());
  await context.addInitScript((l) => localStorage.setItem("bh-lang", l), lang);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(`${BASE}/index.html`);
  return { context, page, errors };
}

test("atlas renders eight stacked reference cards with local assets, verified-status medical card and meaningful alt text", async () => {
  const { context, page, errors } = await open("en", 1280);
  try {
    await page.locator("#atlas").scrollIntoViewIfNeeded();
    await page.waitForTimeout(2000);
    const cards = await page.locator(".app-card").count();
    assert.equal(cards, 8);
    const topId = await page.evaluate(() => document.querySelector(".app-card.is-top").getAttribute("data-id"));
    assert.equal(topId, "ATLAS-01");
    const activeAlt = await page.locator(".app-card.is-top img").getAttribute("alt");
    assert.ok(activeAlt && activeAlt.length > 12, "top card has alt text");
    const srcs = await page.evaluate(() =>
      [...document.querySelectorAll(".app-card img")].map((i) => i.getAttribute("src")),
    );
    for (const src of srcs) {
      assert.ok(src.startsWith("images/atlas/atlas-"), "local asset: " + src);
      assert.ok(!/^https?:/i.test(src), "no external URL: " + src);
    }
    const badges = await page.evaluate(() =>
      [...document.querySelectorAll(".app-card .app-card-badge--verified")].map((b) => b.textContent.trim()),
    );
    assert.equal(badges.length, 1, "one verified application card");
    assert.match(badges[0], /Verified application/i);
    const topId2 = await page.evaluate(() => document.querySelector(".app-card.is-top").getAttribute("data-id"));
    assert.equal(topId2, "ATLAS-01");
    const topCta = page.locator(".app-card.is-top .app-card-cta");
    assert.ok(await topCta.getAttribute("href"), "CTA has a link");
    assert.deepEqual(errors, [], "no page errors");
  } finally {
    await context.close();
  }
});

test("no video/slideshow controls and no autoplay: top card stays put without interaction", async () => {
  const { context, page, errors } = await open("en", 1280);
  try {
    await page.locator("#atlas").scrollIntoViewIfNeeded();
    await page.waitForTimeout(3500);
    const playBtn = await page.locator(".atlas-btn--play, .atlas-segment, .atlas-stage video, section#atlas video").count();
    assert.equal(playBtn, 0, "no slideshow, segment or video controls");
    const topAfter = await page.evaluate(() => document.querySelector(".app-card.is-top").getAttribute("data-id"));
    assert.equal(topAfter, "ATLAS-01", "no autoplay moved the card");
    assert.deepEqual(errors, [], "no page errors");
  } finally {
    await context.close();
  }
});

test("manual controls advance and return the stack: buttons, dots, reset", async () => {
  const { context, page, errors } = await open("en", 1280);
  try {
    await page.locator("#atlas").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    await page.click(".app-stack-btn--next");
    await page.waitForTimeout(700);
    assert.equal(await page.evaluate(() => document.querySelector(".app-card.is-top").getAttribute("data-id")), "ATLAS-02");
    // dots jump directly to ATLAS-01 (medical is index 1, aerospace index 0)
    const dots = await page.locator(".app-stack-dot").all();
    await dots[0].click();
    await page.waitForTimeout(700);
    assert.equal(await page.evaluate(() => document.querySelector(".app-card.is-top").getAttribute("data-id")), "ATLAS-01");
    // reset returns to first
    await page.click(".app-stack-btn--next");
    await page.click(".app-stack-btn--next");
    await page.waitForTimeout(700);
    await page.click(".app-stack-btn--reset");
    await page.waitForTimeout(700);
    assert.equal(await page.evaluate(() => document.querySelector(".app-card.is-top").getAttribute("data-id")), "ATLAS-01");
    assert.deepEqual(errors, [], "no page errors");
  } finally {
    await context.close();
  }
});

test("atlas respects reduced motion and stays overflow-free on mobile", async () => {
  const { context, page, errors } = await open("en", 390, true);
  try {
    await page.locator("#atlas").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
    const hintHidden = await page.evaluate(() => getComputedStyle(document.querySelector(".app-stack-hint")).display === "none");
    assert.equal(hintHidden, true, "hint hidden under reduced motion");
    // reduced motion still advances via buttons
    await page.click(".app-stack-btn--next");
    await page.waitForTimeout(700);
    assert.equal(await page.evaluate(() => document.querySelector(".app-card.is-top").getAttribute("data-id")), "ATLAS-02");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    assert.equal(overflow, false, "no horizontal overflow at 390px");
    assert.deepEqual(errors, [], "no page errors");
  } finally {
    await context.close();
  }
});
