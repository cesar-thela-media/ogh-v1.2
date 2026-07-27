import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { PropertyCard } from "@/components/ui/property-card";
import { CtaBand } from "@/components/ui/cta-band";
import { homes, getHomesByStatus } from "@/lib/content/homes";
import { site } from "@/lib/content/site";

export const metadata = {
  title: `Homes | ${site.name}`,
  description:
    "Browse Ocean Glory Homes inventory — for sale, under contract, and recently sold custom homes across the Coastal Bend.",
};

export default function HomesIndexPage() {
  const forSale = getHomesByStatus("for-sale");
  const underContract = getHomesByStatus("under-contract");
  const sold = getHomesByStatus("sold");

  return (
    <main className="bg-[var(--color-secondary)]">
      <PageHero
        eyebrow={`${homes.length} properties`}
        title="Our homes"
        body="Every Ocean Glory home is custom-built for the Coastal Bend — from Rockport waterfront stilts to Rockport Country Club estates. Browse the full inventory or jump to available listings."
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Homes" },
        ]}
        actions={
          <Link
            href="/for-sale"
            className="inline-flex items-center gap-3 bg-[var(--color-primary)] px-7 py-4 text-sm uppercase tracking-[0.22em] text-[var(--color-secondary)] hover:bg-[var(--color-ocean)] transition-colors"
          >
            See available homes →
          </Link>
        }
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16">
        <h2 className="font-display text-2xl text-[var(--color-primary)] mb-6">
          For sale ({forSale.length})
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {forSale.map((h) => (
            <PropertyCard key={h.slug} home={h} />
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-sand-50)] py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="font-display text-2xl text-[var(--color-primary)] mb-6">
            Under contract ({underContract.length})
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {underContract.map((h) => (
              <PropertyCard key={h.slug} home={h} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16">
        <div className="flex items-end justify-between mb-6">
          <h2 className="font-display text-2xl text-[var(--color-primary)]">
            Recently sold ({sold.length})
          </h2>
          <Link
            href="/recently-sold"
            className="text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)]"
          >
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sold.slice(0, 6).map((h) => (
            <PropertyCard key={h.slug} home={h} compact />
          ))}
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
