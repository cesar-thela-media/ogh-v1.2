/**
 * Pages and home marketing copy derived from oceangloryhomes.com.
 * Marketing lines are compressed for scanability; meaning matches live.
 */

export const privacyPage = {
  title: "Privacy Policy",
  liveUrl: "https://oceangloryhomes.com/privacy-policy/",
  // Live privacy URL currently 404s; this policy covers OGH contact + site use.
  body: "Ocean Glory Homes (“we,” “us,” or “our”) respects your privacy when you visit oceangloryhomes.com or contact us.\n\nWhat we collect. Contact forms and calls may include your name, email, phone, and message. We may also collect basic technical data (browser, device, pages visited) via logs or analytics if enabled.\n\nHow we use it. We use your details to answer questions about homes, lots, and custom builds, schedule visits, and improve our site. We do not sell your personal information.\n\nSharing. We may share data with service providers who run our site or deliver forms (for example email or webhooks), only to fulfill your request, or if required by law.\n\nRetention. We keep inquiry records only as long as needed to respond and for normal business records.\n\nYour choices. Request access, correction, or deletion by calling (361) 765-8888.\n\nChildren. This site is not directed to children under 13.\n\nUpdates. We may update this policy; the current version is posted here.\n\nContact. Ocean Glory Homes, Corpus Christi, Rockport, and Portland, Texas. (361) 765-8888.",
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
  intro:
    "Neighborhoods, local market notes, and tips for building on the Coastal Bend.",
  body: "Coastal Bend living, neighborhoods, and choosing a builder.",
  items: [
    {
      id: "corpus-christi-neighborhoods-0",
      title: "Corpus Christi neighborhoods",
      excerpt:
        "Compare Coastal Bend neighborhoods: housing costs, schools, and livability.",
      date: "July 2, 2021",
      image:
        "https://oceangloryhomes.com/wp-content/uploads/2019/07/corpus-christi-neighborhoods-450x299.jpg",
    },
    {
      id: "quality-home-a-worthy-investment-1",
      title: "Is a quality home a worthy investment?",
      excerpt:
        "A home deserves careful planning. Here’s why quality construction pays off.",
      date: "June 20, 2020",
      image:
        "https://oceangloryhomes.com/wp-content/uploads/2019/06/quality-home-builder-1-450x299.jpg",
    },
    {
      id: "corpus-christi-real-estate-continues-to-shine-2",
      title: "Corpus Christi real estate continues to shine",
      excerpt:
        "Corpus saw strong multi-year appreciation. Local growth keeps demand high.",
      date: "April 22, 2019",
      image:
        "https://oceangloryhomes.com/wp-content/uploads/2019/04/corpus-christi-homes-450x299.jpg",
    },
    {
      id: "choosing-the-right-home-builder-3",
      title: "Choosing the right home builder",
      excerpt:
        "Simple tips to pick a custom builder you can trust on the Coastal Bend.",
      date: "March 13, 2019",
      image:
        "https://oceangloryhomes.com/wp-content/uploads/2019/04/choosing-the-right-homebuilder-450x300.jpg",
    },
    {
      id: "corpus-christi-great-place-to-live-4",
      title: "Corpus Christi: a great place to live",
      excerpt:
        "There’s something for everyone in the Coastal Bend. Here’s why we love it.",
      date: "February 26, 2019",
      image:
        "https://oceangloryhomes.com/wp-content/uploads/2019/02/corpus-christi-lifestyle-450x292.jpg",
    },
  ] as NewsItem[],
} as const;

export const portfolioPage = {
  title: "Customized quality and creativity",
  subtitle: "In every home we build",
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
  images: [
    "https://oceangloryhomes.com/wp-content/uploads/2025/10/103-St-Andrews-Front-Exterior-2-edited.jpg",
    "https://oceangloryhomes.com/wp-content/uploads/2025/06/AFC_14-Tradewinds-21-KITCHEN-710x375.jpg",
    "https://oceangloryhomes.com/wp-content/uploads/2025/07/103-St-Andrews-Master-Bathroom-710x375.jpg",
    "https://oceangloryhomes.com/wp-content/uploads/2025/06/14-Tradewinds-Primary-Living-Area.jpg",
    "https://oceangloryhomes.com/wp-content/uploads/2025/07/103-St-Andrews-Butlers-Pantry.jpg",
    "https://oceangloryhomes.com/wp-content/uploads/2022/11/3-web-or-mls-DSC00099.jpg",
    "https://oceangloryhomes.com/wp-content/uploads/2022/11/5-web-or-mls-DSC00109.jpg",
  ] as string[],
} as const;

/**
 * Homepage marketing - compressed from live oceangloryhomes.com
 * (same claims: custom + for-sale homes, your lot or ours, CC/Rockport/Portland,
 * transparency, TAB/NAHB/CBBA, A+ BBB).
 */
export const liveHomeCopy = {
  heroTitle: "Homes worthy of your dreams",
  heroBody:
    "We serve homebuyers and custom home clients throughout Corpus Christi, Rockport, and Portland, Texas.",
  heroService: "We’d love to build your next chapter.",
  integrityTitle: "Building with integrity",
  integrityBody:
    "Trust is earned, not assumed. We stay transparent on costs, timelines, and construction quality so you always know where your project stands. Frequent communication is how we build.",
  integrityCreds:
    "Proud members of the Texas Association of Builders, NAHB, and the Coastal Bend Builders Association, with an A+ BBB rating.",
  customTitle: "Custom homes | We can build on your lot",
  customBody:
    "Whether you already own a lot or are still looking, Ocean Glory Homes would love to work with you. We’re a locally owned custom home builder based in Corpus Christi and Rockport, TX.",
  customNote:
    "Our attention to detail and quality is meant to support homeowner satisfaction for years to come.",
} as const;
