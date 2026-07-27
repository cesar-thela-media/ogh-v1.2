import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import { aboutCopy, faqs, site } from "@/lib/content/site";

export const metadata = {
  title: `About Us | ${site.name}`,
  description: aboutCopy.intro[0],
};

export default function AboutPage() {
  return (
    <main className="bg-[var(--color-secondary)]">
      <PageHero
        eyebrow="Family-owned · Coastal Bend"
        title={aboutCopy.title}
        body={aboutCopy.intro[0]}
        crumbs={[
          { href: "/", label: "Home" },
          { label: "About" },
        ]}
        actions={
          <>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-3 bg-[var(--color-primary)] px-7 py-4 text-sm uppercase tracking-[0.22em] text-[var(--color-secondary)] hover:bg-[var(--color-ocean)] transition-colors"
            >
              Call {site.phone}
            </a>
            <Link
              href="/contact"
              className="text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)] self-center"
            >
              Contact us online →
            </Link>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6 text-[var(--color-ink)]/80 leading-relaxed">
            {aboutCopy.intro.map((p) => (
              <p key={p.slice(0, 40)} className="text-lg">
                {p}
              </p>
            ))}
            <p className="font-display text-xl text-[var(--color-primary)] italic">
              {aboutCopy.qualityLine}
            </p>
          </div>
          <aside className="lg:col-span-5">
            <div className="bg-[var(--color-sand-50)] border border-[var(--color-driftwood)]/20 p-8">
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-driftwood)]">
                Memberships & trust
              </p>
              <ul className="mt-6 space-y-3">
                {site.associations.map((a) => (
                  <li
                    key={a}
                    className="flex gap-3 text-sm text-[var(--color-primary)] border-b border-[var(--color-driftwood)]/15 pb-3"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs uppercase tracking-[0.22em] text-[var(--color-driftwood)]">
                Serving {site.serviceLine}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-[var(--color-sand-warm)] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h2 className="font-display text-3xl text-[var(--color-primary)]">
              {aboutCopy.lotTitle}
            </h2>
            <p className="mt-4 text-[var(--color-ink)]/80 leading-relaxed">
              {aboutCopy.lotBody}
            </p>
            <Link
              href="/lots"
              className="mt-6 inline-flex text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)] border-b border-[var(--color-primary)]/30 pb-0.5"
            >
              View available lots →
            </Link>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="font-display text-2xl text-[var(--color-primary)]">
                {aboutCopy.qualityTitle}
              </h3>
              <p className="mt-3 text-sm text-[var(--color-ink)]/80 leading-relaxed">
                {aboutCopy.qualityBody}
              </p>
            </div>
            <div>
              <h3 className="font-display text-2xl text-[var(--color-primary)]">
                {aboutCopy.satisfactionTitle}
              </h3>
              <p className="mt-3 text-sm text-[var(--color-ink)]/80 leading-relaxed">
                {aboutCopy.satisfactionBody}
              </p>
              <Link
                href="/portfolio"
                className="mt-4 inline-flex text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)]"
              >
                Browse portfolio →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16 md:py-20">
        <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
          FAQ
        </p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl text-[var(--color-primary)]">
          Frequently asked questions
        </h2>
        <dl className="mt-12 divide-y divide-[var(--color-driftwood)]/20">
          {faqs.map((item) => (
            <div key={item.q} className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4">
              <dt className="md:col-span-5 font-display text-xl text-[var(--color-primary)]">
                {item.q}
              </dt>
              <dd className="md:col-span-7 text-[var(--color-ink)]/80 leading-relaxed">
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-[var(--color-primary)] text-[var(--color-secondary)] py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="font-display text-3xl md:text-4xl max-w-2xl">
            {aboutCopy.readyTitle}
          </h2>
          <p className="mt-4 max-w-xl text-[var(--color-secondary)]/80">
            {aboutCopy.readyBody}
          </p>
          <div className="mt-8 flex flex-wrap gap-6">
            <Link
              href="/contact"
              className="inline-flex bg-[var(--color-accent)] px-7 py-4 text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:bg-[var(--color-sand-warm)] transition-colors"
            >
              Contact Ocean Glory Homes
            </Link>
            <a
              href={site.phoneHref}
              className="text-sm uppercase tracking-[0.22em] self-center text-[var(--color-accent)]"
            >
              {site.phone}
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
