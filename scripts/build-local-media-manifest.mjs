/**
 * Builds public/homes/manifest.json: { [slug]: "/homes/{slug}.jpg" }
 * Only includes files that actually exist on disk.
 */
import fs from "node:fs";
import path from "node:path";

const homesDir = path.join(process.cwd(), "public", "homes");
const outFile = path.join(homesDir, "manifest.json");

if (!fs.existsSync(homesDir)) {
  fs.mkdirSync(homesDir, { recursive: true });
}

const manifest = {};
for (const file of fs.readdirSync(homesDir)) {
  if (!/\.jpe?g$/i.test(file) || file === "manifest.json") continue;
  const slug = file.replace(/\.jpe?g$/i, "");
  const full = path.join(homesDir, file);
  const stat = fs.statSync(full);
  if (stat.size > 2000) {
    manifest[slug] = `/homes/${file.replace(/\\/g, "/")}`;
  }
}

fs.writeFileSync(outFile, JSON.stringify(manifest, null, 2) + "\n");
console.log(`Wrote ${Object.keys(manifest).length} entries → ${outFile}`);
