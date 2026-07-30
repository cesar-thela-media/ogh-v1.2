import fs from "node:fs";
import path from "node:path";

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (/\.(ts|tsx)$/.test(ent.name)) out.push(p);
  }
  return out;
}

const files = ["lib", "components/site", "app"].flatMap((r) =>
  fs.existsSync(r) ? walk(r) : [],
);

let hits = 0;
for (const f of files) {
  const c = fs.readFileSync(f, "utf8");
  if (/[\u2013\u2014]/.test(c)) {
    console.log("HIT", f);
    hits++;
  }
}
console.log("hits", hits);

const cta = fs.readFileSync("components/site/cta-band.tsx", "utf8");
const m = cta.match(/body = "([^"]+)"/);
console.log("cta body:", m?.[1]);

const site = fs.readFileSync("lib/content/site.ts", "utf8");
const s = site.match(/serviceLine: "([^"]+)"/);
console.log("serviceLine:", s?.[1]);
