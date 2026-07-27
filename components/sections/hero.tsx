import Image from "next/image";
import Link from "next/link";
import { homeCopy, site } from "@/lib/content/site";

/**
 * Squarespace-inspired full-bleed hero.
 * Color spectrum locked to SQS marketing language:
 * black / white / soft grays (+ deep forest green accent from their site).
 * Photography-led, light display type, minimal chrome — not OGH brand navy.
 */
const sqs = {
  black: "#000000",
  white: "#FFFFFF",
  mist: "rgba(255,255,255,0.72)",
  muted: "rgba(255,255,255,0.55)",
  line: "rgba(255,255,255,0.22)",
  /** rgb(30, 76, 65) sampled from Squarespace website-design page */
  forest: "#1E4C41",
} as const;

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[100svh] w-full overflow-hidden"
      style={{ backgroundColor: sqs.black, color: sqs.white }}
    >
      {/* Full-bleed photograph */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/heroes/landing-hero.jpg"
          alt="Custom coastal home on the Texas Gulf Coast at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_40%]"
        />
        {/* Soft cinematic scrim — left/bottom readable, right image open */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(90deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.45) 42%, rgba(0,0,0,0.18) 68%, rgba(0,0,0,0.28) 100%),
              linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.08) 35%, rgba(0,0,0,0.55) 100%)
            `,
          }}
          aria-hidden="true"
        />
      </div>

      {/* Content — Squarespace-like: huge light type, short copy, quiet CTAs */}
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-16 pt-32 md:px-10 md:pb-20 lg:justify-center lg:pb-24 lg:pt-28">
        <div className="max-w-2xl lg:max-w-3xl">
          <p
            className="text-[11px] font-medium uppercase tracking-[0.28em] md:text-xs"
            style={{ color: sqs.mist }}
          >
            {homeCopy.heroEyebrow}
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-[2.75rem] font-bold leading-[1.02] tracking-[-0.035em] sm:text-6xl md:text-7xl lg:text-[5.25rem] lg:leading-[0.98]"
            style={{ color: sqs.white }}
          >
            Homes worthy of{" "}
            <span className="font-extrabold">your dreams</span>
          </h1>

          <p
            className="mt-6 max-w-md text-base font-normal leading-relaxed md:text-lg md:max-w-lg"
            style={{ color: sqs.mist }}
          >
            {homeCopy.heroService}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4">
            <Link
              href="/for-sale"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-opacity hover:opacity-90"
              style={{
                backgroundColor: sqs.white,
                color: sqs.black,
              }}
            >
              See Available Homes
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/lots"
              className="inline-flex items-center gap-2 border px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors"
              style={{
                borderColor: sqs.line,
                color: sqs.white,
              }}
            >
              View Available Lots
            </Link>
          </div>

          <div
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t pt-6 text-[11px] uppercase tracking-[0.2em]"
            style={{ borderColor: sqs.line, color: sqs.muted }}
          >
            <span>{site.serviceLine}</span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <a
              href={site.phoneHref}
              className="transition-opacity hover:opacity-100"
              style={{ color: sqs.mist }}
            >
              {site.phone}
            </a>
            <span
              className="ml-auto hidden h-px w-12 md:block"
              style={{ backgroundColor: sqs.forest }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
