import Link from "next/link";

/**
 * Featured listings. Masonry-ish grid: card 1 spans 2 columns and is
 * taller (sticky-feeling), remaining 3 cards single-column with
 * varying heights. Asymmetric, varied aspect ratios, NO equal-width
 * row of 4 cards.
 */
type Listing = {
  slug: string;
  name: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  span: "tall" | "short" | "short-tall" | "square";
  tone: "navy" | "sand" | "ocean" | "driftwood";
};

const LISTINGS: Listing[] = [
  {
    slug: "1511-cape-velero",
    name: "Cape Velero",
    location: "Port Aransas, TX",
    price: "$1,485,000",
    beds: 4,
    baths: 4.5,
    sqft: "3,420",
    span: "tall",
    tone: "navy",
  },
  {
    slug: "10-westpointe",
    name: "Westpointe 10",
    location: "Rockport, TX",
    price: "$685,000",
    beds: 3,
    baths: 2,
    sqft: "2,180",
    span: "short-tall",
    tone: "sand",
  },
  {
    slug: "125-sunrise",
    name: "Sunrise 125",
    location: "Aransas Pass, TX",
    price: "$725,000",
    beds: 3,
    baths: 2.5,
    sqft: "2,260",
    span: "short",
    tone: "ocean",
  },
  {
    slug: "406-copano-ridge",
    name: "Copano Ridge 406",
    location: "Copano Bay, TX",
    price: "$1,150,000",
    beds: 4,
    baths: 3,
    sqft: "2,980",
    span: "square",
    tone: "driftwood",
  },
];

const toneStyles: Record<Listing["tone"], string> = {
  navy: "bg-[var(--color-primary)] text-[var(--color-secondary)]",
  sand: "bg-[var(--color-sand-warm)] text-[var(--color-primary)]",
  ocean: "bg-[var(--color-ocean)] text-[var(--color-secondary)]",
  driftwood: "bg-[var(--color-driftwood)] text-[var(--color-secondary)]",
};

const heightStyles: Record<Listing["span"], string> = {
  tall: "min-h-[460px] md:min-h-[560px]",
  "short-tall": "min-h-[360px]",
  short: "min-h-[240px]",
  square: "min-h-[300px]",
};

