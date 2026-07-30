import PageHeader from "@/components/site/page-header";
import SiteCtaBand from "@/components/site/cta-band";
import CommunityCard from "@/components/site/community-card";
import AssociationsStrip from "@/components/site/associations-strip";
import { site } from "@/lib/content/site";
import { lots } from "@/lib/content/lots";
import Link from "next/link";

export const metadata = {
  title: `Neighborhoods | ${site.name}`,
  description:
    "Rockport Country Club, Southwind Harbor, Harbor Oaks, and more Coastal Bend communities.",
};

/** Same product-category photo cards as /lots (consistent IA) */
export default function NeighborhoodsPage() {
  return (
    <>
      <PageHeader
        tone="navy"
        eyebrow="Coastal Bend"
        title="Neighborhoods"
        body="Country-club fairways to canal lots on Cape Velero. Communities where we're building today."
        crumbs={[{ href: "/", label: "Home" }, { label: "Neighborhoods" }]}
        actions={
          <Link
            href="/lots"
            className="rounded-full bg-background px-5 py-2.5 text-sm text-foreground"
          >
            View all lots
          </Link>
        }
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lots.map((lot) => (
            <CommunityCard key={lot.slug} lot={lot} />
          ))}
        </div>
      </section>
      <AssociationsStrip />
      <SiteCtaBand />
    </>
  );
}
