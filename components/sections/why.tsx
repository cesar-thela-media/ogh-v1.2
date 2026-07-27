import Link from "next/link";
import { homeCopy } from "@/lib/content/site";

/**
 * Integrity + custom build pillars — copy from live home & about pages.
 */
const cards = [
  {
    align: "tl" as const,
    bg: "bg-[var(--color-sand-50)]",
    fg: "text-[var(--color-primary)]",
    accent: "text-[var(--color-accent)]",
    title: homeCopy.integrityTitle,
    body: homeCopy.integrityBody,
  },
  {
    align: "tr" as const,
    bg: "bg-[var(--color-primary)]",
    fg: "text-[var(--color-secondary)]",
    accent: "text-[var(--color-accent)]",
    title: "Associations that matter",
    body: homeCopy.integrityCreds,
  },
  {
    align: "bl" as const,
    bg: "bg-[var(--color-sand-warm)]",
    fg: "text-[var(--color-primary)]",
    accent: "text-[var(--color-ocean)]",
    title: homeCopy.customTitle,
    body: homeCopy.customBody,
  },
  {
    align: "br" as const,
    bg: "bg-[var(--color-ocean)]",
    fg: "text-[var(--color-secondary)]",
    accent: "text-[var(--color-sand-warm)]",
    title: "Detail that lasts",
    body: homeCopy.customNote,
  },
];

const alignClasses = {
  tl: "justify-start items-start text-left",
  tr: "justify-start items-end text-right",
  bl: "justify-end items-start text-left",
  br: "justify-end items-end text-right",
};

export function WhySection() {
  return (
    <section
      aria-labelledby="why-heading"
      className="bg-[var(--color-secondary)] py-24 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-driftwood)]">
              Why Ocean Glory Homes
            </p>
            <h2
              id="why-heading"
              className="mt-3 font-display text-4xl md:text-5xl text-[var(--color-primary)] leading-tight"
            >
              Building with integrity.
              <br className="hidden md:block" /> Building for your dreams.
            </h2>
          </div>
          <div className="md:col-span-5 md:text-right">
            <Link
              href="/about"
              className="text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)] transition-colors"
            >
              Learn more about us →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px md:grid-cols-2">
          {cards.map((card) => (
            <article
              key={card.title}
              className={`${card.bg} ${card.fg} p-8 md:p-10 min-h-[280px] flex flex-col ${alignClasses[card.align]}`}
            >
              <h3 className={`font-display text-2xl leading-tight ${card.accent}`}>
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed opacity-80 max-w-md">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
