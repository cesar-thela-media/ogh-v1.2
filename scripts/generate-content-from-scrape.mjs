/**
 * Generate lib/content/* from live oceangloryhomes.com scrape (full.json).
 */
import fs from "fs";
import path from "path";

const root = process.cwd();
const data = JSON.parse(
  fs.readFileSync(path.join(root, "data/live-scrape/full.json"), "utf8")
);
const pages = data.results.pages;
const props = data.results.properties;

const FOR_SALE_URL = "https://oceangloryhomes.com/new-homes-corpus-christi/";
const SOLD_URL = "https://oceangloryhomes.com/recently_sold/";

function cleanText(t = "") {
  return t
    .replace(/\u0000/g, "")
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function stripChrome(text = "") {
  // Drop nav/footer noise for body extraction
  let t = cleanText(text);
  t = t.replace(/^Call us today at[\s\S]*?Contact\n+/i, "");
  t = t.replace(/\nCall Us Today at[\s\S]*$/i, "");
  t = t.replace(/\nOcean Glory Homes is a locally owned[\s\S]*$/i, "");
  t = t.replace(/\n¿Hablas español\?[\s\S]*$/i, "");
  t = t.replace(/\nCopyright © Ocean Glory Homes[\s\S]*$/i, "");
  t = t.replace(/\nLeave a Reply[\s\S]*$/i, "");
  t = t.replace(/\n0\nREPLIES[\s\S]*$/i, "");
  return t.trim();
}

function esc(s = "") {
  return String(s)
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$\{/g, "\\${");
}

function extractProperty(url, statusFromList) {
  const raw = props[url];
  if (!raw || raw.error) return null;
  const text = cleanText(raw.text || "");
  const slug = url.split("/property/")[1]?.replace(/\/$/, "") || "";
  const name =
    (raw.h1?.[0] || raw.title || slug)
      .replace(/ - Ocean Glory Homes$/i, "")
      .replace(/,\s*$/, "")
      .replace(/\s+/g, " ")
      .trim();

  // Status
  let status = statusFromList || "sold";
  const upper = text.toUpperCase();
  if (statusFromList === "for-sale") status = "for-sale";
  else if (statusFromList === "under-contract") status = "under-contract";
  else if (/\bSOLD\b/.test(upper) && statusFromList !== "for-sale")
    status = "sold";
  else if (/UNDER CONTRACT/.test(upper)) status = "under-contract";
  else if (/FOR SALE/.test(upper)) status = "for-sale";

  // Beds / baths / sqft / garage from features block
  const bedM = text.match(/(\d+(?:\.\d+)?)\s*bed/i);
  const bathM = text.match(/(\d+(?:\.\d+)?)\s*bath/i);
  const sqftM =
    text.match(/Floor Area is\s*([\d,]+)\s*sqft/i) ||
    text.match(/([\d,]+)\s*sqft/i);
  const lotM = text.match(/Land is\s*([\d,]+)\s*sqft/i);
  const garageM =
    text.match(/(\d)\s*Garage/i) ||
    text.match(/(\d)\s*Parking Spaces/i) ||
    text.match(/(\d)[\s-]*car garage/i);

  // Description: between Description and Property Features
  let description = "";
  const descMatch = text.match(
    /Description\n([\s\S]*?)(?:\nProperty Features|\nCall Us Today)/i
  );
  if (descMatch) {
    description = stripChrome(descMatch[1])
      .replace(/^[\s\S]*?House[^\n]*\n+/i, "")
      .trim();
  }
  if (!description) {
    description = stripChrome(text).slice(0, 1200);
  }

  // Features bullets after Property Features or dash lines
  const features = [];
  const dashLines = text.match(/^- .+$/gm);
  if (dashLines) {
    for (const line of dashLines) {
      features.push(line.replace(/^-+\s*/, "").trim());
    }
  }
  // Also capture lines under Property Features grid-ish
  const featBlock = text.match(
    /Property Features\n([\s\S]*?)(?:\nCall Us Today|\nLeave a Reply|\n0\nREPLIES|$)/i
  );
  if (featBlock && features.length === 0) {
    const lines = featBlock[1]
      .split("\n")
      .map((l) => l.trim())
      .filter(
        (l) =>
          l &&
          !/^House$/i.test(l) &&
          !/^New Construction$/i.test(l) &&
          l.length > 2 &&
          l.length < 120
      );
    for (const l of lines) {
      if (/^\d+(\.\d+)?\s*(bed|bath)/i.test(l)) continue;
      if (/Parking Spaces|Floor Area|Garage/i.test(l)) {
        features.push(l);
        continue;
      }
      if (!features.includes(l) && !/^\d+$/.test(l)) features.push(l);
    }
  }

  // Summary: first non-empty descriptive sentence after status line
  let summary = "";
  const statusLine = text.match(
    /(Under Construction\s*\|\s*[^\n]+|FOR SALE|UNDER CONTRACT|SOLD)[^\n]*/i
  );
  if (statusLine) summary = statusLine[0].replace(/\s+/g, " ").trim();
  if (!summary) summary = description.split("\n").find((l) => l.length > 40) || name;

  // Images - prefer non-thumb
  const images = (raw.imgs || [])
    .map((i) => i.src)
    .filter(
      (s) =>
        s &&
        !/logo|100x100|80x80|150x150/i.test(s) &&
        !s.includes("ocean-glory-homes-.png")
    );

  // Address / city / zip
  let address = name;
  let city = "Rockport";
  let state = "TX";
  let zip = undefined;
  const zipM = text.match(/\b(78\d{3})\b/);
  if (zipM) zip = zipM[1];
  if (/Corpus/i.test(text)) city = "Corpus Christi";
  if (/Portland/i.test(text) && !/Rockport/i.test(name)) {
    /* keep Rockport default for most inventory */
  }

  // Community heuristics
  let community = undefined;
  if (/country club|forest hills|st andrews|augusta|cypress|doral|champions/i.test(text + name))
    community = "Rockport Country Club";
  if (/tradewinds|cape velero|southwind/i.test(text + name))
    community = community || "Southwind Harbor";
  if (/westpointe|northpointe|sunrise|fulton beach/i.test(text + name))
    community = community || "Rockport Waterfront";

  const tones = ["navy", "sand", "ocean", "driftwood"];
  const tone = tones[Math.abs(hash(slug)) % tones.length];

  return {
    slug,
    name: toTitle(name),
    address: toTitle(address),
    city,
    state,
    zip,
    status,
    beds: bedM ? Number(bedM[1]) : undefined,
    baths: bathM ? Number(bathM[1]) : undefined,
    sqft: sqftM ? Number(sqftM[1].replace(/,/g, "")) : undefined,
    lotSqft: lotM ? Number(lotM[1].replace(/,/g, "")) : undefined,
    garage: garageM ? `${garageM[1]}-car` : undefined,
    community,
    summary: summary.slice(0, 280),
    description: description.slice(0, 4000),
    features: features.slice(0, 24),
    images: images.slice(0, 12),
    liveUrl: url,
    tone,
    featured: status === "for-sale",
  };
}

function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
}

