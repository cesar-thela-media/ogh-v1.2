import fs from "node:fs";
import path from "node:path";

const scratch =
  process.env.SCRATCH ||
  "C:/Users/idder/AppData/Local/Temp/grok-goal-2c2a29c5f69c/implementer";
fs.mkdirSync(scratch, { recursive: true });

const homesTs = fs.readFileSync("lib/content/homes.ts", "utf8");
const slugs = [...homesTs.matchAll(/"slug":\s*"([^"]+)"/g)].map((m) => m[1]);
const manifest = JSON.parse(
  fs.readFileSync("public/homes/manifest.json", "utf8"),
);

const lines = [];
let present = 0;
for (const slug of slugs) {
  const local = manifest[slug];
  const disk = local ? path.join("public", local.replace(/^\//, "")) : null;
  const exists = disk && fs.existsSync(disk) && fs.statSync(disk).size > 2000;
  if (exists) present++;
  lines.push(
    exists
      ? `${slug}\tPRESENT ${local} size=${fs.statSync(disk).size}`
      : `${slug}\tABSENT`,
  );
}
const out =
  lines.join("\n") +
  `\nTOTAL ${slugs.length} LOCAL_PRESENT ${present}\n`;
const dest = path.join(scratch, "home-media-audit.txt");
fs.writeFileSync(dest, out);
console.log(out);
console.log("wrote", dest);
