"use client";

import GradientOrbs from "@/components/site/gradient-orbs";
import SectionBackdrop from "@/components/site/section-backdrop";
import { homeCopy, site } from "@/lib/content/site";
import { media } from "@/lib/content/media";
import { Badge } from "@/components/ui/badge";
import { Check, Home, Ruler, Trees } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";

/**
 * feature-24 layout cues: badge header, dual capability cards, credential chips.
 * OGH content only - no SaaS chat UI.
 */
export default function FeatureIntegrity() {
  const cards = [
    {
      icon: Ruler,
      title: homeCopy.integrityTitle,
      body: homeCopy.integrityBody,
      href: "/about",
      link: "Learn more about us",
    },
    {
      icon: Trees,
      title: homeCopy.customTitle,
      body: homeCopy.customBody,
      href: "/lots",
      link: "Browse available lots",
    },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-secondary)] py-14 sm:py-20">
      <SectionBackdrop preset="wash" />
      <GradientOrbs variant="sand" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 flex max-w-2xl flex-col items-center gap-3 text-center"
        >
          <Badge
            variant="outline"
            className="rounded-full px-3 py-1 text-sm font-normal"
          >
            Ocean Glory Homes
          </Badge>
          <h2 className="font-display text-3xl text-primary sm:text-4xl md:text-5xl">
            {homeCopy.integrityTitle}
          </h2>
          <p className="text-muted-foreground">
            Custom homes and homes for sale across Corpus Christi, Rockport, and
            Portland - with transparency on costs, timelines, and quality.
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-2">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    i === 0
                      ? (media.portfolio[2] ?? media.fallback)
                      : (media.portfolio[3] ?? media.fallback)
                  }
                  alt=""
                  className="absolute inset-0 size-full max-h-none max-w-none object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6 sm:p-8">
                <div className="inline-flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <card.icon className="size-5" />
                </div>
                <h3 className="font-display text-2xl text-primary">
                  {card.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {card.body}
                </p>
                <Link
                  href={card.href}
                  className="mt-auto text-sm text-primary hover:text-accent"
                >
                  {card.link} →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {site.associations.map((c) => (
            <li
              key={c}
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-background/90 px-3 py-1.5 text-xs text-foreground sm:px-4 sm:py-2 sm:text-sm"
            >
              <Check
                className="size-3.5 shrink-0 text-accent"
                strokeWidth={2.5}
              />
              <span className="text-balance">{c}</span>
            </li>
          ))}
          <li className="inline-flex items-center gap-2 rounded-full border border-border bg-background/90 px-3 py-1.5 text-xs text-foreground sm:px-4 sm:py-2 sm:text-sm">
            <Home className="size-3.5 shrink-0 text-accent" strokeWidth={2.5} />
            Family-owned · Local
          </li>
        </ul>
      </div>
    </section>
  );
}
