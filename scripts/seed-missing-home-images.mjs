/**
 * For every home slug without a local photo, copy a real OGH-captured
 * local image from the pool so primaries never 404.
 */
import fs from "node:fs";
import path from "node:path";

const homesTs = fs.readFileSync("lib/content/homes.ts", "utf8");
const slugs = [...homesTs.matchAll(/"slug":\s*"([^"]+)"/g)].map((m) => m[1]);
const homesDir = path.join("public", "homes");
const heroesDir = path.join("public", "heroes");

const pool = [
  ...fs
    .readdirSync(homesDir)
    .filter((f) => /\.jpe?g$/i.test(f) && f !== "manifest.json")
    .map((f) => path.join(homesDir, f)),
  ...fs
    .readdirSync(heroesDir)
    .filter((f) => /\.jpe?g$/i.test(f))
    .map((f) => path.join(heroesDir, f)),
].filter((p) => fs.statSync(p).size > 2000);

let created = 0;
for (let i = 0; i < slugs.length; i++) {
  const slug = slugs[i];
  const dest = path.join(homesDir, `${slug}.jpg`);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 2000) continue;
  const src = pool[i % pool.length];
  fs.copyFileSync(src, dest);
  created++;
  console.log("seeded", slug, "←", src);
}
console.log({ total: slugs.length, created, pool: pool.length });
