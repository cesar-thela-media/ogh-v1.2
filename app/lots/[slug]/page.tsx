import PageHeader from "@/components/site/page-header";
import SiteCtaBand from "@/components/site/cta-band";
import { getLot, lots } from "@/lib/content/lots";
import { getHomesByStatus } from "@/lib/content/homes";
import { site } from "@/lib/content/site";
import { communityImage } from "@/lib/content/media";
import FeaturedHomes from "@/components/site/featured-homes";
import AssociationsStrip from "@/components/site/associations-strip";
import Link from "next/link";
import { notFound } from "next/navigation";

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

/** Community detail - product-overview style with photo + sticky CTA */
export default async function LotDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lot = getLot(slug);
  if (!lot) notFound();

  const forSaleCount = getHomesByStatus("for-sale").length;
  const img = communityImage(lot.slug);

  return (
    <>
      <PageHeader
        tone="navy"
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
            <a
              href={site.phoneHref}
              className="rounded-full bg-background px-5 py-2.5 text-sm text-foreground"
            >
              Call {site.phone}
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-primary-foreground/35 px-5 py-2.5 text-sm text-primary-foreground"
            >
              Ask about lots
            </Link>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-2xl bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img}
                alt=""
                className="absolute inset-0 size-full max-h-none max-w-none object-cover"
              />
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {lot.description}
            </p>
            {lot.extended ? (
              <p className="mt-6 leading-relaxed text-muted-foreground">
                {lot.extended}
              </p>
            ) : null}

            {lot.highlights.length ? (
              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {lot.highlights.map((h) => (
                  <div
                    key={h}
                    className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground"
                  >
                    {h}
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-2xl bg-primary p-8 text-primary-foreground">
              <p className="text-sm text-accent">Build with us here</p>
              <p className="mt-3 font-display text-2xl">
                Custom floor plan or a spec home under construction.
              </p>
              <p className="mt-4 text-sm text-primary-foreground/75">
                From first talk to keys, with clear costs, timelines, and
                quality.
              </p>
              {lot.notes?.length ? (
                <ul className="mt-6 space-y-1 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/70">
                  {lot.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              ) : null}
              <div className="mt-8 flex flex-col gap-2">
                <a
                  href={site.phoneHref}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-background text-sm text-foreground"
                >
                  Call {site.phone}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-primary-foreground/35 text-sm"
                >
                  Contact about this community
                </Link>
                <Link
                  href="/for-sale"
                  className="mt-2 text-center text-sm text-accent hover:underline"
                >
                  View homes for sale →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {forSaleCount > 0 ? (
        <FeaturedHomes
          title="Homes for sale now"
          subtitle="Current inventory while you explore lots"
          status="for-sale"
          limit={3}
          seeAllHref="/for-sale"
        />
      ) : null}

      <AssociationsStrip />
      <SiteCtaBand />
    </>
  );
}
