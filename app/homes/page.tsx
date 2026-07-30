import FeaturedHomes from "@/components/site/featured-homes";
import PageHeader from "@/components/site/page-header";
import SiteCtaBand from "@/components/site/cta-band";
import AssociationsStrip from "@/components/site/associations-strip";
import { site } from "@/lib/content/site";
import Link from "next/link";

export const metadata = {
  title: `Homes | ${site.name}`,
  description:
    "Browse Ocean Glory Homes inventory: for sale, under contract, and recently sold.",
};

export default function HomesPage() {
  return (
    <>
      <PageHeader
        tone="navy"
        eyebrow="Inventory"
        title="All homes"
        body="For sale, under contract, and recently sold across Rockport and the Coastal Bend."
        crumbs={[{ href: "/", label: "Home" }, { label: "Homes" }]}
        actions={
          <>
            <Link
              href="/for-sale"
              className="rounded-full bg-background px-5 py-2.5 text-sm text-foreground"
            >
              For sale only
            </Link>
            <Link
              href="/lots"
              className="rounded-full border border-primary-foreground/35 px-5 py-2.5 text-sm text-primary-foreground"
            >
              Lots & communities
            </Link>
          </>
        }
      />
      <FeaturedHomes
        title="For sale"
        subtitle="Available now"
        status="for-sale"
        limit={24}
        seeAllHref="/for-sale"
      />
      <FeaturedHomes
        title="Under contract"
        subtitle="In progress"
        status="under-contract"
        limit={12}
        seeAllHref="/for-sale"
      />
      <FeaturedHomes
        title="Recently sold"
        subtitle="Closed homes"
        status="sold"
        limit={12}
        seeAllHref="/recently-sold"
      />
      <AssociationsStrip />
      <SiteCtaBand />
    </>
  );
}
