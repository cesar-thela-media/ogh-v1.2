import { PageHero } from "@/components/ui/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { reviews, reviewsPageCopy } from "@/lib/content/reviews";
import { site } from "@/lib/content/site";

export const metadata = {
  title: `Reviews | ${site.name}`,
  description: reviewsPageCopy.intro,
};

export default function ReviewsPage() {
  return (
    <main className="bg-[var(--color-secondary)]">
      <PageHero
        eyebrow="Homeowners · Coastal Bend"
        title={reviewsPageCopy.title}
        body={reviewsPageCopy.intro}
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Reviews" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {reviews.map((r, i) => (
            <article
              key={r.id}
              className={`p-8 md:p-10 flex flex-col justify-between min-h-[280px] ${
                i % 4 === 0
                  ? "bg-[var(--color-primary)] text-[var(--color-secondary)]"
                  : i % 4 === 1
                    ? "bg-[var(--color-sand-50)] text-[var(--color-primary)] border border-[var(--color-driftwood)]/20"
                    : i % 4 === 2
                      ? "bg-[var(--color-sand-warm)] text-[var(--color-primary)]"
                      : "bg-[var(--color-ocean)] text-[var(--color-secondary)]"
              }`}
            >
              {r.title ? (
                <p
                  className={`text-xs uppercase tracking-[0.28em] ${
                    i % 4 === 0 || i % 4 === 3
                      ? "text-[var(--color-accent)]"
                      : "text-[var(--color-driftwood)]"
                  }`}
                >
                  {r.title}
                </p>
              ) : null}
              <blockquote className="mt-3 font-display text-lg md:text-xl leading-snug">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <footer className="mt-8 pt-4 border-t border-current/15">
                <p className="text-sm font-medium">{r.name}</p>
                {r.date ? (
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] opacity-60">
                    {r.date}
                  </p>
                ) : null}
              </footer>
            </article>
          ))}
        </div>
      </section>

      <CtaBand title="Ready to write your own story?" />
    </main>
  );
}
