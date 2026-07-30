import PageHeader from "@/components/site/page-header";
import FaqBlock from "@/components/site/faq-block";
import SiteCtaBand from "@/components/site/cta-band";
import AboutSection from "@/components/site/about-section";
import BuildTimeline from "@/components/site/build-timeline";
import { aboutCopy, site } from "@/lib/content/site";
import Link from "next/link";

export const metadata = {
  title: `About | ${site.name}`,
  description: aboutCopy.intro[0],
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        tone="navy"
        title={aboutCopy.title}
        body={aboutCopy.intro[0]}
        crumbs={[{ href: "/", label: "Home" }, { label: "About" }]}
        actions={
          <>
            <a
              href={site.phoneHref}
              className="rounded-full bg-background px-5 py-2.5 text-sm text-foreground"
            >
              Call {site.phone}
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-primary-foreground/35 px-5 py-2.5 text-sm text-primary-foreground"
            >
              Contact
            </Link>
          </>
        }
      />

      <AboutSection />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="font-display text-2xl">{aboutCopy.lotTitle}</h2>
            <p className="mt-3 text-muted-foreground">{aboutCopy.lotBody}</p>
            <Link
              href="/lots"
              className="mt-4 inline-block text-sm text-primary hover:underline"
            >
              Available lots →
            </Link>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="font-display text-2xl">{aboutCopy.qualityTitle}</h2>
            <p className="mt-3 text-muted-foreground">
              {aboutCopy.qualityBody}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-secondary/50 p-6 sm:p-8 md:col-span-2">
            <h2 className="font-display text-2xl">
              {aboutCopy.satisfactionTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-muted-foreground">
              {aboutCopy.satisfactionBody}
            </p>
            <Link
              href="/portfolio"
              className="mt-4 inline-block text-sm text-primary hover:underline"
            >
              View portfolio →
            </Link>
          </div>
        </div>
      </section>

      <BuildTimeline />
      <FaqBlock />
      <SiteCtaBand title={aboutCopy.readyTitle} body={aboutCopy.readyBody} />
    </>
  );
}
