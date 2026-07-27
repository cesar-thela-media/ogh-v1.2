import {
  BBBBadge,
  NAHBBadge,
  TABadge,
  CBHBABadge,
} from "@/components/landmarks/badges";
import { site } from "@/lib/content/site";

export function CertificationsSection() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="bg-[var(--color-sand-50)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-driftwood)]">
              Certifications &amp; Trust
            </p>
            <h2
              id="trust-heading"
              className="mt-3 font-display text-3xl md:text-4xl text-[var(--color-primary)] leading-tight"
            >
              Memberships that match our standard of work.
            </h2>
            <p className="mt-4 max-w-xl text-[var(--color-ink)]/75">
              We&rsquo;re proud members of the{" "}
              {site.associations.slice(0, 3).join(", ")}, and carry an{" "}
              {site.associations[3]}. These aren&rsquo;t decals — they require
              continuing education, code compliance, and a peer-reviewed
              complaint record.
            </p>
            <p className="mt-3 text-sm text-[var(--color-driftwood)]">
              Fully insured local builder · Serving {site.serviceLine}
            </p>
          </div>

          <div
            className="md:col-span-5 flex items-end justify-start gap-3 md:gap-4 md:justify-end"
            aria-label="Builder association badges"
          >
            <div className="flex flex-col items-center gap-2">
              <BBBBadge size={48} className="h-24 w-auto" />
              <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-driftwood)]">
                BBB
              </span>
            </div>
            <div className="flex flex-col items-center gap-2 pb-2">
              <NAHBBadge size={36} className="h-20 w-auto" />
              <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-driftwood)]">
                NAHB
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <TABadge size={32} className="h-18 w-auto" />
              <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-driftwood)]">
                TAB
              </span>
            </div>
            <div className="flex flex-col items-center gap-2 pb-2">
              <CBHBABadge size={28} className="h-16 w-auto" />
              <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-driftwood)]">
                CBHBA
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
