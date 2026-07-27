import Link from "next/link";

type Neighborhood = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  homes: number;
  lots: number;
};

const FEATURED: Neighborhood = {
  slug: "copano-bay",
  name: "Copano Bay Estates",
  tagline: "Where the bay slows down.",
  description:
    "Old oaks, shallow water, and the kind of neighbor who waves from the dock. Twenty-one custom homesites on a private peninsula — six already under construction with Ocean Glory.",
  homes: 6,
  lots: 15,
};

const SMALL: Neighborhood[] = [
  {
    slug: "airline-estate",
    name: "Airline Estate",
    tagline: "Rural acreage, coastal reach.",
    description:
      "Five-acre homestead tracts minutes from Rockport beach.",
    homes: 2,
    lots: 3,
  },
  {
    slug: "rockport-country-club",
    name: "Rockport Country Club",
    tagline: "Bayfront fairways, walkable lot.",
    description:
      "Inside Rockport Country Club — golf-cart to the marina.",
    homes: 4,
    lots: 7,
  },
];

export function NeighborhoodsSection() {
  return (
    <section
      aria-labelledby="neighborhoods-heading"
      className="bg-[var(--color-secondary)] py-24 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
              Where we build
            </p>
            <h2
              id="neighborhoods-heading"
              className="mt-3 font-display text-4xl md:text-5xl text-[var(--color-primary)] leading-tight"
            >
              Neighborhoods we know by name.
            </h2>
          </div>
          <Link
            href="/neighborhoods"
            className="text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors md:text-right"
          >
            See all communities →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Featured: ~60% */}
          <article className="md:col-span-7 relative overflow-hidden bg-[var(--color-primary)] text-[var(--color-secondary)] p-10 md:p-12 min-h-[420px] flex flex-col justify-between">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-30"
              style={{
                background:
                  "linear-gradient(140deg, #1B3D52 0%, #0E2A47 60%, #2C5F7C 100%)",
              }}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 600 400"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full opacity-50"
            >
              <path
                d="M0 280 C 100 240, 200 320, 300 280 S 500 240, 600 280 L 600 400 L 0 400 Z"
                fill="#2C5F7C"
                opacity="0.45"
              />
              <path
                d="M0 320 C 120 290, 240 350, 360 320 S 540 290, 600 320 L 600 400 L 0 400 Z"
                fill="#1B3D52"
                opacity="0.55"
              />
              <circle cx="480" cy="120" r="38" fill="#B08D57" opacity="0.4" />
            </svg>
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
                Featured community
              </p>
              <h3 className="mt-3 font-display text-3xl md:text-4xl">
                {FEATURED.name}
              </h3>
              <p className="mt-2 italic text-[var(--color-secondary)]/80">
                {FEATURED.tagline}
              </p>
            </div>
            <div className="relative">
              <p className="max-w-md text-[var(--color-secondary)]/85 leading-relaxed">
                {FEATURED.description}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-[var(--color-secondary)]/15 pt-5">
                <div className="flex gap-8 text-xs uppercase tracking-[0.22em] text-[var(--color-secondary)]/70">
                  <span>
                    <span className="font-display text-lg text-[var(--color-accent)] mr-1">
                      {FEATURED.homes}
                    </span>
                    building
                  </span>
                  <span>
                    <span className="font-display text-lg text-[var(--color-accent)] mr-1">
                      {FEATURED.lots}
                    </span>
                    available lots
                  </span>
                </div>
                <Link
                  href={`/neighborhoods/${FEATURED.slug}`}
                  className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.22em] text-[var(--color-accent)] hover:text-[var(--color-secondary)] transition-colors"
                >
                  Explore →
                </Link>
              </div>
            </div>
          </article>

          {/* Two stacked smaller cards: ~40% */}
          <div className="md:col-span-5 flex flex-col gap-6">
            {SMALL.map((n, idx) => (
              <article
                key={n.slug}
                className="flex-1 bg-[var(--color-sand-50)] border border-[var(--color-driftwood)]/20 p-7 md:p-8 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.32em] text-[var(--color-driftwood)]">
                    {idx === 0 ? "North of Rockport" : "Inside Rockport CC"}
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-[var(--color-primary)]">
                    {n.name}
                  </h3>
                  <p className="mt-1 italic text-sm text-[var(--color-driftwood)]">
                    {n.tagline}
                  </p>
                  <p className="mt-4 text-sm text-[var(--color-ink)]/75 leading-relaxed">
                    {n.description}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--color-driftwood)]/15 pt-4">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-driftwood)]">
                    {n.homes} building · {n.lots} lots
                  </span>
                  <Link
                    href={`/neighborhoods/${n.slug}`}
                    className="text-xs uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    Explore →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
