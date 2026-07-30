import fs from "fs";
import path from "path";

const root = process.cwd();
const rawPath = path.join(root, "data/live-scrape/raw-mcp.txt");
const raw = fs.readFileSync(rawPath, "utf8");
const start = raw.indexOf("{");
let depth = 0;
let end = -1;
for (let i = start; i < raw.length; i++) {
  if (raw[i] === "{") depth++;
  else if (raw[i] === "}") {
    depth--;
    if (depth === 0) {
      end = i;
      break;
    }
  }
}
const data = JSON.parse(raw.slice(start, end + 1));

const outDir = path.join(root, "data/live-scrape");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "full.json"), JSON.stringify(data, null, 2));

const pages = data.results.pages;
const props = data.results.properties;

const summary = {
  pageCount: data.pageCount,
  propertyCount: data.propertyCount,
  pages: Object.keys(pages),
  privacyLen: pages["https://oceangloryhomes.com/privacy-policy/"]?.text?.length || 0,
  newsPreview: pages["https://oceangloryhomes.com/news/"]?.text?.slice(0, 1200) || "",
  privacyPreview: pages["https://oceangloryhomes.com/privacy-policy/"]?.text?.slice(0, 1500) || "",
  westPreview:
    props["https://oceangloryhomes.com/property/10-westpointe/"]?.text?.slice(0, 2000) || "",
  propSlugs: Object.keys(props).map((u) => u.split("/property/")[1]?.replace(/\/$/, "")),
};
fs.writeFileSync(path.join(outDir, "summary.json"), JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2).slice(0, 4000));
