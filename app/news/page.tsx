import PageHeader from "@/components/site/page-header";
import SiteCtaBand from "@/components/site/cta-band";
import { Card, CardContent } from "@/components/ui/card";
import { newsPage } from "@/lib/content/live-pages";
import { site } from "@/lib/content/site";

export const metadata = {
  title: `News | ${site.name}`,
  description: newsPage.intro,
};

/** blog-04 style grid */
export default function NewsPage() {
  return (
    <>
      <PageHeader
        tone="navy"
        eyebrow="Updates"
        title={newsPage.title}
        body="Housing, neighborhoods, and building on the Coastal Bend."
        crumbs={[{ href: "/", label: "Home" }, { label: "News" }]}
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {newsPage.items.map((item) => (
            <Card
              key={item.id}
              className="overflow-hidden rounded-2xl border p-0 transition hover:shadow-md"
            >
              {item.image ? (
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt=""
                    className="absolute inset-0 size-full max-h-none max-w-none object-cover object-center"
                    loading="lazy"
                  />
                </div>
              ) : null}
              <CardContent className="flex flex-col gap-2 p-5">
                {item.date ? (
                  <p className="text-xs text-muted-foreground">{item.date}</p>
                ) : null}
                <h2 className="font-display text-lg leading-snug">
                  {item.title}
                </h2>
                <p className="text-sm text-muted-foreground">{item.excerpt}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <SiteCtaBand />
    </>
  );
}
