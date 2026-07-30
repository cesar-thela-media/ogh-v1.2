import PageHeader from "@/components/site/page-header";
import SiteCtaBand from "@/components/site/cta-band";
import { media } from "@/lib/content/media";
import { portfolioPage } from "@/lib/content/live-pages";
import { site } from "@/lib/content/site";
import Link from "next/link";

export const metadata = {
  title: `Portfolio | ${site.name}`,
  description: `${portfolioPage.title}. ${portfolioPage.subtitle}`,
};

/**
 * portfolio-05 + gallery-03 cues: category chips + masonry-ish photo grid.
 * Real OGH photography only.
 */
export default function PortfolioPage() {
  const images = media.portfolio;

  return (
    <>
      <PageHeader
        tone="navy"
        title={portfolioPage.title}
        body={portfolioPage.subtitle}
        crumbs={[{ href: "/", label: "Home" }, { label: "Portfolio" }]}
        actions={
          <Link
            href="/for-sale"
            className="rounded-full bg-background px-5 py-2.5 text-sm text-foreground hover:bg-background/90"
          >
            See homes for sale
          </Link>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:px-12">
        <div className="mb-8 flex flex-wrap gap-2">
          {portfolioPage.categories.map((c) => (
            <span
              key={c}
              className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground"
            >
              {c}
            </span>
          ))}
        </div>

        <div className="columns-1 gap-3 sm:columns-2 lg:columns-3">
          {images.map((src, i) => (
            <div
              key={src}
              className="mb-3 break-inside-avoid overflow-hidden rounded-xl bg-muted"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`Ocean Glory Homes portfolio ${i + 1}`}
                className="w-full max-w-none object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>
      <SiteCtaBand />
    </>
  );
}