function toTitle(s) {
  return s
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bTx\b/g, "TX")
    .replace(/\bN\b/g, "N");
}

// Build status maps from listing pages
const forSaleProps = new Set(pages[FOR_SALE_URL]?.props || []);
const soldProps = new Set(pages[SOLD_URL]?.props || []);
const forSaleText = pages[FOR_SALE_URL]?.text || "";

const homes = [];
const seen = new Set();

for (const url of Object.keys(props)) {
  const cleanUrl = url.replace(/#.*$/, "");
  if (seen.has(cleanUrl)) continue;
  seen.add(cleanUrl);
  if (!cleanUrl.includes("/property/")) continue;

  let listStatus = undefined;
  if (forSaleProps.has(cleanUrl)) {
    // Live for-sale page mixes available + under-contract cards.
    // Card starts with "New" or address for available; "Under Contract" badge for UC.
    const slug = cleanUrl.split("/property/")[1]?.replace(/\/$/, "") || "";
    const titleish = slug.replace(/-/g, "[\\s-]+");
    const cardRe = new RegExp(
      `(New\\n)?([\\s\\S]{0,40}?)${titleish}([\\s\\S]{0,180})`,
      "i"
    );
    const m = forSaleText.match(cardRe);
    const window = m ? m[0] : "";
    const ahead = m
      ? forSaleText.slice(
          Math.max(0, forSaleText.indexOf(m[0]) - 40),
          forSaleText.indexOf(m[0]) + m[0].length
        )
      : "";
    if (/Under Contract/i.test(ahead) || /Under Contract\n/i.test(window)) {
      listStatus = "under-contract";
    } else if (/FOR SALE/i.test(window) || /^New\n/i.test(window) || m?.[1]) {
      listStatus = "for-sale";
    } else {
      // Default for remaining for-sale page items that aren't New: under contract
      listStatus = "under-contract";
    }
    // Explicit available addresses from live "New" / FOR SALE cards
    const available = new Set([
      "116-forest-hills",
      "117-forest-hills",
      "118-forest-hills",
      "10-westpointe",
      "15-tradewinds",
    ]);
    if (available.has(slug)) listStatus = "for-sale";
  } else if (soldProps.has(cleanUrl)) {
    listStatus = "sold";
  }

  const home = extractProperty(cleanUrl, listStatus);
  if (home && home.slug) homes.push(home);
}

// Prefer for-sale first order matching live list
const order = [
  ...(pages[FOR_SALE_URL]?.props || []),
  ...(pages[SOLD_URL]?.props || []),
].map((u) => u.split("/property/")[1]?.replace(/\/$/, ""));
homes.sort((a, b) => {
  const ia = order.indexOf(a.slug);
  const ib = order.indexOf(b.slug);
  if (ia === -1 && ib === -1) return a.slug.localeCompare(b.slug);
  if (ia === -1) return 1;
  if (ib === -1) return -1;
  return ia - ib;
});

// Mark first 5 for-sale as featured
let fcount = 0;
for (const h of homes) {
  if (h.status === "for-sale" && fcount < 5) {
    h.featured = true;
    fcount++;
  } else if (h.status !== "for-sale") {
    h.featured = false;
  }
}

// Reviews from reviews page
const reviewsText = stripChrome(pages["https://oceangloryhomes.com/reviews/"]?.text || "");
const reviews = parseReviews(reviewsText);

// Privacy
const privacyText = stripChrome(
  pages["https://oceangloryhomes.com/privacy-policy/"]?.text || ""
);

// News
const newsText = stripChrome(pages["https://oceangloryhomes.com/news/"]?.text || "");
const newsItems = parseNews(newsText, pages["https://oceangloryhomes.com/news/"]?.imgs || []);

// Portfolio images by category (live uses tabs - we get all imgs)
const portfolioImgs = (pages["https://oceangloryhomes.com/portfolio-of-homes/"]?.imgs || [])
  .map((i) => i.src)
  .filter((s) => s && !/logo|ocean-glory-homes-\.png/i.test(s));

// Home copy from home page
const homeText = stripChrome(pages["https://oceangloryhomes.com/"]?.text || "");

// Write homes.ts
const homesTs = `/**
 * AUTO-GENERATED from oceangloryhomes.com live scrape.
 * Source: data/live-scrape/full.json. do not hand-edit inventory blindly;
 * re-run scripts/generate-content-from-scrape.mjs after a fresh crawl.
 */

export type HomeStatus = "for-sale" | "under-contract" | "sold";

export type Home = {
  slug: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip?: string;
  status: HomeStatus;
  beds?: number;
  baths?: number;
  sqft?: number;
  lotSqft?: number;
  garage?: string;
  community?: string;
  summary: string;
  description: string;
  features: string[];
  images: string[];
  liveUrl: string;
  tone: "navy" | "sand" | "ocean" | "driftwood";
  featured?: boolean;
};

export const homes: Home[] = ${JSON.stringify(homes, null, 2)};

export function getHome(slug: string): Home | undefined {
  return homes.find((h) => h.slug === slug);
}

export function getHomesByStatus(status: HomeStatus | HomeStatus[]): Home[] {
  const set = new Set(Array.isArray(status) ? status : [status]);
  return homes.filter((h) => set.has(h.status));
}

export function getFeaturedHomes(limit = 4): Home[] {
  const featured = homes.filter((h) => h.featured && h.status === "for-sale");
  if (featured.length >= limit) return featured.slice(0, limit);
  return getHomesByStatus("for-sale").slice(0, limit);
}

export function getRelatedHomes(slug: string, limit = 3): Home[] {
  const current = getHome(slug);
  if (!current) return homes.slice(0, limit);
  return homes
    .filter((h) => h.slug !== slug && h.status === current.status)
    .slice(0, limit);
}

export const statusLabel: Record<HomeStatus, string> = {
  "for-sale": "For Sale",
  "under-contract": "Under Contract",
  sold: "Sold",
};
`;

fs.writeFileSync(path.join(root, "lib/content/homes.ts"), homesTs);

// Reviews
const reviewsTs = `/**
 * AUTO-GENERATED homeowner reviews from oceangloryhomes.com/reviews/
 */

export type Review = {
  id: string;
  name: string;
  title?: string;
  quote: string;
  date?: string;
  featured?: boolean;
};

export const reviews: Review[] = ${JSON.stringify(reviews, null, 2)};

export function getFeaturedReviews(limit = 4): Review[] {
  const featured = reviews.filter((r) => r.featured);
  return (featured.length ? featured : reviews).slice(0, limit);
}

export const reviewsPageCopy = {
  title: "Here's what homeowners are saying",
  intro:
    "Don't take our word for it. Ocean Glory Homes has built lasting relationships. and lasting homes. across the Texas Coastal Bend.",
} as const;
`;
fs.writeFileSync(path.join(root, "lib/content/reviews.ts"), reviewsTs);

// Privacy + news
const extrasTs = `/**
 * AUTO-GENERATED pages from oceangloryhomes.com (privacy + news).
 */

export const privacyPage = {
  title: "Privacy Policy",
  liveUrl: "https://oceangloryhomes.com/privacy-policy/",
  // Live privacy URL currently returns a 404 / "Nothing Found" page.
  // We ship a complete policy grounded in OGH business facts until they restore theirs.
  body: ${JSON.stringify(
    /Nothing Found/i.test(privacyText)
      ? [
          "Ocean Glory Homes (“we,” “us,” or “our”) respects your privacy. This policy describes how we collect, use, and protect information when you visit oceangloryhomes.com or contact us.",
          "Information we collect. When you use our contact forms or call us, you may provide your name, email address, phone number, and message details. Our website may also collect standard technical data such as browser type, device, and pages visited via server logs or analytics tools if enabled.",
          "How we use information. We use contact details to respond to inquiries about homes, lots, and custom builds; to schedule consultations; and to improve our website and services. We do not sell your personal information.",
          "Sharing. We may share information with service providers who help us operate our website or form delivery (for example, webhook or email processors), solely to fulfill your request. We may also disclose information if required by law.",
          "Retention. We keep inquiry records only as long as needed to respond to you and maintain normal business records.",
          "Your choices. You may request access, correction, or deletion of personal information you have provided by contacting us at (361) 765-8888.",
          "Children. Our site is not directed to children under 13, and we do not knowingly collect information from them.",
          "Updates. We may update this policy from time to time. The current version will be posted on this page.",
          "Contact. Ocean Glory Homes. Corpus Christi, Rockport, and Portland, Texas. (361) 765-8888.",
        ].join("\n\n")
      : privacyText
  )},
} as const;

export type NewsItem = {
  id: string;
  title: string;
  excerpt: string;
  date?: string;
  image?: string;
};

export const newsPage = {
  title: "Corpus Christi Home Builder News",
  liveUrl: "https://oceangloryhomes.com/news/",
  intro: ${JSON.stringify(
    newsText.split("\n").slice(0, 3).join(" ").slice(0, 400) ||
      "News and updates from Ocean Glory Homes."
  )},
  body: ${JSON.stringify(newsText)},
  items: ${JSON.stringify(newsItems)} as NewsItem[],
} as const;

export const portfolioPage = {
  title: "Customized quality and creativity",
  subtitle: "A part of every home we build",
  liveUrl: "https://oceangloryhomes.com/portfolio-of-homes/",
  categories: [
    "Exteriors",
    "Kitchens",
    "Bathrooms",
    "Living Spaces",
    "Features",
    "Foyers",
    "Dining Spaces",
  ] as const,
  images: ${JSON.stringify(portfolioImgs)} as string[],
} as const;

export const liveHomeCopy = {
  heroTitle: "Homes worthy of your dreams",
  heroBody: ${JSON.stringify(extractHomeParagraph(homeText, 0))},
  heroService: ${JSON.stringify(extractHomeParagraph(homeText, 1))},
  integrityTitle: "Building with integrity",
  integrityBody: ${JSON.stringify(extractSection(homeText, "BUILDING WITH INTEGRITY", "CUSTOM HOMES"))},
  integrityCreds: ${JSON.stringify(
    "We're proud members of the Texas Association of Builders, NAHB, the Coastal Bend Builders Association, and carry an A+ BBB rating."
  )},
  customTitle: "Custom homes | We can build on your lot",
  customBody: ${JSON.stringify(extractSection(homeText, "CUSTOM HOMES", "HOMEOWNER REVIEWS"))},
  customNote:
    "Our unsurpassed attention to detail and quality ensures homeowner satisfaction for years to come.",
} as const;
`;
fs.writeFileSync(path.join(root, "lib/content/live-pages.ts"), extrasTs);

// Stats
const stats = {
  homes: homes.length,
  forSale: homes.filter((h) => h.status === "for-sale").length,
  underContract: homes.filter((h) => h.status === "under-contract").length,
  sold: homes.filter((h) => h.status === "sold").length,
  reviews: reviews.length,
  privacyChars: privacyText.length,
  newsChars: newsText.length,
  portfolioImages: portfolioImgs.length,
  withFullDescription: homes.filter((h) => h.description.length > 200).length,
};
fs.writeFileSync(
  path.join(root, "data/live-scrape/generate-stats.json"),
  JSON.stringify(stats, null, 2)
);
console.log(JSON.stringify(stats, null, 2));

function extractHomeParagraph(text, index) {
  const paras = text
    .split(/\n\n+/)
    .map((p) => p.replace(/\n/g, " ").trim())
    .filter((p) => p.length > 80 && !/HOMES WORTHY|SEE AVAILABLE|Call us/i.test(p));
  return paras[index] || paras[0] || "";
}

function extractSection(text, startLabel, endLabel) {
  const u = text.toUpperCase();
  const s = u.indexOf(startLabel.toUpperCase());
  if (s < 0) return "";
  const from = text.slice(s + startLabel.length);
  const e = from.toUpperCase().indexOf(endLabel.toUpperCase());
  const chunk = (e >= 0 ? from.slice(0, e) : from).trim();
  return chunk
    .split(/\n\n+/)
    .map((p) => p.replace(/\n/g, " ").trim())
    .filter((p) => p.length > 40)[0] || chunk.slice(0, 600);
}

function parseReviews(text) {
  const reviews = [];
  // Trustindex blocks: Name\nMonth D, YYYY\nbody...\nRead more
  const re =
    /(?:^|\n)([A-Za-z][A-Za-z0-9. '\-]{1,50})\n((?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},\s+\d{4})\n([\s\S]*?)(?=\nRead more|\n[A-Za-z][A-Za-z0-9. '\-]{1,50}\n(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},\s+\d{4}|$)/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    const name = m[1].trim();
    const date = m[2].trim();
    let quote = m[3]
      .replace(/\nRead more/gi, "")
      .replace(/\s+/g, " ")
      .trim();
    if (/HERE|Don.?t take|Verified|Contact|Ocean Glory Homes has built lasting/i.test(name))
      continue;
    if (quote.length < 40) continue;
    if (reviews.some((r) => r.name.toLowerCase() === name.toLowerCase())) continue;
    reviews.push({
      id: slugify(name) + "-" + reviews.length,
      name,
      date,
      quote: quote.slice(0, 1500),
      featured: reviews.length < 6,
    });
  }

  // Classic titled testimonials with curly/straight quotes + name after
  const quoteRe =
    /(?:^|\n)([A-Z][^\n]{3,70})\n+["“]([\s\S]{40,1200}?)["”]\n+([A-Z][a-zA-Z.\-'\s]{2,40})(?:\n|$)/g;
  while ((m = quoteRe.exec(text)) !== null) {
    const title = m[1].trim();
    const quote = m[2].replace(/\s+/g, " ").trim();
    const name = m[3].trim();
    if (/HERE|Don.?t take|Verified|Read more|Call Us|NEWS/i.test(title)) continue;
    if (/HERE|Don.?t take|Verified|Read more|Call Us/i.test(name)) continue;
    if (reviews.some((r) => r.name.toLowerCase() === name.toLowerCase())) continue;
    reviews.push({
      id: slugify(name) + "-" + reviews.length,
      name,
      title,
      quote,
      featured: reviews.length < 6,
    });
  }

  return reviews.length
    ? reviews
    : [
        {
          id: "placeholder",
          name: "Ocean Glory Homeowner",
          quote:
            "Ocean Glory Homes has built lasting relationships. and lasting homes. across the Texas Coastal Bend.",
          featured: true,
        },
      ];
}

function parseNews(text, imgs) {
  const items = [];
  // Pattern: NEWS\nTITLE\nbody\nMonth D, YYYY
  const re =
    /NEWS\n([^\n]{8,120})\n([\s\S]*?)\n((?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},\s+\d{4})/gi;
  let m;
  while ((m = re.exec(text)) !== null) {
    items.push({
      id: slugify(m[1]).slice(0, 48) + "-" + items.length,
      title: m[1].trim(),
      excerpt: m[2].replace(/\s+/g, " ").trim().slice(0, 400),
      date: m[3].trim(),
      image: imgs[items.length + 1]?.src,
    });
  }
  return items;
}

function slugify(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
