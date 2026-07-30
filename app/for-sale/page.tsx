import FeaturedHomes from "@/components/site/featured-homes";
import PageHeader from "@/components/site/page-header";
import SiteCtaBand from "@/components/site/cta-band";
import AssociationsStrip from "@/components/site/associations-strip";
import { forSaleCopy, site } from "@/lib/content/site";
import { getHomesByStatus } from "@/lib/content/homes";
import Link from "next/link";

export const metadata = {
  title: `For Sale | ${site.name}`,
  description: forSaleCopy.body,
};

/** product-listing inventory page */
export default function ForSalePage() {
  const underContract = getHomesByStatus("under-contract");

  return (
    <>
      <PageHeader
        tone="navy"
        eyebrow="New construction"
        title={forSaleCopy.title}
        body={forSaleCopy.body}
        crumbs={[{ href: "/", label: "Home" }, { label: "For Sale" }]}
        actions={
          <>
            <a
              href={site.phoneHref}
              className="rounded-full bg-background px-5 py-2.5 text-sm text-foreground"
            >
              Call {site.phone}
            </a>
            {forSaleCopy.crossLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-full border border-primary-foreground/30 px-4 py-2 text-sm text-primary-foreground hover:bg-primary-foreground/10"
              >
                {l.label}
              </Link>
            ))}
          </>
        }
      />
      <FeaturedHomes
        title="Available homes"
        subtitle="For sale inventory"
        status="for-sale"
        limit={24}
        seeAllHref="/homes"
        seeAllLabel="All inventory"
      />
      {underContract.length > 0 ? (
        <FeaturedHomes
          title="Under contract"
          subtitle="Spoken for, still worth a look"
          status="under-contract"
          limit={12}
          seeAllHref="/homes"
          seeAllLabel="All inventory"
        />
      ) : null}
      <AssociationsStrip />
      <SiteCtaBand />
    </>
  );
}
