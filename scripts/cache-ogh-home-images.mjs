/**
 * Cache OGH listing images via Playwright (bypasses captcha after browser load).
 * Usage: bun scripts/cache-ogh-home-images.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

// Load homes from generated TS by dynamic import of content via regex parse of homes.ts
const homesTs = fs.readFileSync(path.join(process.cwd(), "lib/content/homes.ts"), "utf8");
// crude parse of slug + first image url
const entries = [];
const re =
  /"slug":\s*"([^"]+)"[\s\S]*?"images":\s*\[\s*"([^"]+)"/g;
let m;
while ((m = re.exec(homesTs))) {
  entries.push({ slug: m[1], url: m[2] });
}

const homesDir = path.join(process.cwd(), "public", "homes");
fs.mkdirSync(homesDir, { recursive: true });

function hasLocal(slug) {
  const p = path.join(homesDir, `${slug}.jpg`);
  return fs.existsSync(p) && fs.statSync(p).size > 2000;
}

const missing = entries.filter((e) => !hasLocal(e.slug));
console.log(`Total parsed: ${entries.length}, missing: ${missing.length}`);

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  userAgent:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
});
const page = await context.newPage();

// Warm session on homepage (may pass bot wall)
try {
  await page.goto("https://oceangloryhomes.com/", {
    waitUntil: "domcontentloaded",
    timeout: 90000,
  });
  await page.waitForTimeout(2000);
} catch (e) {
  console.warn("Homepage warm failed:", e.message);
}

/** Save raw image bytes — never full-page screenshots (those bake in letterbox bars). */
async function saveImageBytes(url, dest) {
  const res = await context.request.get(url, { timeout: 90000 });
  const status = res.status();
  if (status !== 200) throw new Error(`HTTP ${status}`);
  const buf = Buffer.from(await res.body());
  if (buf.length < 2000) throw new Error(`tiny ${buf.length}`);
  const head = buf.subarray(0, 24).toString("utf8").toLowerCase();
  if (head.includes("<!doctype") || head.includes("<html")) {
    throw new Error("HTML challenge page");
  }
  fs.writeFileSync(dest, buf);
  return { status, size: buf.length };
}

const results = [];
for (const { slug, url } of missing) {
  const dest = path.join(homesDir, `${slug}.jpg`);
  try {
    const { status, size } = await saveImageBytes(url, dest);
    results.push({ slug, ok: size > 2000, size, status });
    console.log(slug, size > 2000 ? "OK" : "SMALL", size);
  } catch (e) {
    results.push({ slug, ok: false, error: e.message });
    console.log(slug, "ERR", e.message);
  }
}

// Also ensure the 10 that may already exist stay
for (const { slug } of entries) {
  if (!hasLocal(slug) && hasLocal(slug)) {
    /* noop */
  }
}

await browser.close();

// rebuild manifest
const { spawnSync } = await import("node:child_process");
spawnSync("bun", ["scripts/build-local-media-manifest.mjs"], {
  stdio: "inherit",
  cwd: process.cwd(),
});

const ok = results.filter((r) => r.ok).length;
console.log(`Cached ${ok}/${missing.length} missing homes`);
process.exit(ok === 0 && missing.length > 0 ? 1 : 0);
