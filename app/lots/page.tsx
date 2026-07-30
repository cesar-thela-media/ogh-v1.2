import PageHeader from "@/components/site/page-header";
import SiteCtaBand from "@/components/site/cta-band";
import CommunityCard from "@/components/site/community-card";
import AssociationsStrip from "@/components/site/associations-strip";
import { lotsIndexCopy, site } from "@/lib/content/site";
import { lots } from "@/lib/content/lots";
import Link from "next/link";

export const metadata = {
  title: `Lots for Sale | ${site.name}`,
  description: lotsIndexCopy.body,
};

/** product-category grid of communities + dual CTA band */
export default function LotsPage() {
  return (
    <>
      <PageHeader
        tone="navy"
        eyebrow="Build sites"
        title={lotsIndexCopy.title}
        body={lotsIndexCopy.body}
        crumbs={[{ href: "/", label: "Home" }, { label: "Lots" }]}
        actions={
          <>
            <a
              href={site.phoneHref}
              className="rounded-full bg-background px-5 py-2.5 text-sm text-foreground"
            >
              Call {site.phone}
            </a>
            <Link
              href="/for-sale"
              className="rounded-full border border-primary-foreground/35 px-5 py-2.5 text-sm text-primary-foreground"
            >
              Homes for sale
            </Link>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lots.map((lot) => (
            <CommunityCard key={lot.slug} lot={lot} />
          ))}
        </div>

        <div className="mt-14 grid gap-0 overflow-hidden rounded-2xl border border-border lg:grid-cols-2">
          <div className="bg-primary p-8 text-primary-foreground sm:p-10">
            <h2 className="font-display text-2xl sm:text-3xl">
              Build on your lot
            </h2>
            <p className="mt-3 max-w-md text-sm text-primary-foreground/80">
              We&apos;ll build on your lot across the Coastal Bend. Contact us
              to talk it through.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex h-11 items-center rounded-full bg-background px-5 text-sm text-foreground"
            >
              Contact us
            </Link>
          </div>
          <div className="bg-[var(--color-sand-50)] p-8 sm:p-10">
            <h2 className="font-display text-2xl text-primary">
              Prefer a home ready now?
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Browse new construction for sale while you choose a community.
            </p>
            <Link
              href="/for-sale"
              className="mt-6 inline-flex h-11 items-center rounded-full border border-border bg-background px-5 text-sm"
            >
              See for-sale homes
            </Link>
          </div>
        </div>
      </section>

      <AssociationsStrip />
      <SiteCtaBand />
    </>
  );
}
