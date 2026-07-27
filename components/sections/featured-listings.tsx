import Link from "next/link";
import { PropertyCard } from "@/components/ui/property-card";
import { getFeaturedHomes } from "@/lib/content/homes";

export function FeaturedListingsSection() {
  const listings = getFeaturedHomes(4);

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
              Available homes,
              <br className="hidden md:block" /> built or in progress.
            </h2>
          </div>
          <div className="md:col-span-5 md:text-right">
            <p className="max-w-md text-[var(--color-ink)]/75 ml-auto">
              Beautiful custom-built homes for sale across Corpus Christi,
              Rockport, and the Coastal Bend — all new construction with the
              finest materials.
            </p>
            <Link
              href="/for-sale"
              className="mt-4 inline-flex items-center gap-2 text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors"
            >
              See every listing →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {listings.map((home, i) => (
            <div
              key={home.slug}
              className={i === 0 ? "md:col-span-2 lg:col-span-2" : undefined}
            >
              <PropertyCard home={home} compact={i !== 0} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
