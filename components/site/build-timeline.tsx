"use client";

import GradientOrbs from "@/components/site/gradient-orbs";
import SectionBackdrop from "@/components/site/section-backdrop";
import { motion } from "motion/react";

/** timeline-01 pattern - custom home process */
const steps = [
  {
    title: "Discovery call",
    body: "Talk goals, budget, lot, and timeline. No pressure - just clarity.",
  },
  {
    title: "Design & selections",
    body: "Floor plan, elevations, and finishes with our team guiding options.",
  },
  {
    title: "Permits & build",
    body: "We manage trades, inspections, and updates from foundation to finish.",
  },
  {
    title: "Walkthrough & keys",
    body: "Detailed quality walk, punch items closed, and a home ready for you.",
  },
];

export default function BuildTimeline() {
  return (
    <section className="relative isolate overflow-hidden border-t border-border bg-background py-14 sm:py-20">
      <SectionBackdrop preset="texture" imageOpacity="opacity-30" />
      <GradientOrbs variant="cream" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <p className="text-xs tracking-[0.2em] text-[var(--color-driftwood)] uppercase">
          Working with Ocean Glory
        </p>
        <h2 className="mt-3 max-w-xl font-display text-3xl text-primary sm:text-4xl">
          From first call to keys
        </h2>
        <p className="mt-3 max-w-xl text-sm text-muted-foreground">
          Custom home or a home for sale - we keep communication frequent so you
          always know where the project stands.
        </p>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="relative rounded-2xl border border-border bg-card p-6"
            >
              <span className="font-display text-3xl text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl text-primary">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
