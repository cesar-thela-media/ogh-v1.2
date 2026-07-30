/**
 * Homeowner reviews from oceangloryhomes.com/reviews/
 * (Google / TrustIndex + legacy site quotes). Avatars cached from Google profiles.
 */

export type Review = {
  id: string;
  name: string;
  title?: string;
  quote: string;
  date?: string;
  /** Local path under public/ - real Google profile photo when available */
  avatar?: string;
  source?: "google" | "site";
  featured?: boolean;
};

export const reviews: Review[] = [
  {
    id: "thomas-0",
    name: "Thomas",
    date: "April 10, 2026",
    quote:
      "After living in 4 different custom and semi-custom homes, Ocean Glory Homes is by far the best home builder we have ever experienced! The design of our home is modern and elegant giving us a relaxing home environment for our new beach front life. The care and craftmanship of the build is evident in the details of the siding, paint, windows, cabinetry, trim, floors, and doors. If we could, we would give 6 stars to the Ocean Glory team!",
    avatar: "/reviews/avatars/thomas.jpg",
    source: "google",
    featured: true,
  },
  {
    id: "doug-frankum-1",
    name: "Doug Frankum",
    date: "March 12, 2026",
    quote:
      "My wife and I have built five homes over the years, and unfortunately our first four experiences were frustrating and stressful. Working with Ocean Glory Homes was completely different, in the best possible way. From start to finish, the entire process was smooth, professional, and well organized. The builder and his team guided us through every step with clear communication and transparency, which gave us confidence and peace of mind throughout the build. What really stood out was how collaborative the experience felt. Our home was fully custom, and they consistently reached out for our input at every stage. We never felt like just another project. We felt like true partners in the process. The attention to detail, craftsmanship, and commitment to quality exceeded our expectations. After building five homes, we can honestly say this was by far the best experience we've had. We highly recommend Ocean Glory Homes to anyone looking to build a custom home with a team that truly cares about their clients and takes pride in their work.",
    avatar: "/reviews/avatars/doug-frankum.jpg",
    source: "google",
    featured: true,
  },
  {
    id: "jim-hohertz-2",
    name: "Jim Hohertz",
    date: "January 20, 2026",
    quote:
      "Our experience was extremely pleasant during the whole process. Esai, the Superintendent, and his crew did an outstanding job and provided excellent customer service during and after the sale. We love the house design. The custom features and attention to detail were well thought out. Thank you Reza for working with us on our wonderful house.",
    avatar: "/reviews/avatars/jim-hohertz.jpg",
    source: "google",
    featured: true,
  },
  {
    id: "david-pfeffer-3",
    name: "David Pfeffer",
    date: "January 18, 2026",
    quote:
      "I just took delivery of the keys to our new bay house that OGH built for us in Rockport Texas. We met Reza in 2021 and immediately knew we had found the right builder to build our dream retirement home. We purchased our property in 2022 and began working on the design with Reza in early 2024. He was fantastic to work with as he guided us through the design process. Many changes were made and he professionally and patiently worked with us through the entire process. Our build began in early 2025. During the build, there were still many more changes and add-ons that we wanted. As we began working with his team, we immediately realized they all had the same professional work ethic as Reza. When solicited, Reza's team provided excellent feed back and welcome help on all of the changes and add-ons that continued nearly through the entire build. His team was also great at helping us save money on the items we picked out. I met with team members on the job site many, many times and all meetings were professional and productive. Reza runs a very well organized custom home building business and it's clear everyone enjoys their job working for OGH. We're so glad we met Reza as he and his team built us a beautiful home. I highly recommend him as your custom home builder.",
    avatar: "/reviews/avatars/david-pfeffer.jpg",
    source: "google",
    featured: true,
  },
  {
    id: "bennett-dacy-4",
    name: "Bennett Dacy",
    date: "October 23, 2025",
    quote:
      "We have purchased our new home from Ocean Glory Homes and we love it. Any issues we have have been taken care of promptly. They have been great to work with.",
    avatar: "/reviews/avatars/bennett-dacy.jpg",
    source: "google",
    featured: true,
  },
  {
    id: "elizabeth-singletary-5",
    name: "Elizabeth Singletary",
    date: "August 8, 2025",
    quote:
      "Working with Esai and Reza was wonderful! Esai was extremely attentive, accommodating and he communicated with us daily while our home was being finished. Ocean Glory built us a beautiful home!",
    avatar: "/reviews/avatars/elizabeth-singletary.jpg",
    source: "google",
    featured: true,
  },
  {
    id: "david-broussard-6",
    name: "David Broussard",
    date: "June 24, 2025",
    quote:
      "We contracted with Ocean Glory to purchase a house with a floor plan we liked so we could have the flexibility to make both interior and exterior choices. Reza and his staff provided the support to help us make quality choices throughout the home. We are now enjoying our new home. I would definitely recommend Ocean Glory Homes for creating the home you want.",
    avatar: "/reviews/avatars/david-broussard.jpg",
    source: "google",
    featured: false,
  },
  {
    id: "jb-self-7",
    name: "J.B. Self",
    date: "June 1, 2025",
    quote:
      "My wife and I purchased our home from Ocean Glory Homes, exactly two years ago. We've been extremely happy with the purchase and the product has held up very well. Reza and his team have been responsive and professional both during and after our purchase. We highly recommend working with Reza and Ocean Glory for your new custom home!",
    avatar: "/reviews/avatars/jb-self.jpg",
    source: "google",
    featured: false,
  },
  {
    id: "keaton-hruzek-8",
    name: "Keaton Hruzek",
    date: "April 22, 2025",
    quote:
      "Great experience with this builder during the whole construction process. OGH did an excellent job constructing and addressing any concerns/issues along the way to ensure we had a quality custom home to live in.",
    avatar: "/reviews/avatars/keaton-hruzek.jpg",
    source: "google",
    featured: false,
  },
  {
    id: "carrie-fleming-9",
    name: "Carrie Fleming",
    title: "Built Our Dream Home!",
    quote:
      "We bought our home last year and are so grateful to this amazing builder! He literally built our dream home. Please call to have your home built by this builder. He is conscientious, professional and has gone above and beyond.",
    source: "site",
    featured: false,
  },
  {
    id: "allie-robins-10",
    name: "Allie Robins",
    title: "Precise and Beautifully Finished",
    quote:
      "Ocean Glory Homes assured that all my plans were done to my specifications, and that the details were precise and beautifully finished. I was able to choose everything from layout to door knobs in my custom built home, and I love it!",
    source: "site",
    featured: false,
  },
  {
    id: "rosalinda-s-11",
    name: "Rosalinda S.",
    title: "Wowed Beyond Belief",
    quote:
      "My husband and I are so impressed with Mr Reza, builder, Ocean Glory Homes. We highly recommend Reza who has a very congenial personality. He is a good listener to preferences and needs and assuring of an experience stress free and on time. We walked in to our new home and we were wowed beyond belief. Beautiful. He comes to check on the homes he builds. Good quality control. There was no damage after Harvey.",
    source: "site",
    featured: false,
  },
  {
    id: "mansour-hijazi-12",
    name: "Mansour Hijazi",
    title: "No Regrets",
    quote:
      "I purchased my first house from Ocean Glory Homes… I loved it from the first showing. The builder and his team were such great people even after I moved in, I called them even months later to answer questions, fix little things here and there, I didn't even have to go to involve insurance. Reza and the whole crew were there anytime I called, weekend, nights, to address any questions I had. I was so happy with my purchase, the quality, and customer service were all top of the line. I recommend this builder for your house purchase, no regrets.",
    source: "site",
    featured: false,
  },
  {
    id: "charlene-c-13",
    name: "Charlene C.",
    title: "Above and Beyond",
    quote:
      "We can't be more pleased than we are with Ocean Glory Homes! This is an awesome builder to work with, they truly put their heart into building the home perfect for your family! Reza was absolutely amazing to work with, he kept us informed of everything and made sure we were happy with all the work and if we wanted to change something he was more than happy to do so. He truly went above and beyond to make sure our family was truly happy with our new home. The quality of this home is great!! Thank you Reza for all you have done for us! We strongly recommend Ocean Glory Homes!!",
    source: "site",
    featured: false,
  },
];

export function getFeaturedReviews(limit = 4): Review[] {
  const featured = reviews.filter((r) => r.featured);
  return (featured.length ? featured : reviews).slice(0, limit);
}

export function reviewInitials(name: string): string {
  const parts = name.replace(/\./g, " ").split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const reviewsPageCopy = {
  title: "Here's what homeowners are saying",
  intro:
    "Homeowner reviews from families who bought or built with Ocean Glory Homes in Corpus Christi, Rockport, and Portland.",
} as const;
