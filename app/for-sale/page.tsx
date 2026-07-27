import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { PropertyCard } from "@/components/ui/property-card";
import { CtaBand } from "@/components/ui/cta-band";
import { getHomesByStatus } from "@/lib/content/homes";
import { forSaleCopy, site } from "@/lib/content/site";

export const metadata = {
  title: `For Sale | ${site.name}`,
  description: forSaleCopy.body,
};

export default function ForSalePage() {
  const available = getHomesByStatus("for-sale");
  const underContract = getHomesByStatus("under-contract");

  return (
    <main className="bg-[var(--color-secondary)]">
      <PageHero
        eyebrow="New construction · Coastal Bend"
        title={forSaleCopy.title}
        body={forSaleCopy.body}
        crumbs={[
          { href: "/", label: "Home" },
          { label: "For Sale" },
        ]}
        actions={
          <>
            <Link
              href="/lots"
              className="text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)] border-b border-[var(--color-primary)]/30 pb-0.5"
            >
              Available lots →
            </Link>
            <Link
              href="/recently-sold"
              className="text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)] border-b border-[var(--color-primary)]/30 pb-0.5"
            >
              Recently sold →
            </Link>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16 md:py-20">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
              Available now
            </p>
            <h2 className="mt-2 font-display text-3xl text-[var(--color-primary)]">
              For sale
            </h2>
          </div>
          <p className="text-sm text-[var(--color-driftwood)]">
            {available.length} home{available.length === 1 ? "" : "s"}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {available.map((home) => (
            <PropertyCard key={home.slug} home={home} />
          ))}
        </div>
      </section>

      {underContract.length > 0 ? (
        <section className="bg-[var(--color-sand-50)] py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-driftwood)]">
                  Spoken for
                </p>
                <h2 className="mt-2 font-display text-3xl text-[var(--color-primary)]">
                  Under contract
                </h2>
              </div>
              <p className="text-sm text-[var(--color-driftwood)]">
                {underContract.length} home
                {underContract.length === 1 ? "" : "s"}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {underContract.map((home) => (
                <PropertyCard key={home.slug} home={home} compact />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand title="Ready to tour a home?" />
    </main>
  );
}
