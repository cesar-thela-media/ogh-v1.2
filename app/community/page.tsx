import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { CtaBand } from "@/components/ui/cta-band";
import {
  BBBBadge,
  NAHBBadge,
  TABadge,
  CBHBABadge,
} from "@/components/landmarks/badges";
import { communityCopy, site } from "@/lib/content/site";

export const metadata = {
  title: `Community & Awards | ${site.name}`,
  description: communityCopy.intro,
};

export default function CommunityPage() {
  return (
    <main className="bg-[var(--color-secondary)]">
      <PageHero
        eyebrow="Coastal Bend"
        title={communityCopy.title}
        body={communityCopy.intro}
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Community" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-lg text-[var(--color-ink)]/80 leading-relaxed">
              {communityCopy.body}
            </p>
          </div>
          <aside className="lg:col-span-5">
            <div className="bg-[var(--color-sand-50)] border border-[var(--color-driftwood)]/20 p-8">
              <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-driftwood)]">
                We live here too
              </p>
              <p className="mt-4 font-display text-2xl text-[var(--color-primary)]">
                Building more than homes — strengthening the places our clients
                call home.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)]"
              >
                About Ocean Glory →
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-[var(--color-sand-warm)] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-driftwood)]">
            Recognition
          </p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl text-[var(--color-primary)]">
            {communityCopy.awardsTitle}
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--color-ink)]/75 leading-relaxed">
            {communityCopy.awardsBody}
          </p>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { Component: BBBBadge, label: "A+ BBB" },
              { Component: NAHBBadge, label: "NAHB Member" },
              { Component: TABadge, label: "Texas Assn. of Builders" },
              { Component: CBHBABadge, label: "Coastal Bend HBA" },
            ].map(({ Component, label }) => (
              <div
                key={label}
                className="bg-[var(--color-secondary)] border border-[var(--color-driftwood)]/15 p-6 flex flex-col items-center gap-3 text-center"
              >
                <Component size={40} className="h-16 w-auto" />
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-driftwood)]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
