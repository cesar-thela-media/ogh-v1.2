/**
 * Homeowner reviews derived from oceangloryhomes.com/reviews/
 */

export type Review = {
  id: string;
  name: string;
  title?: string;
  quote: string;
  date?: string;
  featured?: boolean;
};

export const reviews: Review[] = [
  {
    id: "thomas",
    name: "Thomas",
    date: "April 10, 2026",
    quote:
      "After living in 4 different custom and semi-custom homes, Ocean Glory Homes is by far the best home builder we have ever experienced! The design of our home is modern and elegant giving us a relaxing home environment for our new beach front life. The care and craftsmanship of the build is evident in the details of the siding, paint, windows, cabinetry, trim, floors, and doors. If we could, we would give 6 stars to the Ocean Glory team!",
    featured: true,
  },
  {
    id: "doug-frankum",
    name: "Doug Frankum",
    date: "March 12, 2026",
    quote:
      "My wife and I have built five homes over the years, and unfortunately our first four experiences were frustrating and stressful. Working with Ocean Glory Homes was completely different — in the best possible way. From start to finish, the entire process was smooth, professional, and well organized. The builder and his team guided us through every step with clear communication and transparency. What really stood out was how collaborative the experience felt. Our home was fully custom, and they consistently reached out for our input at every stage. After building five homes, we can honestly say this was by far the best experience we've had.",
    featured: true,
  },
  {
    id: "jim-hohertz",
    name: "Jim Hohertz",
    date: "January 20, 2026",
    quote:
      "Our experience was extremely pleasant during the whole process. Esai, the Superintendent, and his crew did an outstanding job and provided excellent customer service during and after the sale. We love the house design. The custom features and attention to detail were well thought out. Thank you Reza for working with us on our wonderful house.",
  },
  {
    id: "david-pfeffer",
    name: "David Pfeffer",
    date: "January 18, 2026",
    quote:
      "I just took delivery of the keys to our new bay house that OGH built for us in Rockport Texas. We met Reza in 2021 and immediately knew we had found the right builder to build our dream retirement home. He was fantastic to work with as he guided us through the design process. Many changes were made and he professionally and patiently worked with us through the entire process. Reza runs a very well organized custom home building business and it's clear everyone enjoys their job working for OGH. I highly recommend him as your custom home builder.",
    featured: true,
  },
  {
    id: "bennett-dacy",
    name: "Bennett Dacy",
    date: "October 23, 2025",
    quote:
      "We have purchased our new home from Ocean Glory Homes and we love it. Any issues we have have been taken care of promptly. They have been great to work with.",
  },
  {
    id: "elizabeth-singletary",
    name: "Elizabeth Singletary",
    date: "August 8, 2025",
    quote:
      "Working with Esai and Reza was wonderful! Esai was extremely attentive, accommodating and he communicated with us daily while our home was being finished. Ocean Glory built us a beautiful home!",
  },
  {
    id: "david-broussard",
    name: "David Broussard",
    date: "June 24, 2025",
    quote:
      "We contracted with Ocean Glory to purchase a house with a floor plan we liked so we could have the flexibility to make both interior and exterior choices. Reza and his staff provided the support to help us make quality choices throughout the home. We are now enjoying our new home. I would definitely recommend Ocean Glory Homes for creating the home you want.",
  },
  {
    id: "jb-self",
    name: "J.B. Self",
    date: "June 1, 2025",
    quote:
      "My wife and I purchased our home from Ocean Glory Homes exactly two years ago. We've been extremely happy with the purchase and the product has held up very well. Reza and his team have been responsive and professional both during and after our purchase. We highly recommend working with Reza and Ocean Glory for your new custom home!",
  },
  {
    id: "carrie-fleming",
    name: "Carrie Fleming",
    title: "Built Our Dream Home!",
    quote:
      "We bought our home last year and are so grateful to this amazing builder! He literally built our dream home. Please call to have your home built by this builder. He is conscientious, professional and has gone above and beyond.",
    featured: true,
  },
  {
    id: "angel-claudio",
    name: "Angel Claudio",
    title: "Committed to Customer Support",
    quote:
      "Ocean Glory Homes is fully committed to customer support. They are quick and responsive and go out of their way to provide quick resolution to any issues you may encounter on your home. Completely satisfied with my home.",
    featured: true,
  },
  {
    id: "allie-robins",
    name: "Allie Robins",
    title: "Precise and Beautifully Finished",
    quote:
      "Ocean Glory Homes assured that all my plans were done to my specifications, and that the details were precise and beautifully finished. I was able to choose everything from layout to door knobs in my custom built home, and I love it!",
  },
  {
    id: "rachel-neff",
    name: "Rachel Neff",
    title: "Attentive and Detail Oriented",
    quote:
      "After moving back to CC, Ocean Glory built my custom home. Reza is very attentive and detail oriented. He worked with me throughout the process to make sure I was completely satisfied. Even after closing, Reza ensures everything is of the highest quality. He makes building a new home less stressful and I'm thankful I built with Ocean Glory Homes.",
  },
  {
    id: "rosalinda-s",
    name: "Rosalinda S.",
    title: "Wowed Beyond Belief",
    quote:
      "My husband and I are so impressed with Mr Reza, builder, Ocean Glory Homes. We highly recommend Reza who has a very congenial personality. He is a good listener to preferences and needs and assuring of an experience stress free and on time. We walked in to our new home and we were wowed beyond belief. Beautiful. He comes to check on the homes he builds. Good quality control. There was no damage after Harvey.",
  },
  {
    id: "randy-miller",
    name: "Randy Miller",
    title: "Very Personable",
    quote:
      "Reza is very personable and easy to get along with. He did all that we asked of him and the house was very tastefully and well built. Reza always takes my text and helps to find answers to problems that I have. It has been a real pleasure to get to know and work with Reza and Ocean Glory homes.",
  },
  {
    id: "mansour-hijazi",
    name: "Mansour Hijazi",
    title: "No Regrets",
    quote:
      "I purchased my first house from Ocean Glory Homes… I loved it from the first showing. The builder and his team were such great people even after I moved in, I called them even months later to answer questions, fix little things here and there. Reza and the whole crew were there anytime I called, weekend, nights, to address any questions I had. I was so happy with my purchase, the quality, and customer service were all top of the line.",
  },
  {
    id: "gerardo-perez",
    name: "Gerardo Perez",
    title: "Completely Satisfied",
    quote:
      "I purchased my home last year from Ocean Glory Homes and I have been completely satisfied with my purchase. After looking at a number of homes around the area we decided that the quality, design and amenities in the Ocean Glory homes was second to none. When purchasing the home I dealt directly with Reza; the owner and it made the process so much easier.",
  },
  {
    id: "charlene-c",
    name: "Charlene C.",
    title: "Above and Beyond",
    quote:
      "We can't be more pleased than we are with Ocean Glory Homes! This is an awesome builder to work with, they truly put their heart into building the home perfect for your family! Reza was absolutely amazing to work with, he kept us informed of everything and made sure we were happy with all the work.",
  },
  {
    id: "jeff-close",
    name: "Jeff Close",
    title: "By Far the Best",
    quote:
      "Could not be happier with a builder! Reza answered all of our questions—before and after we bought the house. He has been more than helpful on any issues we had…not to mention he constructs a beautiful home! I've worked with other builders before and Reza is by far the best!",
  },
  {
    id: "renee-flores",
    name: "Renee Flores",
    title: "Easy and stress free process",
    quote:
      "Building our dream home seemed like an overwhelming dream until we met Reza and his amazing team! They made the process easy and as stress free as possible. They even kept their word to get us in our home by Christmas! They never said no to any of our crazy ideas and literally made every single one of our desires come to light!",
  },
  {
    id: "jennifer-mena",
    name: "Jennifer Mena",
    title: "With us every step of the way",
    quote:
      "Ocean Glory Homes did a fantastic build on our true custom home. We went into detail of where everything was going, from outlets to inches of a room. We had a lot of different ideas than the average build, we were never told no or limited to something we wanted. Reza went out of his way to insure we were getting what we wanted.",
  },
  {
    id: "davis-merrell",
    name: "Davis Merrell",
    title: "Good people",
    quote:
      "We wanted a custom stilt home built on our lot in Rockport and gave Reza the ideas and design we had in mind and he and his team at Ocean Glory delivered. From idea to design to completion we enjoyed the process and are extremely happy with our new home. This was the first stilt home for Ocean Glory and it went better than expected. We highly recommend Ocean Glory Homes.",
  },
];

export function getFeaturedReviews(limit = 4): Review[] {
  const featured = reviews.filter((r) => r.featured);
  return (featured.length ? featured : reviews).slice(0, limit);
}

export const reviewsPageCopy = {
  title: "Here's what homeowners are saying",
  intro:
    "Don't take our word for it. Ocean Glory Homes has built lasting relationships — and lasting homes — across the Texas Coastal Bend.",
} as const;
