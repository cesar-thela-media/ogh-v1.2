import PageHeader from "@/components/site/page-header";
import SiteCtaBand from "@/components/site/cta-band";
import AssociationsStrip from "@/components/site/associations-strip";
import CommunitiesSection from "@/components/site/communities";
import { communityCopy, site } from "@/lib/content/site";
import { media } from "@/lib/content/media";
import Link from "next/link";

export const metadata = {
  title: `Community | ${site.name}`,
  description: communityCopy.intro,
};

export default function CommunityPage() {
  return (
    <>
      <PageHeader
        tone="navy"
        eyebrow="Coastal Bend"
        title={communityCopy.title}
        body={communityCopy.intro}
        crumbs={[{ href: "/", label: "Home" }, { label: "Community" }]}
        actions={
          <Link
            href="/about"
            className="rounded-full bg-background px-5 py-2.5 text-sm text-foreground"
          >
            About Ocean Glory
          </Link>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:px-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-lg leading-relaxed text-muted-foreground">
              {communityCopy.body}
            </p>
            <div className="mt-8 rounded-2xl border border-border bg-[var(--color-sand-50)] p-6 sm:p-8">
              <p className="text-xs tracking-[0.18em] text-[var(--color-driftwood)] uppercase">
                We live here too
              </p>
              <p className="mt-3 font-display text-2xl text-primary">
                Building more than homes. Strengthening the places clients call
                home.
              </p>
              <Link
                href="/reviews"
                className="mt-5 inline-block text-sm text-primary hover:underline"
              >
                Read homeowner reviews →
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted lg:col-span-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={media.hero.local}
              alt=""
              className="absolute inset-0 size-full max-h-none max-w-none object-cover"
            />
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-border bg-card p-8 sm:p-10">
          <h2 className="font-display text-2xl text-primary sm:text-3xl">
            {communityCopy.awardsTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            {communityCopy.awardsBody}
          </p>
        </div>
      </section>

      <CommunitiesSection />
      <AssociationsStrip />
      <SiteCtaBand />
    </>
  );
}
