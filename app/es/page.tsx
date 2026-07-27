import { PageHero } from "@/components/ui/page-hero";
import { ContactForm } from "@/components/ui/contact-form";
import { esCopy, site } from "@/lib/content/site";

export const metadata = {
  title: `Constructor de Casas | ${site.name}`,
  description: esCopy.intro.slice(0, 160),
};

export default function SpanishHomePage() {
  return (
    <main className="bg-[var(--color-secondary)]" lang="es">
      <PageHero
        eyebrow="Corpus Christi · Rockport · Portland"
        title={esCopy.title}
        body={esCopy.intro}
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Español" },
        ]}
        actions={
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-3 bg-[var(--color-primary)] px-7 py-4 text-sm uppercase tracking-[0.22em] text-[var(--color-secondary)] hover:bg-[var(--color-ocean)] transition-colors"
          >
            Llamar {site.phone}
          </a>
        }
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: esCopy.flexibilityTitle,
              body: esCopy.flexibilityBody,
              tone: "bg-[var(--color-primary)] text-[var(--color-secondary)]",
            },
            {
              title: esCopy.qualityTitle,
              body: esCopy.qualityBody,
              tone: "bg-[var(--color-sand-warm)] text-[var(--color-primary)]",
            },
            {
              title: esCopy.satisfactionTitle,
              body: esCopy.satisfactionBody,
              tone: "bg-[var(--color-ocean)] text-[var(--color-secondary)]",
            },
          ].map((card) => (
            <article
              key={card.title}
              className={`${card.tone} p-8 min-h-[280px] flex flex-col`}
            >
              <h2 className="font-display text-2xl">{card.title}</h2>
              <p className="mt-4 text-sm leading-relaxed opacity-85">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-sand-50)] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
              {esCopy.speakSpanish}
            </p>
            <h2 className="mt-3 font-display text-3xl text-[var(--color-primary)]">
              Esperamos saber de usted pronto
            </h2>
            <p className="mt-4 text-[var(--color-ink)]/75 leading-relaxed">
              {esCopy.formIntro}
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm labels={esCopy.fields} source="es-contact" />
          </div>
        </div>
      </section>
    </main>
  );
}