export function FeaturedListingsSection() {
  return (
    <section
      aria-labelledby="featured-heading"
      className="bg-[var(--color-sand-warm)] py-24 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-driftwood)]">
              Now showing · Coastal inventory
            </p>
            <h2
              id="featured-heading"
              className="mt-3 font-display text-4xl md:text-5xl text-[var(--color-primary)] leading-tight"
            >
              Featured listings, built
              <br className="hidden md:block" /> or in progress.
            </h2>
          </div>
          <div className="md:col-span-5 md:text-right">
            <p className="max-w-md text-[var(--color-ink)]/75 ml-auto">
              Four of the homes our clients walked through last month — some
              ready to close, some with the framing still open to the bay.
            </p>
            <Link
              href="/for-sale"
              className="mt-4 inline-flex items-center gap-2 text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors"
            >
              See every listing →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:auto-rows-[minmax(220px,auto)]">
          {/* Card 1: tall, spans 2 cols */}
          <article
            className={`${toneStyles.navy} ${heightStyles.tall} md:col-span-2 md:row-span-2 relative overflow-hidden p-8 md:p-10 flex flex-col justify-between`}
          >
            <div
              className="absolute inset-0 opacity-30 pointer-events-none"
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(circle at 80% 20%, rgba(176,141,87,0.6), transparent 55%)",
              }}
            />
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
                Bayfront · Move-in ready
              </p>
              <h3 className="mt-3 font-display text-3xl md:text-4xl">
                {LISTINGS[0].name}
              </h3>
              <p className="mt-1 text-[var(--color-secondary)]/70">
                {LISTINGS[0].location}
              </p>
            </div>
            <div className="relative grid grid-cols-3 gap-4 max-w-sm">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-secondary)]/60">
                  Beds
                </p>
                <p className="mt-1 font-display text-xl">
                  {LISTINGS[0].beds}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-secondary)]/60">
                  Baths
                </p>
                <p className="mt-1 font-display text-xl">
                  {LISTINGS[0].baths}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-secondary)]/60">
                  Sq Ft
                </p>
                <p className="mt-1 font-display text-xl">
                  {LISTINGS[0].sqft}
                </p>
              </div>
            </div>
            <div className="relative flex items-end justify-between gap-6">
              <p className="font-display text-3xl md:text-4xl text-[var(--color-accent)]">
                {LISTINGS[0].price}
              </p>
              <Link
                href={`/homes/${LISTINGS[0].slug}`}
                className="inline-flex items-center gap-2 border-b border-[var(--color-accent)] pb-1 text-sm uppercase tracking-[0.22em] text-[var(--color-secondary)] hover:text-[var(--color-accent)] transition-colors"
              >
                View Details →
              </Link>
            </div>
          </article>

          {/* Card 2: short-tall */}
          <article
            className={`${toneStyles.sand} ${heightStyles["short-tall"]} relative overflow-hidden p-7 flex flex-col justify-between`}
          >
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-driftwood)]">
                Canal front
              </p>
              <h3 className="mt-2 font-display text-2xl">
                {LISTINGS[1].name}
              </h3>
              <p className="mt-1 text-[var(--color-primary)]/70 text-sm">
                {LISTINGS[1].location}
              </p>
            </div>
            <div className="flex items-end justify-between gap-4">
              <p className="font-display text-2xl text-[var(--color-primary)]">
                {LISTINGS[1].price}
              </p>
              <Link
                href={`/homes/${LISTINGS[1].slug}`}
                className="text-xs uppercase tracking-[0.22em] border-b border-[var(--color-primary)]/40 pb-0.5 hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors"
              >
                View →
              </Link>
            </div>
          </article>

          {/* Card 3: short */}
          <article
            className={`${toneStyles.ocean} ${heightStyles.short} relative overflow-hidden p-7 flex flex-col justify-between`}
          >
            <div>
              <h3 className="font-display text-xl">{LISTINGS[2].name}</h3>
              <p className="mt-1 text-[var(--color-secondary)]/75 text-sm">
                {LISTINGS[2].location}
              </p>
            </div>
            <div className="flex items-end justify-between gap-4">
              <p className="font-display text-xl text-[var(--color-sand-warm)]">
                {LISTINGS[2].price}
              </p>
              <Link
                href={`/homes/${LISTINGS[2].slug}`}
                className="text-[11px] uppercase tracking-[0.22em] border-b border-[var(--color-accent)] pb-0.5 hover:text-[var(--color-sand-warm)] transition-colors"
              >
                View →
              </Link>
            </div>
          </article>

          {/* Card 4: square */}
          <article
            className={`${toneStyles.driftwood} ${heightStyles.square} relative overflow-hidden p-7 flex flex-col justify-between`}
          >
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-secondary)]/70">
                Ridge lot · Custom build
              </p>
              <h3 className="mt-2 font-display text-2xl">
                {LISTINGS[3].name}
              </h3>
              <p className="mt-1 text-[var(--color-secondary)]/75 text-sm">
                {LISTINGS[3].location}
              </p>
            </div>
            <div className="flex items-end justify-between gap-4">
              <p className="font-display text-2xl text-[var(--color-sand-warm)]">
                {LISTINGS[3].price}
              </p>
              <Link
                href={`/homes/${LISTINGS[3].slug}`}
                className="text-xs uppercase tracking-[0.22em] border-b border-[var(--color-sand-warm)] pb-0.5 hover:text-[var(--color-secondary)] hover:border-[var(--color-secondary)] transition-colors"
              >
                View →
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
