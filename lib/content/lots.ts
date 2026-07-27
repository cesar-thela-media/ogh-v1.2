/**
 * Lot / community pages derived from oceangloryhomes.com
 * /lots-for-sale-corpus-christi/ and community detail URLs.
 */

export type LotCommunity = {
  slug: string;
  name: string;
  shortName: string;
  location: string;
  tagline: string;
  description: string;
  highlights: string[];
  /** Maps from live site paths for reference */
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
      "Large lots are now available at the prestigious Rockport Country Club, offering the chance to design a custom floor plan and create your dream home. Imagine waking up in a home tailored to your taste, nestled in a luxurious beachside community.",
    highlights: [
      "Large residential lots",
      "Design a custom floor plan",
      "Prestigious beachside community",
      "Golf and club amenities nearby",
    ],
    livePath: "/rockport-country-club/",
    tone: "navy",
    featured: true,
  },
  {
    slug: "daniels-forest",
    name: "Rockport Country Club — Daniel's Forest",
    shortName: "Daniel's Forest",
    location: "Rockport, TX",
    tagline: "Residential lots available · Inside Rockport Country Club",
    description:
      "Daniel's Forest is a hidden gem in the heart of Rockport Country Club, offering stunning views of the golf course. This new subdivision features 20 homes on a quiet street ending in a peaceful cul-de-sac, ensuring privacy and a sense of community. Homes will showcase diverse interior and exterior styles.",
    highlights: [
      "20 homesites",
      "Quiet cul-de-sac street",
      "Golf course views",
      "Diverse interior and exterior styles",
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
    tagline: "Residential lots available · Canal living",
    description:
      "Nestled in a desirable subdivision, this area boasts stunning canal lots. You can either design a custom floor plan to create the home you've always envisioned or buy a beautiful spec home that's currently under construction! Experience some of the most breathtaking sunset and waterfront views in Rockport along Cape Velero Street.",
    highlights: [
      "Canal lots",
      "Custom floor plan or spec home",
      "Cape Velero waterfront views",
      "Breathtaking Rockport sunsets",
    ],
    livePath: "/southwind_harbor/",
    tone: "ocean",
    featured: true,
  },
  {
    slug: "daryas-estates",
    name: "Southwind Harbor — Darya's Estate",
    shortName: "Darya's Estate",
    location: "Rockport, TX",
    tagline: "Residential lots available · Inside Southwind Harbor",
    description:
      "Darya's Estates is located inside Southwind Harbor on Cape Velero Street. This community offers enchanting water views overlooking a pond. Imagine designing your perfect home with a custom floor plan or choosing a gorgeous spec home that's already underway. Picture yourself enjoying some of the most beautiful sunsets Rockport has to offer.",
    highlights: [
      "On Cape Velero Street",
      "Pond and water views",
      "Custom or spec options",
      "Signature Rockport sunsets",
    ],
    livePath: "/daryas-estates/",
    tone: "driftwood",
  },
  {
    slug: "harbor-oaks",
    name: "Harbor Oaks",
    shortName: "Harbor Oaks",
    location: "Rockport, TX",
    tagline: "Residential lots available · Heart of Rockport",
    description:
      "Large lots are now available in the Harbor Oaks subdivision, right in the heart of Rockport! Imagine designing a custom floor plan to bring to life the dream home you've always envisioned. Not only will you have the chance to create a home that perfectly suits your needs, but you'll also enjoy the convenience of being centrally located. With easy access to local stores, you can enjoy the charm and amenities that Rockport has to offer.",
    highlights: [
      "Large lots",
      "Central Rockport location",
      "Custom floor plans welcome",
      "Easy access to local stores and amenities",
    ],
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
