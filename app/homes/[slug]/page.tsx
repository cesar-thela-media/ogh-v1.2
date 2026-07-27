import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/page-hero";
import { StatusBadge } from "@/components/ui/status-badge";
import { PropertyCard } from "@/components/ui/property-card";
import { CtaBand } from "@/components/ui/cta-band";
import {
  homes,
  getHome,
  getRelatedHomes,
  statusLabel,
} from "@/lib/content/homes";
import { site } from "@/lib/content/site";

export function generateStaticParams() {
  return homes.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const home = getHome(slug);
  if (!home) return { title: site.name };
  return {
    title: `${home.name} | ${site.name}`,
    description: home.summary,
  };
}

export default async function HomeModelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const home = getHome(slug);
  if (!home) notFound();

  const related = getRelatedHomes(slug, 3);
  const location = [home.city, home.state, home.zip].filter(Boolean).join(", ");

  return (
    <main className="bg-[var(--color-secondary)]">
      <PageHero
        eyebrow={home.community || statusLabel[home.status]}
        title={home.name}
        body={home.summary}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/homes", label: "Homes" },
          { label: home.name },
        ]}
        actions={
          <>
            <StatusBadge status={home.status} />
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-3 bg-[var(--color-primary)] px-7 py-4 text-sm uppercase tracking-[0.22em] text-[var(--color-secondary)] hover:bg-[var(--color-ocean)] transition-colors"
            >
              Call {site.phone}
            </a>
            <Link
              href="/contact"
              className="text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)] self-center"
            >
              Schedule a visit →
            </Link>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div
              className="relative min-h-[320px] md:min-h-[420px] overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, #2C5F7C 0%, #1B3D52 55%, #0E2A47 100%)",
              }}
              aria-hidden="true"
            >
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_30%_20%,rgba(176,141,87,0.55),transparent_55%)]" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
                  {location}
                </p>
                <p className="mt-2 font-display text-2xl text-[var(--color-secondary)]">
                  {home.name}
                </p>
              </div>
            </div>

            <div className="mt-10">
              <h2 className="font-display text-2xl text-[var(--color-primary)]">
                Description
              </h2>
              <p className="mt-4 text-[var(--color-ink)]/80 leading-relaxed whitespace-pre-line">
                {home.description}
              </p>
            </div>

            {home.features.length > 0 ? (
              <div className="mt-12">
                <h2 className="font-display text-2xl text-[var(--color-primary)]">
                  Features
                </h2>
                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {home.features.map((f) => (
                    <li
                      key={f}
                      className="flex gap-3 text-sm text-[var(--color-ink)]/80 border-b border-[var(--color-driftwood)]/15 pb-3"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                        aria-hidden="true"
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-28 bg-[var(--color-sand-50)] border border-[var(--color-driftwood)]/20 p-8">
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-driftwood)]">
                Property details
              </p>
              <dl className="mt-6 space-y-4">
                <div className="flex justify-between gap-4 border-b border-[var(--color-driftwood)]/15 pb-3">
                  <dt className="text-sm text-[var(--color-driftwood)]">
                    Status
                  </dt>
                  <dd>
                    <StatusBadge status={home.status} />
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[var(--color-driftwood)]/15 pb-3">
                  <dt className="text-sm text-[var(--color-driftwood)]">
                    Address
                  </dt>
                  <dd className="text-sm text-right text-[var(--color-primary)]">
                    {home.address}
                    <br />
                    {location}
                  </dd>
                </div>
                {home.beds != null ? (
                  <div className="flex justify-between gap-4 border-b border-[var(--color-driftwood)]/15 pb-3">
                    <dt className="text-sm text-[var(--color-driftwood)]">
                      Bedrooms
                    </dt>
                    <dd className="font-display text-lg text-[var(--color-primary)]">
                      {home.beds}
                    </dd>
                  </div>
                ) : null}
                {home.baths != null ? (
                  <div className="flex justify-between gap-4 border-b border-[var(--color-driftwood)]/15 pb-3">
                    <dt className="text-sm text-[var(--color-driftwood)]">
                      Bathrooms
                    </dt>
                    <dd className="font-display text-lg text-[var(--color-primary)]">
                      {home.baths}
                    </dd>
                  </div>
                ) : null}
                {home.sqft != null ? (
                  <div className="flex justify-between gap-4 border-b border-[var(--color-driftwood)]/15 pb-3">
                    <dt className="text-sm text-[var(--color-driftwood)]">
                      Floor area
                    </dt>
                    <dd className="font-display text-lg text-[var(--color-primary)]">
                      {home.sqft.toLocaleString()} sqft
                    </dd>
                  </div>
                ) : null}
                {home.lotSqft != null ? (
                  <div className="flex justify-between gap-4 border-b border-[var(--color-driftwood)]/15 pb-3">
                    <dt className="text-sm text-[var(--color-driftwood)]">
                      Lot size
                    </dt>
                    <dd className="font-display text-lg text-[var(--color-primary)]">
                      {home.lotSqft.toLocaleString()} sqft
                    </dd>
                  </div>
                ) : null}
                {home.garage ? (
                  <div className="flex justify-between gap-4 border-b border-[var(--color-driftwood)]/15 pb-3">
                    <dt className="text-sm text-[var(--color-driftwood)]">
                      Garage
                    </dt>
                    <dd className="text-sm text-[var(--color-primary)]">
                      {home.garage}
                    </dd>
                  </div>
                ) : null}
                {home.community ? (
                  <div className="flex justify-between gap-4 pb-1">
                    <dt className="text-sm text-[var(--color-driftwood)]">
                      Community
                    </dt>
                    <dd className="text-sm text-right text-[var(--color-primary)] max-w-[60%]">
                      {home.community}
                    </dd>
                  </div>
                ) : null}
              </dl>
              <Link
                href="/contact"
                className="mt-8 flex w-full items-center justify-center gap-2 bg-[var(--color-primary)] px-6 py-4 text-sm uppercase tracking-[0.22em] text-[var(--color-secondary)] hover:bg-[var(--color-ocean)] transition-colors"
              >
                Inquire about this home
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="bg-[var(--color-sand-warm)] py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <h2 className="font-display text-3xl text-[var(--color-primary)] mb-8">
              Related homes
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((h) => (
                <PropertyCard key={h.slug} home={h} compact />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand title="Interested in this home?" />
    </main>
  );
}
