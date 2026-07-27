import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { lots, getLot } from "@/lib/content/lots";
import { homes } from "@/lib/content/homes";
import { PropertyCard } from "@/components/ui/property-card";
import { site } from "@/lib/content/site";

export function generateStaticParams() {
  return lots.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lot = getLot(slug);
  if (!lot) return { title: site.name };
  return {
    title: `${lot.name} | ${site.name}`,
    description: lot.description,
  };
}

export default async function LotPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lot = getLot(slug);
  if (!lot) notFound();

  const communityHomes = homes
    .filter((h) => {
      if (!h.community) return false;
      const c = h.community.toLowerCase();
      if (lot.slug.includes("rockport") || lot.slug.includes("daniels")) {
        return c.includes("rockport country") || c.includes("forest");
      }
      if (lot.slug.includes("southwind") || lot.slug.includes("darya")) {
        return (
          c.includes("southwind") ||
          c.includes("cape velero") ||
          c.includes("tradewinds")
        );
      }
      if (lot.slug.includes("harbor-oaks")) return c.includes("harbor");
      return false;
    })
    .slice(0, 3);

  const shown = communityHomes;

  return (
    <main className="bg-[var(--color-secondary)]">
      <PageHero
        eyebrow={lot.location}
        title={lot.name}
        body={lot.tagline}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/lots", label: "Lots" },
          { label: lot.shortName },
        ]}
        actions={
          <>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-[var(--color-primary)] px-7 py-4 text-sm uppercase tracking-[0.22em] text-[var(--color-secondary)] hover:bg-[var(--color-ocean)] transition-colors"
            >
              Ask about lots →
            </Link>
            <a
              href={site.phoneHref}
              className="text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)] self-center"
            >
              {site.phone}
            </a>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-lg text-[var(--color-ink)]/80 leading-relaxed">
              {lot.description}
            </p>
            <h2 className="mt-12 font-display text-2xl text-[var(--color-primary)]">
              Highlights
            </h2>
            <ul className="mt-6 space-y-3">
              {lot.highlights.map((h) => (
                <li
                  key={h}
                  className="flex gap-3 text-[var(--color-ink)]/80 border-b border-[var(--color-driftwood)]/15 pb-3"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <aside className="lg:col-span-5">
            <div className="bg-[var(--color-primary)] text-[var(--color-secondary)] p-8 md:p-10">
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
                Build with us here
              </p>
              <p className="mt-4 font-display text-2xl leading-snug">
                Design a custom floor plan — or choose a spec home under
                construction.
              </p>
              <p className="mt-4 text-sm text-[var(--color-secondary)]/75 leading-relaxed">
                Ocean Glory Homes partners with you from first conversation to
                keys. Transparency on costs, timelines, and quality at every
                step.
              </p>
              <Link
                href="/for-sale"
                className="mt-8 inline-flex text-sm uppercase tracking-[0.22em] text-[var(--color-accent)] hover:text-[var(--color-sand-warm)]"
              >
                View homes for sale →
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {shown.length > 0 ? (
        <section className="bg-[var(--color-sand-50)] py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <h2 className="font-display text-3xl text-[var(--color-primary)] mb-8">
              Homes in this area
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {shown.map((h) => (
                <PropertyCard key={h.slug} home={h} compact />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand title="Ready to claim a lot?" />
    </main>
  );
}
