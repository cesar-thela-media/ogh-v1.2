/**
 * Ideal content architecture for navbar destinations,
 * derived from oceangloryhomes.com sitemap + page content.
 *
 * Use this as the source of truth for what each screen must contain
 * before visual design. Order = recommended section order top to bottom.
 */

export const pageIA = {
  home: {
    live: "https://oceangloryhomes.com/",
    sections: [
      {
        id: "hero",
        title: "Homes worthy of your dreams",
        required: [
          "H1 tagline from live",
          "Primary pitch paragraph (heroBody)",
          "Service-area line (CC · Rockport · Portland)",
          "CTA: See Available Homes → /for-sale",
          "CTA: View Available Lots → /lots",
          "Phone (361) 765-8888",
        ],
      },
      {
        id: "integrity",
        title: "Building with integrity",
        required: [
          "Transparency on costs, timelines, quality",
          "Associations: TAB, NAHB, Coastal Bend, A+ BBB",
          "Link: Learn more → /about",
        ],
      },
      {
        id: "custom-lot",
        title: "Custom homes | We can build on your lot",
        required: [
          "Build on your lot or ours",
          "Locally owned CC / Rockport",
          "Links: For sale · Lots · Recently sold",
          "Attention-to-detail note",
        ],
      },
      {
        id: "featured-homes",
        title: "Available inventory teaser",
        required: ["Live for-sale homes only (data)", "Link to full /for-sale"],
      },
      {
        id: "reviews-teaser",
        title: "Homeowner reviews",
        required: [
          "At least one live review quote + name",
          "Link: More reviews → /reviews",
        ],
      },
      {
        id: "cta-call",
        title: "Call us today",
        required: [
          "Phone CTA",
          "Service-area footer line",
          "Optional /es link",
        ],
      },
    ],
  },

  forSale: {
    live: "https://oceangloryhomes.com/new-homes-corpus-christi/",
    sections: [
      {
        id: "header",
        title: "For Sale",
        required: [
          "Live blurb: custom built homes, new construction",
          "Cross-links: Available lots · Recently sold",
        ],
      },
      {
        id: "available",
        title: "For sale listings",
        required: [
          "Only status=for-sale homes",
          "Card: photo, name, beds/baths, status, link to detail",
        ],
      },
      {
        id: "under-contract",
        title: "Under contract",
        required: ["status=under-contract homes from live for-sale page"],
      },
      { id: "cta", title: "Call CTA", required: ["Phone / contact"] },
    ],
  },

  lots: {
    live: "https://oceangloryhomes.com/lots-for-sale-corpus-christi/",
    sections: [
      {
        id: "header",
        title: "Lots for sale",
        required: [
          "Intro: residential lots, custom floor plan or spec",
          "All 5 communities from live",
        ],
      },
      {
        id: "communities",
        title: "Community cards",
        required: [
          "Rockport Country Club",
          "Daniel's Forest",
          "Southwind Harbor",
          "Darya's Estate",
          "Harbor Oaks",
          "Each: live description + explore → /lots/[slug]",
        ],
      },
      {
        id: "own-lot",
        title: "Build on your lot",
        required: ["Message that we build on client land too", "Contact CTA"],
      },
    ],
  },

  recentlySold: {
    live: "https://oceangloryhomes.com/recently_sold/",
    sections: [
      {
        id: "header",
        title: "Recently sold",
        required: ["Intro: click property for details", "Sold status only"],
      },
      {
        id: "grid",
        title: "Sold homes grid",
        required: [
          "All sold inventory from live",
          "Same card system as for-sale",
        ],
      },
      { id: "cta", title: "Call CTA", required: ["Phone / contact"] },
    ],
  },

  portfolio: {
    live: "https://oceangloryhomes.com/portfolio-of-homes/",
    sections: [
      {
        id: "header",
        title: "Customized quality and creativity",
        required: ["Subtitle: A part of every home we build"],
      },
      {
        id: "categories",
        title: "Gallery categories",
        required: [
          "Exteriors, Kitchens, Bathrooms, Living Spaces, Features, Foyers, Dining Spaces",
        ],
      },
      {
        id: "gallery",
        title: "Images",
        required: ["Live portfolio photography URLs"],
      },
      {
        id: "cta",
        title: "See homes / contact",
        required: ["Link for-sale or contact"],
      },
    ],
  },

  about: {
    live: "https://oceangloryhomes.com/custom-home-builder/",
    sections: [
      {
        id: "header",
        title: "A truly custom home builder",
        required: [
          "Family-owned intro",
          "Partner start-to-keys",
          "Phone + contact",
        ],
      },
      {
        id: "build-on-lot",
        title: "We build on your lot or ours",
        required: ["Land message", "Link available lots"],
      },
      {
        id: "quality",
        title: "Quality and affordability",
        required: ["Craft + affordability copy"],
      },
      {
        id: "satisfaction",
        title: "Committed to your satisfaction",
        required: ["Post-close care", "Link portfolio"],
      },
      {
        id: "faq",
        title: "FAQ",
        required: [
          "Own lot?",
          "Timeline 6 to 12 mo",
          "Service areas",
          "Floor plan/finishes",
          "Insured + associations",
        ],
      },
      {
        id: "ready",
        title: "Ready to build?",
        required: ["No-pressure CTA", "Phone + contact"],
      },
    ],
  },

  reviews: {
    live: "https://oceangloryhomes.com/reviews/",
    sections: [
      {
        id: "header",
        title: "Here's what homeowners are saying",
        required: ["Intro about lasting relationships / Coastal Bend"],
      },
      {
        id: "quotes",
        title: "Review list",
        required: ["Live reviews with name + quote", "Optional date/title"],
      },
      { id: "cta", title: "Call CTA", required: ["Phone / contact"] },
    ],
  },

  contact: {
    live: "https://oceangloryhomes.com/contact/",
    sections: [
      {
        id: "header",
        title: "We'd love to hear from you",
        required: ["Phone (361) 765-8888", "Form invitation"],
      },
      {
        id: "form",
        title: "Contact form",
        required: [
          "Name",
          "Email",
          "Message (How can we help?)",
          "Optional phone",
          "POST /api/submit formType=contact",
        ],
      },
      {
        id: "aside",
        title: "Call block",
        required: ["Phone", "Service area", "Associations"],
      },
    ],
  },

  es: {
    live: "https://oceangloryhomes.com/constructor-de-casas-corpus-christi/",
    sections: [
      {
        id: "header",
        title: "Un verdadero constructor de casa personalizado",
        required: ["Full Spanish intro from live"],
      },
      {
        id: "pillars",
        title: "Flexibilidad · Calidad · Satisfacción",
        required: ["Three live Spanish pillars"],
      },
      {
        id: "form",
        title: "Nosotros Hablamos Español",
        required: ["Spanish form labels", "POST /api/submit source=es"],
      },
    ],
  },

  propertyDetail: {
    live: "https://oceangloryhomes.com/property/{slug}/",
    sections: [
      {
        id: "header",
        title: "Property identity",
        required: [
          "Name/address",
          "Status badge",
          "Summary",
          "Phone + schedule visit",
        ],
      },
      {
        id: "gallery",
        title: "Photos",
        required: ["Live images when available"],
      },
      {
        id: "description",
        title: "Description",
        required: ["Full live description"],
      },
      {
        id: "features",
        title: "Features / specs",
        required: ["Beds, baths, sqft, garage, feature list from live"],
      },
      {
        id: "inquire",
        title: "Inquire",
        required: ["Contact CTA"],
      },
      {
        id: "related",
        title: "Related homes",
        required: ["Same-status inventory cards"],
      },
    ],
  },

  lotDetail: {
    live: "community detail URLs on live site",
    sections: [
      {
        id: "header",
        title: "Community name",
        required: ["Tagline", "Location Rockport TX"],
      },
      {
        id: "body",
        title: "Full community description",
        required: ["Live marketing copy", "Highlights"],
      },
      {
        id: "homes-here",
        title: "Homes in this area",
        required: ["Linked inventory when matches community"],
      },
      {
        id: "cta",
        title: "Ask about lots / call",
        required: ["Contact + phone"],
      },
    ],
  },
} as const;

export type PageIAKey = keyof typeof pageIA;
