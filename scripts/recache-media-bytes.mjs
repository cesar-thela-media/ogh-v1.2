/**
 * Re-download OGH media as clean image captures (no letterboxed full-page screenshots).
 *
 * Strategy: load each remote image in a blank page and screenshot the <img> element.
 * That preserves native aspect ratio and avoids black bars from image-viewer chrome.
 *
 * Usage: bun scripts/recache-media-bytes.mjs
 * Note: needs a free Playwright Chromium launch (close other Playwright MCP sessions if launch times out).
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const heroesDir = path.join(root, "public", "heroes");
const homesDir = path.join(root, "public", "homes");
fs.mkdirSync(heroesDir, { recursive: true });
fs.mkdirSync(homesDir, { recursive: true });

const heroJobs = {
  "landing-hero.jpg":
    "https://oceangloryhomes.com/wp-content/uploads/2022/11/exterior.jpg",
  "cta-band.jpg":
    "https://oceangloryhomes.com/wp-content/uploads/2022/11/exterior.jpg",
  "portfolio-kitchen.jpg":
    "https://oceangloryhomes.com/wp-content/uploads/2022/11/kitchen.jpg",
  "portfolio-bath.jpg":
    "https://oceangloryhomes.com/wp-content/uploads/2022/11/bath.jpg",
  "portfolio-bedroom.jpg":
    "https://oceangloryhomes.com/wp-content/uploads/2022/11/bedroom.jpg",
  "portfolio-dining.jpg":
    "https://oceangloryhomes.com/wp-content/uploads/2022/11/dining.jpg",
  "portfolio-entry.jpg":
    "https://oceangloryhomes.com/wp-content/uploads/2022/11/entryway.jpg",
  "portfolio-living.jpg":
    "https://oceangloryhomes.com/wp-content/uploads/2026/04/home-builder-details.jpg",
  // Photo-led community cards — real home exteriors (not plat maps)
  "community-rcc.jpg":
    "https://oceangloryhomes.com/wp-content/uploads/2024/10/103-St-Andrew-Rendering.jpg",
  "community-daniels.jpg":
    "https://oceangloryhomes.com/wp-content/uploads/2026/03/2D5595E4-36EF-4B36-A9D8-DC4FF365EE26.png",
  "community-southwind.jpg":
    "https://oceangloryhomes.com/wp-content/uploads/2024/11/15-Tradewinds-Front-.jpg",
  "community-daryas.jpg":
    "https://oceangloryhomes.com/wp-content/uploads/2024/11/1511-Cape-Velero-Front-2048x1216.jpg",
  "community-harbor.jpg":
    "https://oceangloryhomes.com/wp-content/uploads/2022/06/14-Tradewinds-Front-Exterior.jpeg",
};

const homesTs = fs.readFileSync(path.join(root, "lib/content/homes.ts"), "utf8");
const homeEntries = [];
const re = /"slug":\s*"([^"]+)"[\s\S]*?"images":\s*\[\s*"([^"]+)"/g;
let m;
while ((m = re.exec(homesTs))) {
  homeEntries.push({ slug: m[1], url: m[2] });
}

const browser = await chromium.launch({
  headless: true,
  timeout: 120000,
});
const context = await browser.newContext({
  userAgent:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  viewport: { width: 1600, height: 1200 },
  deviceScaleFactor: 1,
});
const page = await context.newPage();

console.log("Warming session…");
try {
  await page.goto("https://oceangloryhomes.com/", {
    waitUntil: "domcontentloaded",
    timeout: 90000,
  });
  await page.waitForTimeout(1500);
  console.log("Homepage:", await page.title());
} catch (e) {
  console.warn("Warm failed:", e.message);
}

async function captureImage(url, dest) {
  await page.setContent(
    `<!DOCTYPE html><html><body style="margin:0;background:#fff"><img id="i" src="${url}" style="display:block;max-width:none"/></body></html>`,
    { waitUntil: "load", timeout: 90000 },
  );
  await page.waitForFunction(
    () => {
      const i = document.getElementById("i");
      return i && i.complete && i.naturalWidth > 50;
    },
    { timeout: 60000 },
  );
  await page.locator("#i").screenshot({ path: dest, type: "jpeg", quality: 90 });
  const size = fs.statSync(dest).size;
  if (size < 2000) throw new Error(`tiny ${size}`);
  return size;
}

let heroOk = 0;
for (const [file, url] of Object.entries(heroJobs)) {
  const dest = path.join(heroesDir, file);
  try {
    const size = await captureImage(url, dest);
    console.log("HERO OK", file, size);
    heroOk++;
  } catch (e) {
    console.log("HERO FAIL", file, e.message);
  }
}

let homeOk = 0;
for (const { slug, url } of homeEntries) {
  const dest = path.join(homesDir, `${slug}.jpg`);
  try {
    const size = await captureImage(url, dest);
    console.log("HOME OK", slug, size);
    homeOk++;
  } catch (e) {
    console.log("HOME FAIL", slug, e.message);
  }
}

await browser.close();

const { spawnSync } = await import("node:child_process");
spawnSync("bun", ["scripts/build-local-media-manifest.mjs"], {
  stdio: "inherit",
  cwd: root,
});

console.log(
  `\nDone. heroes ${heroOk}/${Object.keys(heroJobs).length}, homes ${homeOk}/${homeEntries.length}`,
);
process.exit(heroOk < 10 ? 1 : 0);
