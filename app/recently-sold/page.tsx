import { PageHero } from "@/components/ui/page-hero";
import { PropertyCard } from "@/components/ui/property-card";
import { CtaBand } from "@/components/ui/cta-band";
import { getHomesByStatus } from "@/lib/content/homes";
import { recentlySoldCopy, site } from "@/lib/content/site";

export const metadata = {
  title: `Recently Sold | ${site.name}`,
  description: recentlySoldCopy.body,
};

export default function RecentlySoldPage() {
  const sold = getHomesByStatus("sold");

  return (
    <main className="bg-[var(--color-secondary)]">
      <PageHero
        eyebrow="Completed · Coastal Bend"
        title={recentlySoldCopy.title}
        body={recentlySoldCopy.body}
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Recently Sold" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16 md:py-20">
        <div className="mb-10 flex items-end justify-between">
          <p className="text-sm text-[var(--color-driftwood)]">
            {sold.length} sold homes
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sold.map((home) => (
            <PropertyCard key={home.slug} home={home} compact />
          ))}
        </div>
      </section>

      <CtaBand title="Build the next one with us" />
    </main>
  );
}
