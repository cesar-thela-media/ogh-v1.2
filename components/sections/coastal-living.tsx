import Link from "next/link";

/**
 * Full-width "Coastal Bend Living" band. Text positioned BOTTOM-LEFT
 * (not centered) with a secondary CTA. Background uses an ocean-to-deep
 * gradient with subtle wave shapes.
 */
export function CoastalLivingSection() {
  return (
    <section
      aria-labelledby="coastal-heading"
      className="relative overflow-hidden text-[var(--color-secondary)]"
      style={{
        background:
          "linear-gradient(180deg, #0E2A47 0%, #1B3D52 60%, #2C5F7C 100%)",
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 480"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-70"
      >
        {/* horizon line */}
        <line
          x1="0"
          y1="240"
          x2="1440"
          y2="240"
          stroke="#B08D57"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        {/* sun */}
        <circle cx="1180" cy="160" r="60" fill="#B08D57" opacity="0.45" />
        <circle
          cx="1180"
          cy="160"
          r="90"
          fill="none"
          stroke="#B08D57"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        {/* horizon water */}
        <path
          d="M0 260 C 200 230, 400 290, 600 260 S 1000 230, 1200 260 S 1440 290, 1440 260 L 1440 480 L 0 480 Z"
          fill="#1B3D52"
          opacity="0.55"
        />
        <path
          d="M0 320 C 180 290, 360 350, 540 320 S 900 290, 1080 320 S 1440 350, 1440 320 L 1440 480 L 0 480 Z"
          fill="#2C5F7C"
          opacity="0.7"
        />
        {/* foreground sand */}
        <path
          d="M0 400 C 240 370, 480 430, 720 400 S 1200 370, 1440 400 L 1440 480 L 0 480 Z"
          fill="#E8DCC4"
          opacity="0.18"
        />
        {/* pelican-ish marks */}
        <path
          d="M260 180 q 12 -10 24 0 M 272 175 q 12 -10 24 0"
          fill="none"
          stroke="#FAF7F2"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M520 130 q 10 -8 20 0 M 530 126 q 10 -8 20 0"
          fill="none"
          stroke="#FAF7F2"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-28 md:py-40 min-h-[480px] flex items-end">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
            Coastal Bend Living
          </p>
          <h2
            id="coastal-heading"
            className="mt-4 font-display text-4xl md:text-6xl leading-[1.05]"
          >
            Coastal Bend mornings,
            <br />
            Rockport evenings.
          </h2>
          <p className="mt-5 max-w-xl text-base md:text-lg text-[var(--color-secondary)]/85">
            Long pier sunrises, an oyster bar by lunch, a porch by
            sundown. Build where the rest of the year feels like
            vacation.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-[var(--color-accent)] px-7 py-4 text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:bg-[var(--color-sand-warm)] transition-colors"
            >
              Contact Us
              <span aria-hidden="true">→</span>
            </Link>
            <a
              href="tel:+13617658888"
              className="text-sm uppercase tracking-[0.22em] text-[var(--color-secondary)] hover:text-[var(--color-accent)] transition-colors"
            >
              Or call (361) 765-8888
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
