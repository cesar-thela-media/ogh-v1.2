/**
 * Property inventory derived from oceangloryhomes.com listings.
 * Status taxonomy cleaned up from the live site's mixed labels.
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
  /** Visual tone for card placeholders until media is wired */
  tone: "navy" | "sand" | "ocean" | "driftwood";
  featured?: boolean;
};

export const homes: Home[] = [
  {
    slug: "116-forest-hills",
    name: "116 Forest Hills",
    address: "116 Forest Hills",
    city: "Rockport",
    state: "TX",
    status: "for-sale",
    beds: 4,
    baths: 3,
    sqft: 2630,
    garage: "3-car",
    community: "Rockport Country Club · Daniel's Forest",
    summary:
      "Under construction | For sale. Spacious open floor plan in a newly developed Rockport Country Club subdivision.",
    description:
      "This breathtaking residence is nestled within a newly developed subdivision within the Rockport Country Club, showcasing a spacious open floor plan ideal for both entertaining guests and enjoying daily life. The location provides exclusive access to top-tier golf facilities, making it a haven for golf enthusiasts. Situated amid natural beauty, the subdivision presents a serene atmosphere filled with deer and historic oak trees. This home is ideal for those seeking a harmonious blend of elegance and functionality in a prestigious country club setting.",
    features: [
      "4 bedrooms, 3 bathrooms, 2,630 sqft",
      "Upgraded appliances",
      "Custom cabinetry",
      "Large 3-car garage",
      "Freestanding tub in master bathroom",
      "Prime location in Rockport Country Club",
      "Prewired for security system",
      "Back covered patio",
      "Quartz countertops",
      "Entertainment center",
    ],
    tone: "navy",
    featured: true,
  },
  {
    slug: "117-forest-hills",
    name: "117 Forest Hills",
    address: "117 Forest Hills",
    city: "Rockport",
    state: "TX",
    status: "for-sale",
    beds: 4,
    baths: 3,
    community: "Rockport Country Club · Daniel's Forest",
    summary:
      "Under construction | For sale. New residence in Rockport Country Club's Daniel's Forest subdivision.",
    description:
      "This breathtaking residence is nestled within a newly developed subdivision within the Rockport Country Club, showcasing a spacious open floor plan ideal for both entertaining guests and enjoying daily life. Exclusive golf access, oak-lined streets, and a serene Coastal Bend setting.",
    features: [
      "4 bedrooms, 3 bathrooms",
      "Open floor plan",
      "Rockport Country Club location",
      "New construction",
    ],
    tone: "sand",
    featured: true,
  },
  {
    slug: "118-forest-hills",
    name: "118 Forest Hills",
    address: "118 Forest Hills",
    city: "Rockport",
    state: "TX",
    status: "for-sale",
    beds: 4,
    baths: 3,
    community: "Rockport Country Club · Daniel's Forest",
    summary:
      "Under construction | For sale. Custom new construction in Rockport Country Club.",
    description:
      "This breathtaking residence is nestled within a newly developed subdivision within the Rockport Country Club, showcasing a spacious open floor plan ideal for both entertaining guests and enjoying daily life.",
    features: [
      "4 bedrooms, 3 bathrooms",
      "Open floor plan",
      "Rockport Country Club location",
      "New construction",
    ],
    tone: "ocean",
    featured: true,
  },
  {
    slug: "10-westpointe",
    name: "10 Westpointe",
    address: "10 Westpointe",
    city: "Rockport",
    state: "TX",
    zip: "78382",
    status: "for-sale",
    beds: 4,
    baths: 3.5,
    sqft: 2280,
    lotSqft: 21780,
    garage: "2-car (tall doors)",
    community: "Westpointe · Waterfront",
    summary:
      "Under construction | For sale. Exquisite stilt home in an exclusive waterfront community.",
    description:
      "Experience this unique lifestyle with this exquisite stilt home now available for purchase. Residing in this exclusive waterfront community in Rockport will provide you with unmatched opportunities for various water activities, whether it be fishing, kayaking, or simply relaxing on the porch while admiring the breathtaking views. This residence boasts first-class amenities, including a private community boat ramp, ensuring a life of luxury and convenience. Acquiring waterfront real estate in the growing city of Rockport is more than just buying a house; it's an investment in a stunning and fulfilling way of life.",
    features: [
      "4 bedrooms, 3.5 bathrooms, 2-car garage, 2,280 sqft",
      "Prewired and ready for an exterior elevator lift",
      "Engineered windstorm-certified construction",
      "Private community boat ramp",
      "Whole-house generator already installed",
      "Tankless gas water heater, gas range, vent hood, dishwasher, microwave",
      "Quartz countertops throughout",
      "Waterproof vinyl flooring throughout",
      "Downstairs tiled half bath in garage",
      "Foam insulation and 30-year shingles",
      "Hurricane impact windows and doors",
      "Huge walk-in master closet with island",
      "AC with additional dehumidifier",
      "Extra-tall garage doors for boat and RV storage",
      "Freestanding tub in master plus walk-in shower",
      "Gas stub-out on back patio for a grill",
    ],
    tone: "ocean",
    featured: true,
  },
  {
    slug: "15-tradewinds",
    name: "15 Tradewinds",
    address: "15 Tradewinds",
    city: "Rockport",
    state: "TX",
    zip: "78382",
    status: "for-sale",
    beds: 4,
    baths: 3.5,
    garage: "3-car",
    community: "Southwind Harbor",
    summary:
      "Under construction | For sale. New construction in desirable Southwind Harbor.",
    description:
      "New construction located in the desirable Southwind Harbor Subdivision in Rockport. Canal-community living with custom finishes and the quality Ocean Glory Homes is known for across the Coastal Bend.",
    features: [
      "4 bedrooms, 3.5 bathrooms, 3-car garage",
      "Southwind Harbor location",
      "New construction",
      "Custom finishes",
    ],
    tone: "driftwood",
    featured: true,
  },
  {
    slug: "427-augusta",
    name: "427 Augusta",
    address: "427 Augusta",
    city: "Rockport",
    state: "TX",
    status: "under-contract",
    beds: 5,
    baths: 3.5,
    garage: "3-car",
    community: "Rockport Country Club",
    summary:
      "Under construction | Under contract. New construction in Rockport Country Club.",
    description:
      "New construction located in the desired Rockport Country Club. Take a stroll through this custom home featuring open living and golf-community amenities.",
    features: [
      "5 bedrooms, 3.5 bathrooms, 3-car garage",
      "Rockport Country Club",
      "New construction",
    ],
    tone: "navy",
  },
  {
    slug: "1511-cape-velero",
    name: "1511 Cape Velero",
    address: "1511 Cape Velero",
    city: "Rockport",
    state: "TX",
    zip: "78382",
    status: "under-contract",
    beds: 4,
    baths: 3.5,
    community: "Southwind Harbor · Cape Velero",
    summary:
      "Under construction | Under contract. Exquisite stilt home with waterfront lifestyle.",
    description:
      "Experience this unique lifestyle with this exquisite stilt home. Waterfront living along Cape Velero in Southwind Harbor with Ocean Glory craftsmanship throughout.",
    features: [
      "4 bedrooms, 3.5 bathrooms",
      "Stilt / elevated construction",
      "Cape Velero · Southwind Harbor",
    ],
    tone: "ocean",
  },
  {
    slug: "114-forest-hills",
    name: "114 Forest Hills",
    address: "114 Forest Hills",
    city: "Rockport",
    state: "TX",
    status: "under-contract",
    beds: 5,
    baths: 3,
    community: "Rockport Country Club · Daniel's Forest",
    summary:
      "Under construction | Under contract. New construction in Rockport Country Club.",
    description:
      "New construction located in the desired Rockport Country Club. Spacious layout in the Forest Hills / Daniel's Forest area.",
    features: ["5 bedrooms, 3 bathrooms", "Rockport Country Club"],
    tone: "sand",
  },
  {
    slug: "24-tradewinds",
    name: "24 Tradewinds",
    address: "24 Tradewinds",
    city: "Rockport",
    state: "TX",
    status: "under-contract",
    beds: 6,
    baths: 3.5,
    community: "Southwind Harbor",
    summary:
      "Under construction | Under contract. Custom home under construction for our clients.",
    description:
      "This under-construction house is a custom home we are building in Southwind Harbor on Tradewinds.",
    features: ["6 bedrooms, 3.5 bathrooms", "Southwind Harbor", "Custom build"],
    tone: "driftwood",
  },
  {
    slug: "2221-n-fulton-beach",
    name: "2221 N Fulton Beach",
    address: "2221 N Fulton Beach",
    city: "Rockport",
    state: "TX",
    status: "under-contract",
    beds: 3,
    baths: 2,
    summary:
      "Under construction | Under contract. Custom coastal home under construction.",
    description:
      "This under-construction house is a custom home we are building near Fulton Beach Road.",
    features: ["3 bedrooms, 2 bathrooms", "Custom build"],
    tone: "ocean",
  },
  {
    slug: "210-royal-oaks",
    name: "210 Royal Oaks",
    address: "210 Royal Oaks",
    city: "Rockport",
    state: "TX",
    status: "under-contract",
    summary:
      "Under construction | Under contract. Custom home under construction.",
    description:
      "This under-construction house is a custom home we are building at 210 Royal Oaks.",
    features: ["Custom build", "New construction"],
    tone: "sand",
  },
  {
    slug: "8-westpointe",
    name: "8 Westpointe",
    address: "8 Westpointe",
    city: "Rockport",
    state: "TX",
    status: "under-contract",
    community: "Westpointe · Waterfront",
    summary:
      "Under construction | Under contract. Custom home under construction in Westpointe.",
    description:
      "This under-construction house is a custom home we are building at 8 Westpointe in Rockport's waterfront community.",
    features: ["Westpointe community", "Custom build"],
    tone: "navy",
  },
  {
    slug: "103-st-andrews",
    name: "103 St Andrews",
    address: "103 Saint Andrews",
    city: "Rockport",
    state: "TX",
    zip: "78382",
    status: "under-contract",
    beds: 5,
    baths: 3.5,
    garage: "3-car",
    community: "Rockport Country Club",
    summary:
      "New construction in Rockport Country Club — currently under contract.",
    description:
      "New construction located in the desired Rockport Country Club. Take a stroll through this thoughtfully designed custom home.",
    features: [
      "5 bedrooms, 3.5 bathrooms, 3-car garage",
      "Rockport Country Club",
    ],
    tone: "sand",
  },
  {
    slug: "101-cypress-point",
    name: "101 Cypress Point",
    address: "101 Cypress Point",
    city: "Rockport",
    state: "TX",
    zip: "78382",
    status: "under-contract",
    beds: 5,
    baths: 3.5,
    garage: "3-car",
    community: "Rockport Country Club",
    summary: "New construction in Rockport Country Club — under contract.",
    description:
      "New construction located in the desired Rockport Country Club. Custom Ocean Glory finishes throughout.",
    features: [
      "5 bedrooms, 3.5 bathrooms, 3-car garage",
      "Rockport Country Club",
    ],
    tone: "driftwood",
  },
  {
    slug: "14-tradewinds",
    name: "14 Tradewinds",
    address: "14 Tradewinds",
    city: "Rockport",
    state: "TX",
    status: "under-contract",
    community: "Southwind Harbor",
    summary:
      "Under contract. Custom home under construction in Southwind Harbor.",
    description:
      "This under-construction house is a custom home we are building for our clients on Tradewinds in Southwind Harbor.",
    features: ["Southwind Harbor", "Custom build"],
    tone: "ocean",
  },
  // Recently sold
  {
    slug: "125-sunrise",
    name: "125 Sunrise",
    address: "125 Sunrise",
    city: "Rockport",
    state: "TX",
    zip: "78382",
    status: "sold",
    beds: 4,
    baths: 3.5,
    summary: "Sold. Stilt home lifestyle on Sunrise.",
    description:
      "Experience this unique lifestyle with this exquisite stilt home. Sold — now part of our recently completed Coastal Bend portfolio.",
    features: ["4 bedrooms, 3.5 bathrooms", "Stilt construction"],
    tone: "navy",
  },
  {
    slug: "102-cedar-ridge",
    name: "102 Cedar Ridge",
    address: "102 Cedar Ridge",
    city: "Rockport",
    state: "TX",
    zip: "78382",
    status: "sold",
    beds: 4,
    baths: 3.5,
    garage: "3-car",
    summary: "Sold. New home built by Ocean Glory Homes.",
    description:
      "New home built by Ocean Glory Homes. Sold — showcasing the design and amenities families choose on the Coastal Bend.",
    features: ["4 bedrooms, 3.5 bathrooms, 3-car garage"],
    tone: "sand",
  },
  {
    slug: "905-dunes",
    name: "905 Dunes",
    address: "906 Dunes",
    city: "Rockport",
    state: "TX",
    zip: "78382",
    status: "sold",
    beds: 5,
    baths: 3.5,
    garage: "2-car",
    summary: "Sold. New home by Ocean Glory Homes.",
    description:
      "Sold. New home built by Ocean Glory Homes in the Dunes area of Rockport.",
    features: ["5 bedrooms, 3.5 bathrooms, 2-car garage"],
    tone: "ocean",
  },
  {
    slug: "92-st-andrews",
    name: "92 St Andrews",
    address: "92 St Andrews",
    city: "Rockport",
    state: "TX",
    zip: "78382",
    status: "sold",
    beds: 5,
    baths: 3,
    garage: "3-car",
    community: "Rockport Country Club",
    summary: "Sold. Rockport Country Club new construction.",
    description:
      "Sold. New home built by Ocean Glory Homes in Rockport Country Club.",
    features: ["5 bedrooms, 3 bathrooms, 3-car garage", "Rockport Country Club"],
    tone: "driftwood",
  },
  {
    slug: "205-doral",
    name: "205 Doral",
    address: "205 Doral",
    city: "Rockport",
    state: "TX",
    zip: "78382",
    status: "sold",
    beds: 4,
    baths: 3.5,
    garage: "2-car",
    summary: "Sold. New construction by Ocean Glory Homes.",
    description: "Sold. New home built by Ocean Glory Homes on Doral.",
    features: ["4 bedrooms, 3.5 bathrooms, 2-car garage"],
    tone: "sand",
  },
  {
    slug: "1117-n-magnolia",
    name: "1117 N Magnolia",
    address: "1117 N Magnolia",
    city: "Rockport",
    state: "TX",
    status: "sold",
    beds: 4,
    baths: 2.5,
    garage: "3-car",
    summary: "Sold. Custom home built for our clients.",
    description:
      "Sold. Custom home built by Ocean Glory Homes on N Magnolia.",
    features: ["4 bedrooms, 2.5 bathrooms, 3-car garage"],
    tone: "navy",
  },
  {
    slug: "720-waterwood",
    name: "720 Waterwood",
    address: "720 Waterwood",
    city: "Rockport",
    state: "TX",
    status: "sold",
    beds: 4,
    baths: 3.5,
    garage: "3-car",
    summary: "Sold. Custom Ocean Glory home.",
    description: "Sold. Custom home built by Ocean Glory Homes on Waterwood.",
    features: ["4 bedrooms, 3.5 bathrooms, 3-car garage"],
    tone: "ocean",
  },
  {
    slug: "705-waterwood",
    name: "705 Waterwood",
    address: "705 Waterwood",
    city: "Rockport",
    state: "TX",
    status: "sold",
    beds: 4,
    baths: 3,
    garage: "3-car",
    summary: "Sold. Custom Ocean Glory home.",
    description: "Sold. Custom home built by Ocean Glory Homes on Waterwood.",
    features: ["4 bedrooms, 3 bathrooms, 3-car garage"],
    tone: "driftwood",
  },
  {
    slug: "406-copano-ridge",
    name: "406 Copano Ridge",
    address: "406 Copano Ridge",
    city: "Rockport",
    state: "TX",
    status: "sold",
    beds: 3,
    baths: 4,
    garage: "2-car",
    summary: "Sold. Custom home on Copano Ridge.",
    description:
      "Sold. Custom home built by Ocean Glory Homes on Copano Ridge.",
    features: ["3 bedrooms, 4 bathrooms, 2-car garage"],
    tone: "sand",
  },
  {
    slug: "208-champions",
    name: "208 Champions",
    address: "208 Champions",
    city: "Rockport",
    state: "TX",
    status: "sold",
    beds: 5,
    baths: 3,
    garage: "3-car",
    summary: "Sold. Custom home under construction completed for clients.",
    description: "Sold. Custom home built by Ocean Glory Homes on Champions.",
    features: ["5 bedrooms, 3 bathrooms, 3-car garage"],
    tone: "navy",
  },
  {
    slug: "102-el-cid",
    name: "102 El Cid",
    address: "102 El Cid",
    city: "Rockport",
    state: "TX",
    status: "sold",
    beds: 5,
    baths: 4,
    garage: "3-car",
    summary: "Sold. New home by Ocean Glory Homes.",
    description: "Sold. New home built by Ocean Glory Homes on El Cid.",
    features: ["5 bedrooms, 4 bathrooms, 3-car garage"],
    tone: "ocean",
  },
  {
    slug: "207-doral",
    name: "207 Doral",
    address: "207 Doral",
    city: "Rockport",
    state: "TX",
    status: "sold",
    beds: 4,
    baths: 3.5,
    garage: "3-car",
    summary: "Sold. New home by Ocean Glory Homes.",
    description: "Sold. New home built by Ocean Glory Homes on Doral.",
    features: ["4 bedrooms, 3.5 bathrooms, 3-car garage"],
    tone: "driftwood",
  },
  {
    slug: "206-forest-hills",
    name: "206 Forest Hills",
    address: "206 Forest Hills",
    city: "Rockport",
    state: "TX",
    status: "sold",
    beds: 5,
    baths: 4,
    garage: "3-car",
    community: "Rockport Country Club",
    summary: "Sold. New home in Forest Hills.",
    description:
      "Sold. New home built by Ocean Glory Homes in the Forest Hills area of Rockport Country Club.",
    features: ["5 bedrooms, 4 bathrooms, 3-car garage"],
    tone: "sand",
  },
  {
    slug: "1509-cape-velero",
    name: "1509 Cape Velero",
    address: "1509 Cape Velero",
    city: "Rockport",
    state: "TX",
    status: "sold",
    beds: 3,
    baths: 2.5,
    garage: "2-car",
    community: "Southwind Harbor · Cape Velero",
    summary: "Sold. Waterfront property on Cape Velero.",
    description:
      "Sold. Waterfront property — new home built by Ocean Glory Homes on Cape Velero.",
    features: ["3 bedrooms, 2.5 bathrooms, 2-car garage", "Waterfront"],
    tone: "ocean",
  },
  {
    slug: "615-n-fulton-beach",
    name: "615 N Fulton Beach",
    address: "615 N Fulton Beach",
    city: "Rockport",
    state: "TX",
    status: "sold",
    beds: 3,
    baths: 3,
    garage: "1-car",
    summary: "Sold. Custom home near Fulton Beach.",
    description:
      "Sold. Custom home built by Ocean Glory Homes on N Fulton Beach.",
    features: ["3 bedrooms, 3 bathrooms"],
    tone: "navy",
  },
  {
    slug: "135-sunrise",
    name: "135 Sunrise",
    address: "135 Sunrise",
    city: "Rockport",
    state: "TX",
    status: "sold",
    summary: "Sold. Custom home on Sunrise.",
    description: "Sold. Custom home built by Ocean Glory Homes on Sunrise.",
    features: ["Custom build"],
    tone: "sand",
  },
  {
    slug: "19-tradewinds",
    name: "19 Tradewinds",
    address: "19 Tradewinds",
    city: "Rockport",
    state: "TX",
    status: "sold",
    beds: 3,
    baths: 5,
    garage: "2-car",
    community: "Southwind Harbor",
    summary: "Sold. Custom home on Tradewinds.",
    description:
      "Sold. Custom home built by Ocean Glory Homes on Tradewinds in Southwind Harbor.",
    features: ["3 bedrooms, 5 bathrooms, 2-car garage"],
    tone: "driftwood",
  },
  {
    slug: "9-northpointe",
    name: "9 Northpointe",
    address: "9 Northpointe",
    city: "Rockport",
    state: "TX",
    status: "sold",
    beds: 4,
    baths: 4,
    garage: "3-car",
    summary: "Sold. Custom home on Northpointe.",
    description: "Sold. Custom home built by Ocean Glory Homes on Northpointe.",
    features: ["4 bedrooms, 4 bathrooms, 3-car garage"],
    tone: "ocean",
  },
  {
    slug: "417-augusta",
    name: "417 Augusta",
    address: "417 Augusta",
    city: "Rockport",
    state: "TX",
    status: "sold",
    beds: 4,
    baths: 2.5,
    garage: "3-car",
    community: "Rockport Country Club",
    summary: "Sold. Custom home on Augusta.",
    description:
      "Sold. Custom home built by Ocean Glory Homes on Augusta in Rockport Country Club.",
    features: ["4 bedrooms, 2.5 bathrooms, 3-car garage"],
    tone: "sand",
  },
  {
    slug: "30-osprey",
    name: "30 Osprey",
    address: "30 Osprey",
    city: "Rockport",
    state: "TX",
    status: "sold",
    beds: 4,
    baths: 2.5,
    garage: "2-car",
    summary: "Sold. Custom home on Osprey.",
    description: "Sold. Custom home built by Ocean Glory Homes on Osprey.",
    features: ["4 bedrooms, 2.5 bathrooms, 2-car garage"],
    tone: "navy",
  },
  {
    slug: "144-sunrise",
    name: "144 Sunrise",
    address: "144 Sunrise",
    city: "Rockport",
    state: "TX",
    status: "sold",
    beds: 3,
    baths: 2,
    garage: "2-car",
    summary: "Sold. Custom home on Sunrise.",
    description: "Sold. Custom home built by Ocean Glory Homes on Sunrise.",
    features: ["3 bedrooms, 2 bathrooms, 2-car garage"],
    tone: "driftwood",
  },
];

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
