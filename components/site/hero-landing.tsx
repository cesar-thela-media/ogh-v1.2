"use client";

import { homeCopy, site } from "@/lib/content/site";
import { media } from "@/lib/content/media";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * hero-29: full-bleed slideshow, bottom title left + short copy/CTAs right.
 * No scale animation (keeps photos sharp). Lighter overlay for clarity.
 */
const SLIDES = [
  media.hero.local,
  media.portfolio[1],
  media.portfolio[2],
  media.portfolio[4],
  media.portfolio[5],
].filter(Boolean) as string[];

const INTERVAL_MS = 6000;

export default function HeroLanding() {
  const videoSrc = media.hero.video;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (videoSrc || SLIDES.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [videoSrc]);

  // Preload next slide for crisp swaps
  useEffect(() => {
    if (SLIDES.length < 2) return;
    const next = SLIDES[(index + 1) % SLIDES.length];
    const img = new window.Image();
    img.src = next;
  }, [index]);

  return (
    <section className="relative flex min-h-[100svh] w-full max-w-[100vw] flex-col overflow-hidden bg-primary sm:min-h-[min(100dvh,52rem)]">
      {videoSrc ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={media.hero.local}
          className="absolute inset-0 z-0 size-full max-h-none max-w-none object-cover object-center"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : (
        <div className="absolute inset-0 z-0 bg-primary">
          {SLIDES.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt=""
              decoding="async"
              fetchPriority={i === 0 ? "high" : "low"}
              sizes="100vw"
              className={`absolute inset-0 size-full max-h-none max-w-none object-cover object-center transition-opacity duration-1000 ease-in-out ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      )}

      {/* Bottom navy fade only - keep photo colors natural above */}
      <div className="absolute inset-x-0 bottom-0 z-[1] h-[55%] bg-gradient-to-t from-primary/90 via-primary/45 to-transparent sm:h-[50%]" />
      <div className="absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t from-primary/50 to-transparent sm:h-40" />

      <div className="relative z-10 flex flex-1 flex-col justify-end">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 pb-24 pt-28 sm:gap-8 sm:px-8 sm:pb-14 sm:pt-32 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:px-12 lg:pb-16 xl:px-16"
        >
          <div className="min-w-0 max-w-xl lg:max-w-[36rem]">
            <p className="text-[0.7rem] tracking-[0.2em] text-accent uppercase sm:text-xs">
              {homeCopy.heroEyebrow}
            </p>
            <h1 className="mt-2 font-display text-[2.25rem] leading-[1.02] tracking-tight break-words text-primary-foreground sm:mt-3 sm:text-5xl md:text-6xl lg:text-7xl">
              {homeCopy.heroTitle}
            </h1>
          </div>

          <div className="flex w-full min-w-0 flex-col gap-4 sm:gap-5 lg:w-[20rem] lg:max-w-sm lg:shrink-0">
            <p className="text-sm leading-relaxed text-primary-foreground/90 sm:text-[0.95rem]">
              {homeCopy.heroBody}
            </p>
            <p className="text-xs tracking-wide text-primary-foreground/65 sm:text-sm">
              {homeCopy.heroService}
            </p>
            <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <Link
                href="/for-sale"
                className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-background px-5 text-sm font-medium text-foreground transition hover:bg-background/90 sm:w-auto"
              >
                See available homes
                <ArrowRight
                  size={16}
                  className="shrink-0 transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/lots"
                className="inline-flex h-11 w-full items-center justify-center rounded-full border border-primary-foreground/50 px-5 text-sm text-primary-foreground transition hover:bg-primary-foreground/10 sm:w-auto"
              >
                View lots
              </Link>
            </div>
            <a
              href={site.phoneHref}
              className="text-sm text-accent hover:text-primary-foreground"
            >
              Call {site.phone}
            </a>
          </div>
        </motion.div>
      </div>

      {!videoSrc && SLIDES.length > 1 ? (
        <div className="absolute bottom-[5.25rem] left-1/2 z-10 flex -translate-x-1/2 gap-1.5 sm:bottom-5 md:bottom-6">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-6 bg-accent" : "w-1.5 bg-primary-foreground/40"
              }`}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
