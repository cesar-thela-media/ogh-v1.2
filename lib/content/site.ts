/**
 * Site-wide copy and facts derived from oceangloryhomes.com.
 * Marketing copy is compressed; meaning matches live content.
 */

import { liveHomeCopy } from "./live-pages";

export const site = {
  name: "Ocean Glory Homes",
  phone: "(361) 765-8888",
  phoneHref: "tel:+13617658888",
  email: null as string | null,
  tagline: "Homes worthy of your dreams",
  serviceAreas: ["Corpus Christi", "Rockport", "Portland"] as const,
  serviceLine: "Corpus Christi · Rockport · Portland, TX",
  social: {
    facebook: "https://www.facebook.com/oceangloryhomes/",
    instagram: "https://www.instagram.com/oceanglory_homes/",
    tiktok: "https://www.tiktok.com/@oceangloryhomes",
  },
  associations: [
    "Texas Association of Builders",
    "NAHB",
    "Coastal Bend Builders Association",
    "A+ BBB rating",
  ] as const,
  baseUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://oceangloryhomes.vercel.app",
} as const;

export const homeCopy = {
  heroEyebrow: "Corpus Christi · Rockport · Portland",
  heroTitle: liveHomeCopy.heroTitle,
  heroBody: liveHomeCopy.heroBody,
  heroService: liveHomeCopy.heroService,
  integrityTitle: liveHomeCopy.integrityTitle,
  integrityBody: liveHomeCopy.integrityBody,
  integrityCreds: liveHomeCopy.integrityCreds,
  customTitle: liveHomeCopy.customTitle,
  customBody: liveHomeCopy.customBody,
  customNote: liveHomeCopy.customNote,
  coastalTitle: "Coastal Bend living",
  coastalBody:
    "Locally owned custom home builder serving families who buy and build across the Coastal Bend.",
  ctaCall: "Call Us Today",
} as const;

/** About - aligned with live /custom-home-builder/ and home messaging */
export const aboutCopy = {
  title: "A truly custom home builder",
  intro: [
    "Ocean Glory Homes is a locally owned custom home builder based in Corpus Christi and Rockport, Texas. Every home is built around the family who will live there - not a one-size-fits-all plan.",
    "From first conversation through construction and after closing, we focus on quality materials, skilled trades, and clear communication.",
  ],
  qualityLine: "Quality and creativity in every home we build.",
  lotTitle: "We can build on your lot",
  lotBody:
    "Build on property you already own, or choose a lot in communities we know well - including Rockport Country Club, Southwind Harbor, and more. Many options from start to finish.",
  qualityTitle: "Quality and affordability",
  qualityBody:
    "We believe quality craftsmanship and affordability can go together. Working with strong trade partners, we keep projects on scope and on time so your family gets a custom home to enjoy for years.",
  satisfactionTitle: "Committed to your satisfaction",
  satisfactionBody:
    "Many builders to choose from - few care about long-term satisfaction the way we do. Visit our portfolio to see the attention to detail in every Ocean Glory home.",
  readyTitle: "Ready to get started?",
  readyBody:
    "Call (361) 765-8888 or send a message. Whether you have a lot, want a spec under construction, or are just exploring - we’d love to talk.",
} as const;

export const faqs = [
  {
    q: "Do you build custom homes on my existing lot?",
    a: "Yes. Whether you own property already or need a lot, we build custom homes for clients throughout Corpus Christi, Rockport, and Portland. Call (361) 765-8888 about your lot.",
  },
  {
    q: "Do you only build custom homes, or can I buy a home for sale?",
    a: "Both. We offer custom builds on your lot or ours, and we have new homes and specs for sale under construction. Browse For Sale, Available Lots, and Recently Sold.",
  },
  {
    q: "What areas do you build in?",
    a: "We serve homebuyers and custom home clients throughout Corpus Christi, Rockport, and Portland, Texas.",
  },
  {
    q: "Can I choose my own floor plan and finishes?",
    a: "Yes. True custom means your layout and finishes - from overall plan to the details - with our team guiding the process.",
  },
  {
    q: "Why choose Ocean Glory Homes?",
    a: "Transparency on costs, timelines, and quality; membership in TAB, NAHB, and the Coastal Bend Builders Association; and an A+ BBB rating. Local builder, local accountability.",
  },
] as const;

