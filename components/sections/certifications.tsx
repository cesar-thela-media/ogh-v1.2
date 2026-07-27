import {
  BBBBadge,
  NAHBBadge,
  TABadge,
  CBHBABadge,
} from "@/components/landmarks/badges";

/**
 * Certifications & Trust strip. Mirrors the four footer badges at
 * varying sizes (BBB larger than the others) so the footer feels
 * like a continuation rather than a separate idea. Trust statement
 * left-aligned (NOT centered).
 */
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
              Four memberships. One standard of work.
            </h2>
            <p className="mt-4 max-w-xl text-[var(--color-ink)]/75">
              Ocean Glory Homes is BBB-accredited, an NAHB member, and a
              member of both the Texas Association of Builders and the
              Coastal Bend Home Builders Association. These aren&rsquo;t
              decals &mdash; they require continuing education, code
              compliance, and a peer-reviewed complaint record.
            </p>
            <p className="mt-3 text-sm text-[var(--color-driftwood)]">
              Licensed Texas Builder · Windstorm-certified · Insured &
              bonded
            </p>
          </div>

          <div
            className="md:col-span-5 flex items-end justify-start gap-3 md:gap-4 md:justify-end"
            aria-label="Builder association badges"
          >
            {/* Varying sizes — BBB largest, others stepped down */}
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
