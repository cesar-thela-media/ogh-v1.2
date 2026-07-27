import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { portfolioCopy, site } from "@/lib/content/site";

const categoryTone: Record<string, string> = {
  Exteriors: "bg-[var(--color-primary)] text-[var(--color-secondary)]",
  Kitchens: "bg-[var(--color-sand-warm)] text-[var(--color-primary)]",
  Bathrooms: "bg-[var(--color-ocean)] text-[var(--color-secondary)]",
  "Living Spaces": "bg-[var(--color-sand-50)] text-[var(--color-primary)] border border-[var(--color-driftwood)]/20",
  Features: "bg-[var(--color-driftwood)] text-[var(--color-secondary)]",
  Foyers: "bg-[var(--color-primary)] text-[var(--color-secondary)]",
  "Dining Spaces": "bg-[var(--color-sand-warm)] text-[var(--color-primary)]",
};

export const metadata = {
  title: `Portfolio | ${site.name}`,
  description: `${portfolioCopy.title} — ${portfolioCopy.subtitle}`,
};

export default function PortfolioPage() {
  return (
    <main className="bg-[var(--color-secondary)]">
      <PageHero
        eyebrow="Craft · Detail · Coastal living"
        title={portfolioCopy.title}
        body={portfolioCopy.subtitle}
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Portfolio" },
        ]}
        actions={
          <Link
            href="/for-sale"
            className="inline-flex items-center gap-3 bg-[var(--color-primary)] px-7 py-4 text-sm uppercase tracking-[0.22em] text-[var(--color-secondary)] hover:bg-[var(--color-ocean)] transition-colors"
          >
            See homes for sale →
          </Link>
        }
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16 md:py-20">
        <p className="max-w-2xl text-[var(--color-ink)]/75 leading-relaxed mb-12">
          From exteriors shaped for salty air to kitchens and baths finished to
          the last knob — this is the attention to detail that goes into every
          Ocean Glory home. Photography gallery slots will hold full project
          media; categories match the live portfolio structure.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioCopy.categories.map((cat, i) => (
            <article
              key={cat}
              className={`${categoryTone[cat] || categoryTone.Exteriors} min-h-[220px] p-8 flex flex-col justify-between ${
                i === 0 ? "sm:col-span-2 sm:min-h-[280px]" : ""
              }`}
            >
              <p className="text-xs uppercase tracking-[0.28em] opacity-70">
                Gallery
              </p>
              <div>
                <h2 className="font-display text-2xl md:text-3xl">{cat}</h2>
                <p className="mt-2 text-sm opacity-75">
                  Custom {cat.toLowerCase()} from Ocean Glory Homes projects
                  across Rockport and the Coastal Bend.
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-10 text-sm text-[var(--color-driftwood)]">
          Want the full walkthrough?{" "}
          <Link href="/contact" className="text-[var(--color-accent)] underline">
            Schedule a visit
          </Link>{" "}
          or browse{" "}
          <Link href="/homes" className="text-[var(--color-accent)] underline">
            completed and available homes
          </Link>
          .
        </p>
      </section>

      <CtaBand title="See it in person" />
    </main>
  );
}
