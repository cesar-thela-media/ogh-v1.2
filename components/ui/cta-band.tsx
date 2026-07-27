import Link from "next/link";
import { site } from "@/lib/content/site";

export function CtaBand({
  title = "Call Us Today",
  body,
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section
      className="relative overflow-hidden text-[var(--color-secondary)]"
      style={{
        background:
          "linear-gradient(180deg, #0E2A47 0%, #1B3D52 60%, #2C5F7C 100%)",
      }}
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-20 md:py-24">
        <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
          {site.serviceLine}
        </p>
        <h2 className="mt-4 font-display text-3xl md:text-5xl leading-tight max-w-2xl">
          {title}{" "}
          <a
            href={site.phoneHref}
            className="text-[var(--color-accent)] hover:text-[var(--color-sand-warm)] transition-colors"
          >
            {site.phone}
          </a>
        </h2>
        {body ? (
          <p className="mt-4 max-w-xl text-[var(--color-secondary)]/80">
            {body}
          </p>
        ) : (
          <p className="mt-4 max-w-xl text-[var(--color-secondary)]/80">
            Ocean Glory Homes is a locally owned custom home builder serving{" "}
            {site.serviceAreas.join(", ")}, Texas.
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-[var(--color-accent)] px-7 py-4 text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:bg-[var(--color-sand-warm)] transition-colors"
          >
            Contact Us →
          </Link>
          <a
            href={site.phoneHref}
            className="text-sm uppercase tracking-[0.22em] text-[var(--color-secondary)] hover:text-[var(--color-accent)] transition-colors self-center"
          >
            Or call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
