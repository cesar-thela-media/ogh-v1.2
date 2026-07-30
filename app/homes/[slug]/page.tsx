import HomeDetail from "@/components/site/home-detail";
import FeaturedHomes from "@/components/site/featured-homes";
import SiteCtaBand from "@/components/site/cta-band";
import PageHeader from "@/components/site/page-header";
import { getHome, getRelatedHomes, homes } from "@/lib/content/homes";
import { site } from "@/lib/content/site";
import Link from "next/link";
import { notFound } from "next/navigation";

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

/** product-overview detail + related listing + CTA */
export default async function HomeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const home = getHome(slug);
  if (!home) notFound();

  const related = getRelatedHomes(slug, 3);
  const statusLabel =
    home.status === "for-sale"
      ? "For sale"
      : home.status === "under-contract"
        ? "Under contract"
        : "Sold";

  return (
    <>
      <PageHeader
        tone="navy"
        eyebrow={home.community || statusLabel}
        title={home.name}
        body={home.summary}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/homes", label: "Homes" },
          { label: home.name },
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
              Ask about this home
            </Link>
          </>
        }
      />
      <HomeDetail home={home} />
      {related.length ? (
        <FeaturedHomes
          title="Related homes"
          subtitle="More inventory you may like"
          status={home.status}
          limit={3}
          seeAllHref={home.status === "sold" ? "/recently-sold" : "/for-sale"}
        />
      ) : null}
      <SiteCtaBand />
    </>
  );
}
