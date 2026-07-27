import Link from "next/link";
import { LotCard } from "@/components/ui/lot-card";
import { getFeaturedLots } from "@/lib/content/lots";

export function NeighborhoodsSection() {
  const [featured, ...small] = getFeaturedLots(3);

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
              Neighborhoods & lots we know by name.
            </h2>
          </div>
          <Link
            href="/lots"
            className="text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors md:text-right"
          >
            See all communities →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {featured ? (
            <div className="md:col-span-7">
              <LotCard lot={featured} featured />
            </div>
          ) : null}
          <div className="md:col-span-5 flex flex-col gap-6">
            {small.map((n) => (
              <LotCard key={n.slug} lot={n} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
