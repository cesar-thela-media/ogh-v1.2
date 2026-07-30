"use client";

import { site } from "@/lib/content/site";

/**
 * logo-cloud-06 idea, builder version:
 * quiet static credentials row (no auto-scroll marquee).
 */
export default function AssociationsStrip() {
  return (
    <section className="border-y border-border bg-background py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <p className="text-center text-xs tracking-[0.2em] text-[var(--color-driftwood)] uppercase">
          Memberships & credentials
        </p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-10 sm:gap-y-4">
          {site.associations.map((a) => (
            <li
              key={a}
              className="max-w-full px-1 text-center font-display text-sm text-primary sm:text-base"
            >
              {a}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-center text-sm text-muted-foreground">
          {site.serviceLine}
        </p>
      </div>
    </section>
  );
}
