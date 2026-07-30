import type { Metadata } from "next";
import PageHeader from "@/components/site/page-header";
import SiteCtaBand from "@/components/site/cta-band";
import AssociationsStrip from "@/components/site/associations-strip";
import { ContactForm } from "@/components/ui/contact-form";
import { esCopy, site } from "@/lib/content/site";
import Link from "next/link";

export const metadata: Metadata = {
  title: `Español | ${site.name}`,
  description: esCopy.intro,
};

/** Spanish page: feature cards + contact-04 style form panel */
export default function EsPage() {
  return (
    <>
      <PageHeader
        tone="navy"
        eyebrow="Español"
        title={esCopy.title}
        body={esCopy.intro}
        crumbs={[{ href: "/", label: "Home" }, { label: "Español" }]}
        actions={
          <a
            href={site.phoneHref}
            className="rounded-full bg-background px-5 py-2.5 text-sm text-foreground"
          >
            {site.phone}
          </a>
        }
      />

      <section className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: esCopy.flexibilityTitle,
              body: esCopy.flexibilityBody,
            },
            {
              title: esCopy.qualityTitle,
              body: esCopy.qualityBody,
            },
            {
              title: esCopy.satisfactionTitle,
              body: esCopy.satisfactionBody,
            },
          ].map((block) => (
            <div
              key={block.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7"
            >
              <h2 className="font-display text-xl text-primary">
                {block.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {block.body}
              </p>
            </div>
          ))}
        </div>

        <div className="grid overflow-hidden rounded-2xl border border-border lg:grid-cols-2">
          <div className="bg-primary p-8 text-primary-foreground sm:p-10">
            <h2 className="font-display text-2xl sm:text-3xl">
              {esCopy.speakSpanish}
            </h2>
            <p className="mt-3 text-sm text-primary-foreground/80">
              {esCopy.formIntro}
            </p>
            <a
              href={site.phoneHref}
              className="mt-6 inline-block font-display text-xl text-accent hover:text-primary-foreground"
            >
              {site.phone}
            </a>
            <div className="mt-4">
              <Link
                href="/contact"
                className="text-sm text-primary-foreground/80 hover:text-primary-foreground"
              >
                English contact →
              </Link>
            </div>
          </div>
          <div className="bg-background p-8 sm:p-10">
            <p className="mb-4 font-display text-xl text-foreground">
              Enviar mensaje
            </p>
            <ContactForm labels={esCopy.fields} source="es" />
          </div>
        </div>
      </section>

      <AssociationsStrip />
      <SiteCtaBand
        title="Llámenos hoy"
        body="Constructores locales en Corpus Christi, Rockport y Portland."
      />
    </>
  );
}