export const contactCopy = {
  title: "We'd love to hear from you",
  body: "Call (361) 765-8888 or use the form. One of our team will get back to you shortly.",
  fields: {
    name: "Your Name",
    email: "Your Email",
    phone: "Phone (optional)",
    message: "How can we help?",
    submit: "Send Message",
  },
} as const;

/** Spanish page - from live /constructor-de-casas-corpus-christi/ */
export const esCopy = {
  title: "Un verdadero constructor de casa personalizado",
  intro:
    "Constructor de casa: la calidad y la creatividad entran en cada hogar personalizado que construimos.",
  flexibilityTitle: "Flexibilidad",
  flexibilityBody:
    "Construya en una propiedad que ya posee o elija un lote de nuestra cartera de vecindarios deseables. Con Ocean Glory Homes tendrá muchas opciones desde el principio hasta el final.",
  qualityTitle: "Calidad y asequibilidad",
  qualityBody:
    "Creemos que la artesanía de calidad y la asequibilidad pueden ir juntas. Trabajando con especialistas en cada oficio, mantenemos los proyectos en alcance y a tiempo - un hogar que su familia disfrutará hoy y por años.",
  satisfactionTitle: "Comprometidos con su satisfacción",
  satisfactionBody:
    "Hay muchos constructores, pero creemos que no encontrará uno que se preocupe por su satisfacción continua tanto como Ocean Glory Homes. Visite nuestra cartera de casas a medida.",
  speakSpanish: "Nosotros Hablamos Español",
  formIntro:
    "Puede llamarnos al (361) 765-8888 o usar el formulario y uno de nuestros representantes se pondrá en contacto con usted en breve.",
  fields: {
    name: "Tu nombre",
    email: "Tu correo electrónico",
    phone: "Teléfono (opcional)",
    message: "¿Cómo podemos ayudar?",
    submit: "Enviar mensaje",
  },
} as const;

/** Community / Awards - from live /community/ */
export const communityCopy = {
  title: "Rooted in the community",
  intro:
    "We don’t just build quality homes - we help strengthen the places our clients call home.",
  body: "Ocean Glory Homes is proud to support charitable organizations making a difference across the Coastal Bend. As a trusted builder serving Rockport and Portland, Texas, we believe craftsmanship and local involvement go hand in hand.",
  awardsTitle: "Awards",
  awardsBody:
    "Recognition for consistent commitment to excellence as a home builder in Rockport and Portland, Texas.",
} as const;

export const portfolioCopy = {
  title: "Customized quality and creativity",
  subtitle: "In every home we build",
  categories: [
    "Exteriors",
    "Kitchens",
    "Bathrooms",
    "Living Spaces",
    "Features",
    "Foyers",
    "Dining Spaces",
  ] as const,
} as const;

export const forSaleCopy = {
  title: "For Sale",
  body: "View homes for sale - new construction and specs from Ocean Glory Homes in Corpus Christi and the Coastal Bend.",
  crossLinks: [
    { href: "/lots", label: "Available lots for sale" },
    { href: "/recently-sold", label: "Recently sold homes" },
  ],
} as const;

export const recentlySoldCopy = {
  title: "Recently Sold",
  body: "See recently sold Ocean Glory homes. Select a home for details.",
} as const;

export const lotsIndexCopy = {
  title: "Available lots for sale",
  body: "Browse available lots for a custom floor plan, or choose a community where we’re building. We also build on land you already own.",
} as const;
