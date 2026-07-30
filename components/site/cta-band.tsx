"use client";

import { media } from "@/lib/content/media";
import { site } from "@/lib/content/site";
import { cn } from "@/lib/utils";
import Link from "next/link";

/**
 * cta-02 structure: inset rounded media panel + credential strip.
 * Brass strip is static (associations) - no auto-scrolling marquee.
 */
export default function SiteCtaBand({
  title = "Call Us Today",
  body = "Homebuyers and custom home clients across Corpus Christi, Rockport, and Portland - we’d love to build your next chapter.",
}: {
  title?: string;
  body?: string;
}) {
  const strip = [
    `(361) 765-8888`,
    ...site.associations,
    site.serviceLine,
    "Custom homes | We can build on your lot",
  ];

  return (
    <section className="bg-[var(--color-sand-50)] py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="overflow-hidden rounded-t-2xl">
          <div className="relative flex min-h-[18rem] items-center justify-center overflow-hidden sm:min-h-[24rem] md:min-h-[26rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={media.cta.src}
              alt=""
              className="absolute inset-0 size-full max-h-none max-w-none object-cover object-center"
            />
            <div className="absolute inset-0 bg-primary/72" />
            <div className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-4 px-4 py-12 text-center sm:gap-6 sm:px-10 sm:py-16">
              <h2 className="font-display text-2xl text-primary-foreground sm:text-4xl md:text-5xl">
                {title}
              </h2>
              <a
                href={site.phoneHref}
                className="font-display text-xl text-accent transition hover:text-primary-foreground sm:text-3xl"
              >
                {site.phone}
              </a>
              <p className="max-w-md text-sm text-primary-foreground/85 sm:text-[15px]">
                {body}
              </p>
              <div className="flex w-full max-w-sm flex-col gap-2.5 sm:max-w-none sm:flex-row sm:justify-center">
                <a
                  href={site.phoneHref}
                  className="inline-flex h-11 w-full items-center justify-center rounded-full bg-background px-7 text-sm text-primary transition hover:bg-background/90 sm:w-auto"
                >
                  Call now
                </a>
                <Link
                  href="/contact"
                  className="inline-flex h-11 w-full items-center justify-center rounded-full border border-primary-foreground/50 px-7 text-sm text-primary-foreground transition hover:bg-primary-foreground/10 sm:w-auto"
                >
                  Contact form
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-b-2xl bg-accent px-3 py-3 sm:px-4 sm:py-3.5">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center text-xs text-primary sm:gap-x-6 sm:text-sm">
            {strip.map((item, i) => (
              <span
                key={item}
                className={cn(
                  "inline-flex max-w-full items-center gap-3 sm:gap-6",
                  i > 2 && "hidden sm:inline-flex",
                )}
              >
                {i > 0 ? (
                  <span className="hidden h-px w-4 shrink-0 bg-primary/30 sm:inline-block sm:w-6" />
                ) : null}
                <span className="text-balance font-medium sm:whitespace-nowrap">
                  {item}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
