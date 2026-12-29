/* Render the homepage hero images:
   - images/hero/scene-wide.* and scene-compact.* (static scene, drawn by the same
     titanium-scene.js used by the live canvas, so the still matches the live scene)
   - images/hero/dock-*.* (product images for the quick-access dock)
   No external services: pages are built in memory and Chromium is only used locally.
   Run with the repo's dev dependencies installed (the same as for the site tests):
     NODE_PATH=backend/node_modules node scripts/render-hero-images.cjs
   Output is committed under behinteck/images/hero/.
   Requires Playwright (bundled in backend/node_modules). Sharp is optional: without it
   the images are written as PNG. */
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const http = require("node:http");

const ROOT = path.join(__dirname, "..");
const HERO = path.join(ROOT, "behinteck", "images", "hero");
const PRODUCTS = path.join(ROOT, "behinteck", "images", "products");

const HARNESS = (view, aspect) => `<!doctype html>
<html><head><meta charset=utf-8><style>
html, body { margin: 0; height: 100%; background: linear-gradient(128deg, #e2e9f2 0%, #f9fbfe 52%, #d9e2ee 100%); }
.frame { position: relative; width: 100%; aspect-ratio: ${aspect}; overflow: hidden;
  background: radial-gradient(ellipse at 62% 32%, #ffffff 0%, rgba(255,255,255,0) 60%), linear-gradient(128deg, #e2e9f2 0%, #f9fbfe 52%, #d9e2ee 100%); }
canvas { display: block; width: 100%; height: 100%; }
</style></head><body>
<div class="frame"><canvas id="scene"></canvas></div>
<script type="module">
const { createScene } = await import('/js/titanium-scene.js');
const canvas = document.getElementById('scene');
const renderer = new (await import('/js/vendor/three.module.js')).WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
const frame = document.querySelector('.frame');
const scene = createScene(renderer, { view: '${view}' });
const w = Math.round(frame.clientWidth), h = Math.round(frame.clientHeight);
renderer.setSize(w, h, false);
scene.pose({ yaw: 0, pitch: 0, drift: 0, light: -9 });
scene.draw(w, h);
document.title = 'ok';
</script></body></html>`;

async function renderScene(chromium, { view, aspect, width, height, out }) {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  let server;
  try {
    // Serve the harness and the scene from the repo root, in memory.
    const root = path.join(ROOT, "behinteck");
    server = http.createServer((req, res) => {
      const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
      if (p === "/harness") {
        res.writeHead(200, { "Content-Type": "text/html" });
        return res.end(HARNESS(view, aspect));
      }
      const file = path.join(root, p);
      if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        res.writeHead(404);
        return res.end("not found");
      }
      res.writeHead(200, { "Content-Type": p.endsWith(".js") ? "text/javascript" : "application/octet-stream" });
      fs.createReadStream(file).pipe(res);
    });
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const port = server.address().port;
    const ctx = await browser.newContext({ viewport: { width, height } });
    const page = await ctx.newPage();
    await page.goto(`http://127.0.0.1:${port}/harness`, { waitUntil: "load" });
    await page.waitForFunction(() => /^ok/.test(document.title), null, { timeout: 60000 });
    const tmp = path.join(os.tmpdir(), `hero-${view}-${Date.now()}.png`);
    await page.locator(".frame").screenshot({ path: tmp });
    await ctx.close();
    return tmp;
  } finally {
    server && await new Promise((r) => server.close(r));
    await browser.close().catch(() => {});
  }
}

function svgImage(caption) {
  // Schematic tubesheet, drawn for the dock where no stock photo exists.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="400" viewBox="0 0 560 400">
  <defs>
    <radialGradient id="bg" cx="50%" cy="42%" r="78%">
      <stop offset="0%" stop-color="#fafbfe"/><stop offset="55%" stop-color="#eef2f8"/><stop offset="100%" stop-color="#dbe3ee"/>
    </radialGradient>
    <radialGradient id="plate" cx="42%" cy="34%" r="80%">
      <stop offset="0%" stop-color="#f2f5f9"/><stop offset="58%" stop-color="#c9d2dd"/><stop offset="100%" stop-color="#9facbf"/>
    </radialGradient>
    <radialGradient id="hole" cx="45%" cy="38%" r="70%">
      <stop offset="0%" stop-color="#2c3d55"/><stop offset="100%" stop-color="#121d2e"/>
    </radialGradient>
  </defs>
  <rect width="560" height="400" rx="34" fill="url(#bg)"/>
  <circle cx="280" cy="200" r="150" fill="url(#plate)" stroke="#31445e" stroke-width="4"/>
  <circle cx="280" cy="200" r="150" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-opacity=".55"/>
  ${Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    const x = 280 + Math.cos(a) * 92, y = 200 + Math.sin(a) * 92;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="21" fill="url(#hole)" stroke="#e8eef6" stroke-width="2.5"/>`;
  }).join("\n  ")}
  <circle cx="280" cy="200" r="48" fill="url(#hole)" stroke="#e8eef6" stroke-width="3"/>
  <circle cx="280" cy="200" r="30" fill="#1a2a40"/>
  <path d="M132 168 A150 150 0 0 1 428 168" stroke="#ffffff" stroke-width="3" fill="none" stroke-opacity=".7" stroke-linecap="round"/>
  </svg>`;
}

const DOCK = [
  { name: "bar", file: "prd-001.jpg" },
  { name: "sheet", file: "ti-sheet-001.jpg" },
  { name: "tube", file: "prd-006.jpg" },
  { name: "wire", file: "ti-wire-001.jpg" },
  { name: "forging", file: "ti-forg-002.jpg" },
];

async function main() {
  let sharp;
  try { sharp = require("sharp"); } catch { sharp = null; }
  fs.mkdirSync(HERO, { recursive: true });
  console.log("Output:", HERO);
  if (!sharp) console.log("sharp not found — images will be written as PNG.");

  // ---- scene fallbacks ----
  const { chromium } = require("@playwright/test");
  const jobs = [
    { view: "wide", aspect: "1.45", width: 1440, height: 992, out: "scene-wide" },
    { view: "compact", aspect: "1.36", width: 880, height: 647, out: "scene-compact" },
  ];
  for (const job of jobs) {
    const png = await renderScene(chromium, job);
    const out = path.join(HERO, job.out + (sharp ? ".webp" : ".png"));
    if (sharp) await sharp(png).webp({ quality: 82 }).toFile(out);
    else fs.copyFileSync(png, path.join(HERO, job.out + ".png"));
    fs.rmSync(png, { force: true });
    console.log("wrote", path.relative(ROOT, out));
  }

  // ---- dock product images ----
  for (const dock of DOCK) {
    const src = path.join(PRODUCTS, dock.file);
    const out = path.join(HERO, `dock-${dock.name}.webp`);
    if (sharp) {
      await sharp(src).resize({ width: 560, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
    } else {
      // keep the source JPEG as-is for the dock fallback
      fs.copyFileSync(src, path.join(HERO, `dock-${dock.name}.jpg`));
    }
    console.log("wrote", path.relative(ROOT, out));
  }
  const tubesheetSvg = svgImage();
  const tubesheetOut = path.join(HERO, "dock-tubesheet.webp");
  if (sharp) await sharp(Buffer.from(tubesheetSvg)).webp({ quality: 82 }).toFile(tubesheetOut);
  else fs.writeFileSync(path.join(HERO, "dock-tubesheet.svg"), tubesheetSvg);
  console.log("wrote", path.relative(ROOT, sharp ? tubesheetOut : path.join(HERO, "dock-tubesheet.svg")));
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
