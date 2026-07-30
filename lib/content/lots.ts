/**
 * Lot / community pages. Facts from oceangloryhomes.com, copy compressed.
 */

export type LotCommunity = {
  slug: string;
  name: string;
  shortName: string;
  location: string;
  tagline: string;
  description: string;
  extended?: string;
  highlights: string[];
  notes?: string[];
  livePath: string;
  tone: "navy" | "sand" | "ocean" | "driftwood";
  featured?: boolean;
};

export const lots: LotCommunity[] = [
  {
    slug: "rockport-country-club",
    name: "Rockport Country Club",
    shortName: "Rockport CC",
    location: "Rockport, TX",
    tagline: "Residential lots available",
    description:
      "Large lots at Rockport Country Club for a custom floor plan in a beachside community.",
    extended:
      "Rockport ranks among the nation’s top coastal towns. Club amenities include golf, tennis, fitness, pool, and dining. Red lots: sold. Blue: under construction / for sale. Green: open for custom plans.",
    highlights: [
      "Large residential lots",
      "Design a custom floor plan",
      "Golf, tennis, fitness, pool",
      "Beachside Rockport lifestyle",
    ],
    notes: ["Example: 218 Marion, 14,666 sqft"],
    livePath: "/rockport-country-club/",
    tone: "navy",
    featured: true,
  },
  {
    slug: "daniels-forest",
    name: "Rockport Country Club: Daniel's Forest",
    shortName: "Daniel's Forest",
    location: "Rockport, TX",
    tagline: "Residential lots · Inside Rockport Country Club",
    description:
      "20 homesites on a quiet cul-de-sac with golf course views inside Rockport Country Club.",
    extended:
      "Limited specs available. Blue lots are under construction and for sale.",
    highlights: [
      "20 homesites",
      "Quiet cul-de-sac",
      "Golf course views",
      "Diverse styles",
    ],
    notes: [
      "Lot sizes ~8,000-9,000+ sqft (Forest Hills)",
      "Includes 116-134 Forest Hills corridor",
    ],
    livePath: "/daniels-forest/",
    tone: "sand",
    featured: true,
  },
  {
    slug: "southwind-harbor",
    name: "Southwind Harbor",
    shortName: "Southwind Harbor",
    location: "Rockport, TX",
    tagline: "Residential lots · Canal living",
    description:
      "Canal lots on Cape Velero. Design a custom plan or buy a spec under construction with strong sunset and water views.",
    extended:
      "Fishing, kayaking, birding, and a community boat ramp. Specs with large garages for boat or RV. Red = sold; blue = for sale / under construction; green = custom.",
    highlights: [
      "Canal lots",
      "Custom or spec options",
      "Community boat ramp",
      "Cape Velero sunsets",
    ],
    notes: ["Sample sites ~21,780 sqft: Tradewinds, Westpointe, Cape Velero"],
    livePath: "/southwind_harbor/",
    tone: "ocean",
    featured: true,
  },
  {
    slug: "daryas-estates",
    name: "Southwind Harbor: Darya's Estate",
    shortName: "Darya's Estate",
    location: "Rockport, TX",
    tagline: "Residential lots · Inside Southwind Harbor",
    description:
      "On Cape Velero inside Southwind Harbor, with pond and water views. Custom plan or a spec already underway.",
    extended:
      "Ideal for fishing and water time. Blue lots for sale / under construction; green lots open for custom plans.",
    highlights: [
      "On Cape Velero Street",
      "Pond and water views",
      "Custom or spec options",
      "Signature Rockport sunsets",
    ],
    notes: ["Sample Cape Velero lots ~22,000-28,000 sqft"],
    livePath: "/daryas-estates/",
    tone: "driftwood",
  },
  {
    slug: "harbor-oaks",
    name: "Harbor Oaks",
    shortName: "Harbor Oaks",
    location: "Rockport, TX",
    tagline: "Residential lots · Heart of Rockport",
    description:
      "Large lots in central Rockport. Custom floor plans near local stores and amenities.",
    extended: "Green lots open for custom floor plans.",
    highlights: [
      "Large lots",
      "Central Rockport",
      "Custom floor plans",
      "Near local stores & amenities",
    ],
    notes: ["1810 Baywood, 32,516 sqft", "1817 Baywood, 24,711 sqft"],
    livePath: "/harbor-oaks/",
    tone: "sand",
  },
];

export function getLot(slug: string): LotCommunity | undefined {
  return lots.find((l) => l.slug === slug);
}

export function getFeaturedLots(limit = 3): LotCommunity[] {
  const featured = lots.filter((l) => l.featured);
  return (featured.length ? featured : lots).slice(0, limit);
}
