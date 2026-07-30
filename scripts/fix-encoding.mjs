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

const roots = ["lib", "components/site", "app", "assets"];
const files = roots.flatMap((r) =>
  fs.existsSync(r) ? walk(r) : [],
);

let n = 0;
for (const file of files) {
  let c = fs.readFileSync(file, "utf8");
  const orig = c;

  // em/en dashes → spaced hyphen
  c = c.replace(/\u2014/g, " - ");
  c = c.replace(/\u2013/g, " - ");

  // common mojibake
  c = c.replace(/â€™/g, "'");
  c = c.replace(/â€œ|â€\x9d/g, '"');
  c = c.replace(/â€”/g, " - ");
  c = c.replace(/â€“/g, " - ");
  c = c.replace(/Ã¢â‚¬â„¢/g, "'");
  c = c.replace(/Ã¢â‚¬"/g, " - ");
  c = c.replace(/we\?T/g, "we'");
  c = c.replace(/\uFFFD/g, "'");

  // middle dots that got mangled to "A " sequences near service line
  c = c.replace(
    /Corpus Christi\s+A.\s*Rockport\s+A.\s*Portland/g,
    "Corpus Christi · Rockport · Portland",
  );
  c = c.replace(
    /Corpus Christi A� Rockport A� Portland/g,
    "Corpus Christi · Rockport · Portland",
  );

  // collapse only " -  " double spaces from dash replace, not indentation
  c = c.replace(/ - {2,}/g, " - ");
  c = c.replace(/ {2,}- /g, " - ");

  if (c !== orig) {
    fs.writeFileSync(file, c, "utf8");
    n++;
    console.log("fixed", file);
  }
}
console.log("done", n);
