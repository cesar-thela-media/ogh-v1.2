import Link from "next/link";
import { getFeaturedReviews } from "@/lib/content/reviews";
import { homeCopy, site } from "@/lib/content/site";

export function CoastalLivingSection() {
  const review = getFeaturedReviews(1)[0];

  return (
    <>
      <section
        aria-labelledby="reviews-teaser-heading"
        className="bg-[var(--color-sand-50)] py-20 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
            <div className="md:col-span-5">
              <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-driftwood)]">
                Homeowner reviews
              </p>
              <h2
                id="reviews-teaser-heading"
                className="mt-3 font-display text-3xl md:text-4xl text-[var(--color-primary)]"
              >
                Don&rsquo;t take our word for it.
              </h2>
              <Link
                href="/reviews"
                className="mt-6 inline-flex text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)] border-b border-[var(--color-primary)]/30 pb-0.5"
              >
                More homeowner reviews →
              </Link>
            </div>
            {review ? (
              <blockquote className="md:col-span-7 bg-[var(--color-primary)] text-[var(--color-secondary)] p-8 md:p-10">
                {review.title ? (
                  <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
                    {review.title}
                  </p>
                ) : null}
                <p className="mt-3 font-display text-xl md:text-2xl leading-snug">
                  &ldquo;{review.quote.slice(0, 220)}
                  {review.quote.length > 220 ? "…" : ""}&rdquo;
                </p>
                <footer className="mt-6 text-sm text-[var(--color-secondary)]/70">
                  — {review.name}
                </footer>
              </blockquote>
            ) : null}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="coastal-heading"
        className="relative overflow-hidden text-[var(--color-secondary)]"
        style={{
          background:
            "linear-gradient(180deg, #0E2A47 0%, #1B3D52 60%, #2C5F7C 100%)",
        }}
      >
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-28 md:py-40 min-h-[420px] flex items-end">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
              {homeCopy.coastalTitle}
            </p>
            <h2
              id="coastal-heading"
              className="mt-4 font-display text-4xl md:text-6xl leading-[1.05]"
            >
              {homeCopy.ctaCall} at{" "}
              <a
                href={site.phoneHref}
                className="text-[var(--color-accent)] hover:text-[var(--color-sand-warm)] transition-colors"
              >
                {site.phone}
              </a>
            </h2>
            <p className="mt-5 max-w-xl text-base md:text-lg text-[var(--color-secondary)]/85">
              {homeCopy.coastalBody}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-[var(--color-accent)] px-7 py-4 text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:bg-[var(--color-sand-warm)] transition-colors"
              >
                Contact Us
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/es"
                className="text-sm uppercase tracking-[0.22em] text-[var(--color-secondary)] hover:text-[var(--color-accent)] transition-colors"
              >
                ¿Hablas español?
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
