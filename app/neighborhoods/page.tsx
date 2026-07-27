import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { LotCard } from "@/components/ui/lot-card";
import { CtaBand } from "@/components/ui/cta-band";
import { lots } from "@/lib/content/lots";
import { site } from "@/lib/content/site";

export const metadata = {
  title: `Neighborhoods | ${site.name}`,
  description:
    "Neighborhoods where Ocean Glory Homes builds across Rockport and the Coastal Bend — Rockport Country Club, Southwind Harbor, Harbor Oaks, and more.",
};

export default function NeighborhoodsIndexPage() {
  return (
    <main className="bg-[var(--color-secondary)]">
      <PageHero
        eyebrow="Where we build"
        title="Neighborhoods we know by name"
        body="From country-club fairways to canal lots on Cape Velero, these are the Coastal Bend communities where Ocean Glory Homes is building today."
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Neighborhoods" },
        ]}
        actions={
          <Link
            href="/lots"
            className="text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)] border-b border-[var(--color-primary)]/30 pb-0.5"
          >
            View available lots →
          </Link>
        }
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {lots.map((lot) => (
            <LotCard key={lot.slug} lot={lot} />
          ))}
        </div>
        <p className="mt-10 text-sm text-[var(--color-ink)]/70 max-w-2xl">
          Looking for lot availability and build options? Visit{" "}
          <Link href="/lots" className="text-[var(--color-accent)] underline">
            Available Lots
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="text-[var(--color-accent)] underline">
            contact us
          </Link>{" "}
          to build on land you already own.
        </p>
      </section>

      <CtaBand />
    </main>
  );
}
