import PageHeader from "@/components/site/page-header";
import SiteCtaBand from "@/components/site/cta-band";
import { Card, CardContent } from "@/components/ui/card";
import {
  reviewInitials,
  reviews,
  reviewsPageCopy,
} from "@/lib/content/reviews";
import { site } from "@/lib/content/site";

export const metadata = {
  title: `Reviews | ${site.name}`,
  description: reviewsPageCopy.intro,
};

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        tone="navy"
        eyebrow="Google reviews"
        title={reviewsPageCopy.title}
        body={reviewsPageCopy.intro}
        crumbs={[{ href: "/", label: "Home" }, { label: "Reviews" }]}
        actions={
          <a
            href={site.phoneHref}
            className="rounded-full bg-background px-5 py-2.5 text-sm text-foreground"
          >
            Call {site.phone}
          </a>
        }
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-5 md:grid-cols-2">
          {reviews.map((r) => (
            <Card
              key={r.id}
              className="rounded-2xl border bg-card shadow-sm transition hover:shadow-md"
            >
              <CardContent className="flex h-full flex-col gap-4 p-6 sm:p-7">
                {r.title ? (
                  <p className="text-sm text-accent">{r.title}</p>
                ) : null}
                <p className="text-base leading-relaxed text-foreground">
                  “{r.quote}”
                </p>
                <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
                  {r.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={r.avatar}
                      alt={`${r.name} profile photo`}
                      width={44}
                      height={44}
                      className="size-11 shrink-0 rounded-full object-cover ring-1 ring-border"
                    />
                  ) : (
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground ring-1 ring-border">
                      {reviewInitials(r.name)}
                    </span>
                  )}
                  <div className="min-w-0 text-sm">
                    <p className="font-medium text-foreground">{r.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {[r.source === "google" ? "Google review" : null, r.date]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <SiteCtaBand />
    </>
  );
}
