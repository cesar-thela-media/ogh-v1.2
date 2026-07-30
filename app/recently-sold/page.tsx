import FeaturedHomes from "@/components/site/featured-homes";
import PageHeader from "@/components/site/page-header";
import SiteCtaBand from "@/components/site/cta-band";
import AssociationsStrip from "@/components/site/associations-strip";
import { recentlySoldCopy, site } from "@/lib/content/site";
import Link from "next/link";

export const metadata = {
  title: `Recently Sold | ${site.name}`,
  description: recentlySoldCopy.body,
};

export default function RecentlySoldPage() {
  return (
    <>
      <PageHeader
        tone="navy"
        eyebrow="Portfolio of work"
        title={recentlySoldCopy.title}
        body={recentlySoldCopy.body}
        crumbs={[{ href: "/", label: "Home" }, { label: "Recently Sold" }]}
        actions={
          <Link
            href="/for-sale"
            className="rounded-full bg-background px-5 py-2.5 text-sm text-foreground"
          >
            See homes for sale
          </Link>
        }
      />
      <FeaturedHomes
        title="Closed homes"
        subtitle="Recent deliveries"
        status="sold"
        limit={24}
        seeAllHref="/homes"
        seeAllLabel="All inventory"
      />
      <AssociationsStrip />
      <SiteCtaBand />
    </>
  );
}
