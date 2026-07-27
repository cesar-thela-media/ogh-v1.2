import { PageHero } from "@/components/ui/page-hero";
import { ContactForm } from "@/components/ui/contact-form";
import { contactCopy, site } from "@/lib/content/site";

export const metadata = {
  title: `Contact | ${site.name}`,
  description: contactCopy.body,
};

export default function ContactPage() {
  return (
    <main className="bg-[var(--color-secondary)] min-h-screen">
      <PageHero
        eyebrow="Get in touch"
        title={contactCopy.title}
        body={contactCopy.body}
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Contact" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ContactForm labels={contactCopy.fields} source="contact" />
          </div>
          <aside className="lg:col-span-5 lg:col-start-8">
            <div className="bg-[var(--color-primary)] text-[var(--color-secondary)] p-8 md:p-10">
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
                Prefer to call?
              </p>
              <a
                href={site.phoneHref}
                className="mt-4 block font-display text-3xl text-[var(--color-secondary)] hover:text-[var(--color-accent)] transition-colors"
              >
                {site.phone}
              </a>
              <p className="mt-6 text-sm text-[var(--color-secondary)]/75 leading-relaxed">
                Locally owned custom home builder serving {site.serviceLine}.
                Whether you want a tour, a lot conversation, or a full custom
                build — we&rsquo;re ready when you are.
              </p>
              <ul className="mt-8 space-y-2 text-sm text-[var(--color-secondary)]/70">
                {site.associations.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
