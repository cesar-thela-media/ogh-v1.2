import Link from "next/link";
import type { LotCommunity } from "@/lib/content/lots";

const toneStyles: Record<LotCommunity["tone"], string> = {
  navy: "bg-[var(--color-primary)] text-[var(--color-secondary)]",
  sand: "bg-[var(--color-sand-50)] text-[var(--color-primary)] border border-[var(--color-driftwood)]/20",
  ocean: "bg-[var(--color-ocean)] text-[var(--color-secondary)]",
  driftwood: "bg-[var(--color-sand-warm)] text-[var(--color-primary)]",
};

export function LotCard({
  lot,
  featured = false,
}: {
  lot: LotCommunity;
  featured?: boolean;
}) {
  const light = lot.tone === "sand" || lot.tone === "driftwood";
  const muted = light
    ? "text-[var(--color-primary)]/70"
    : "text-[var(--color-secondary)]/75";
  const accent = light
    ? "text-[var(--color-accent)]"
    : "text-[var(--color-accent)]";

  return (
    <article
      className={`${toneStyles[lot.tone]} relative overflow-hidden flex flex-col justify-between p-8 md:p-10 ${
        featured ? "min-h-[380px] md:min-h-[420px]" : "min-h-[300px]"
      }`}
    >
      <div>
        <p className={`text-xs uppercase tracking-[0.32em] ${accent}`}>
          {lot.tagline}
        </p>
        <h3
          className={`mt-3 font-display leading-tight ${
            featured ? "text-3xl md:text-4xl" : "text-2xl"
          }`}
        >
          <Link href={`/lots/${lot.slug}`} className="hover:opacity-90">
            {lot.name}
          </Link>
        </h3>
        <p className={`mt-2 text-sm ${muted}`}>{lot.location}</p>
        <p className={`mt-5 text-sm leading-relaxed max-w-lg ${muted}`}>
          {lot.description}
        </p>
      </div>
      <div className="mt-8 flex items-center justify-between border-t border-current/15 pt-5">
        <ul className={`flex flex-wrap gap-x-4 gap-y-1 text-[10px] uppercase tracking-[0.18em] ${muted}`}>
          {lot.highlights.slice(0, 2).map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <Link
          href={`/lots/${lot.slug}`}
          className={`text-sm uppercase tracking-[0.22em] ${accent} hover:opacity-80 transition-opacity shrink-0 ml-4`}
        >
          Explore →
        </Link>
      </div>
    </article>
  );
}
