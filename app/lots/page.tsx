import { PageHero } from "@/components/ui/page-hero";
import { LotCard } from "@/components/ui/lot-card";
import { CtaBand } from "@/components/ui/cta-band";
import { lots } from "@/lib/content/lots";
import { site } from "@/lib/content/site";

export const metadata = {
  title: `Lots for Sale | ${site.name}`,
  description:
    "Residential lots available in Rockport Country Club, Southwind Harbor, Harbor Oaks, and more. Build your custom Ocean Glory home on the Coastal Bend.",
};

export default function LotsIndexPage() {
  const [featured, ...rest] = lots;

  return (
    <main className="bg-[var(--color-secondary)]">
      <PageHero
        eyebrow="Build on our lots — or yours"
        title="Lots for sale"
        body="Large lots and canal homesites across Rockport’s most desirable communities. Design a custom floor plan with Ocean Glory Homes, or choose a spec home already under construction."
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Lots" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16 md:py-20">
        {featured ? (
          <div className="mb-8">
            <LotCard lot={featured} featured />
          </div>
        ) : null}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {rest.map((lot) => (
            <LotCard key={lot.slug} lot={lot} />
          ))}
        </div>
      </section>

      <CtaBand
        title="Own land already?"
        body="We'll build on your lot throughout Corpus Christi, Rockport, Portland, and the greater Coastal Bend. Call us to discuss what's possible."
      />
    </main>
  );
}
