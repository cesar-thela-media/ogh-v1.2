import type { ReactNode } from "react";

/**
 * Why Ocean Glory Homes. 2x2 grid where each card has a DIFFERENT
 * internal layout: icon top-left / top-right / bottom-left / bottom-right.
 * Deliberately varied alignment so the eye doesn't lock onto a rhythm.
 */

type CardProps = {
  icon: ReactNode;
  title: string;
  body: string;
  align: "tl" | "tr" | "bl" | "br";
  bg: string;
  fg: string;
  accent: string;
};

const cards: CardProps[] = [
  {
    align: "tl",
    bg: "bg-[var(--color-sand-50)]",
    fg: "text-[var(--color-primary)]",
    accent: "text-[var(--color-accent)]",
    icon: (
      <svg
        viewBox="0 0 32 32"
        width="34"
        height="34"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M4 24 L 16 6 L 28 24 Z" />
        <path d="M10 24 L 16 14 L 22 24" />
        <path d="M14 24 L 14 18 L 18 18 L 18 24" />
      </svg>
    ),
    title: "Hurricane-rated envelopes",
    body: "Every Ocean Glory home is built to Texas Windstorm code — sealed roof decks, impact glazing on the water-facing elevations, and elevated mechanicals that survive a 130-mph surge.",
  },
  {
    align: "tr",
    bg: "bg-[var(--color-primary)]",
    fg: "text-[var(--color-secondary)]",
    accent: "text-[var(--color-accent)]",
    icon: (
      <svg
        viewBox="0 0 32 32"
        width="34"
        height="34"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="16" cy="12" r="5" />
        <path d="M5 28 C 5 21, 11 18, 16 18 C 21 18, 27 21, 27 28" />
      </svg>
    ),
    title: "One builder, start to keys",
    body: "You sign one contract. You get one superintendent. The architect, the framer, the cabinetmaker, the trim carpenter — all under our payroll, not a list of subcontractors you have to chase.",
  },
  {
    align: "bl",
    bg: "bg-[var(--color-sand-warm)]",
    fg: "text-[var(--color-primary)]",
    accent: "text-[var(--color-ocean)]",
    icon: (
      <svg
        viewBox="0 0 32 32"
        width="34"
        height="34"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M3 22 C 9 16, 14 28, 20 22 S 29 16, 29 22" />
        <path d="M3 26 C 9 20, 14 32, 20 26 S 29 20, 29 26" />
        <circle cx="22" cy="8" r="3" />
      </svg>
    ),
    title: "Salty-air materials, by default",
    body: "We don&rsquo;t wait for clients to ask. Stainless cable rails, marine-grade fasteners, ventilated rainscreens, cementitious lap siding — the spec sheet protects the home before you move in.",
  },
  {
    align: "br",
    bg: "bg-[var(--color-ocean)]",
    fg: "text-[var(--color-secondary)]",
    accent: "text-[var(--color-sand-warm)]",
    icon: (
      <svg
        viewBox="0 0 32 32"
        width="34"
        height="34"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="16" cy="16" r="12" />
        <path d="M8 16 L 13 16 L 16 12 L 19 20 L 22 16 L 25 16" />
      </svg>
    ),
    title: "Local warranty that picks up the phone",
    body: "Our warranty administrator is in Rockport. You get a number — a real one, not a ticketing portal — and a 12-month callback plus a 5-year structural guarantee. Most of our trades have been with us for over a decade.",
  },
];

const alignClasses: Record<CardProps["align"], string> = {
  tl: "justify-start items-start text-left",
  tr: "justify-start items-end text-right",
  bl: "justify-end items-start text-left",
  br: "justify-end items-end text-right",
};

const iconPosition: Record<CardProps["align"], string> = {
  tl: "self-start",
  tr: "self-end",
  bl: "self-start order-last",
  br: "self-end order-last",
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
              Four things every Ocean Glory home
              <br className="hidden md:block" /> has in common.
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-[var(--color-ink)]/75 md:text-right">
              Twenty-five years of building on the Texas coast taught us
              what the spec sheet needs to say &mdash; before a client ever
              asks.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px md:grid-cols-2">
          {cards.map((card) => (
            <article
              key={card.title}
              className={`${card.bg} ${card.fg} p-8 md:p-10 min-h-[280px] flex flex-col ${alignClasses[card.align]}`}
            >
              <div className={`${card.accent} ${iconPosition[card.align]} mb-4`}>
                {card.icon}
              </div>
              <h3 className="font-display text-2xl leading-tight">
                {card.title}
              </h3>
              <p
                className="mt-3 text-sm leading-relaxed opacity-80 max-w-sm"
                dangerouslySetInnerHTML={{ __html: card.body }}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
