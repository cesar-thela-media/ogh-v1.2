import Link from "next/link";

/**
 * Asymmetric hero. Headline + subhead + CTA stacked left-aligned in
 * the left ~55% of the viewport; coastal visual fills the right ~45%.
 * No text overlay on the image, no centered headline.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[var(--color-secondary)]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 pt-20 pb-24 md:pt-28 md:pb-32 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="font-display text-sm uppercase tracking-[0.32em] text-[var(--color-accent)]">
            Coastal Texas · Est. 1998
          </p>
          <h1
            id="hero-heading"
            className="mt-6 font-display text-5xl leading-[1.05] text-[var(--color-primary)] md:text-6xl lg:text-7xl"
          >
            Homes shaped by the <span className="italic text-[var(--color-ocean)]">tide</span>,
            <br />
            built for the way <span className="whitespace-nowrap">you live</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-[var(--color-ink)]/80">
            Ocean Glory Homes designs and builds custom coastal residences from
            Rockport to Port Aransas. Hurricane-rated envelopes, salty-air
            materials, and the kind of craftsmanship you don&rsquo;t find at the
            tract builders.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/homes"
              className="inline-flex items-center gap-3 bg-[var(--color-primary)] px-7 py-4 text-sm uppercase tracking-[0.22em] text-[var(--color-secondary)] hover:bg-[var(--color-ocean)] transition-colors"
            >
              Browse Homes
              <span aria-hidden="true">→</span>
            </Link>
            <a
              href="tel:+13617658888"
              className="text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors"
            >
              Call (361) 765-8888
            </a>
          </div>
          <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md border-t border-[var(--color-driftwood)]/20 pt-6">
            <div>
              <dt className="text-xs uppercase tracking-[0.22em] text-[var(--color-driftwood)]">
                Years
              </dt>
              <dd className="mt-1 font-display text-2xl text-[var(--color-primary)]">
                25+
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.22em] text-[var(--color-driftwood)]">
                Homes Built
              </dt>
              <dd className="mt-1 font-display text-2xl text-[var(--color-primary)]">
                140
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.22em] text-[var(--color-driftwood)]">
                Miles of Coast
              </dt>
              <dd className="mt-1 font-display text-2xl text-[var(--color-primary)]">
                60
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5 relative">
          <div
            className="relative h-[480px] md:h-[560px] lg:h-[640px] overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, #2C5F7C 0%, #1B3D52 55%, #0E2A47 100%)",
            }}
            aria-hidden="true"
          >
            {/* abstract coastal layers */}
            <div
              className="absolute inset-0 opacity-90"
              style={{
                background:
                  "radial-gradient(ellipse at 30% 20%, rgba(176,141,87,0.55) 0%, transparent 55%), radial-gradient(ellipse at 80% 80%, rgba(232,220,196,0.35) 0%, transparent 60%)",
              }}
            />
            <svg
              viewBox="0 0 400 600"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="heroSea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FAF7F2" stopOpacity="0.0" />
                  <stop offset="100%" stopColor="#FAF7F2" stopOpacity="0.15" />
                </linearGradient>
              </defs>
              <path
                d="M0 380 C 100 340, 200 420, 300 380 S 400 340, 400 360 L 400 600 L 0 600 Z"
                fill="url(#heroSea)"
              />
              <path
                d="M0 440 C 80 410, 180 470, 280 440 S 400 410, 400 430 L 400 600 L 0 600 Z"
                fill="#E8DCC4"
                opacity="0.85"
              />
              <path
                d="M0 480 C 100 460, 200 510, 300 480 S 400 460, 400 480 L 400 600 L 0 600 Z"
                fill="#D4C5A9"
                opacity="0.95"
              />
              {/* horizon line */}
              <line
                x1="0"
                y1="380"
                x2="400"
                y2="380"
                stroke="#B08D57"
                strokeOpacity="0.45"
                strokeWidth="0.8"
              />
              {/* small boat silhouette */}
              <path
                d="M280 372 L 320 372 L 312 380 L 288 380 Z"
                fill="#0E2A47"
                opacity="0.65"
              />
              <line
                x1="300"
                y1="358"
                x2="300"
                y2="372"
                stroke="#0E2A47"
                strokeOpacity="0.65"
                strokeWidth="0.8"
              />
              {/* sun */}
              <circle cx="120" cy="200" r="48" fill="#B08D57" opacity="0.6" />
              <circle
                cx="120"
                cy="200"
                r="68"
                fill="none"
                stroke="#B08D57"
                strokeOpacity="0.25"
                strokeWidth="1"
              />
            </svg>
            <div className="absolute bottom-4 right-4 text-[10px] uppercase tracking-[0.32em] text-[var(--color-secondary)]/70">
              Gulf Coast · Aransas Bay
            </div>
          </div>
          {/* offset caption card */}
          <div className="absolute -bottom-6 -left-6 hidden md:block bg-[var(--color-secondary)] border border-[var(--color-driftwood)]/25 px-6 py-4 max-w-[260px]">
            <p className="font-display text-base text-[var(--color-primary)] leading-snug">
              &ldquo;A house that knows which way the wind blows.&rdquo;
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.28em] text-[var(--color-driftwood)]">
              — Owner, Copano Ridge
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
