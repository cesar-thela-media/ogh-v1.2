import Link from "next/link";
import type { Home } from "@/lib/content/homes";
import { StatusBadge } from "./status-badge";

const toneStyles: Record<Home["tone"], string> = {
  navy: "bg-[var(--color-primary)] text-[var(--color-secondary)]",
  sand: "bg-[var(--color-sand-warm)] text-[var(--color-primary)]",
  ocean: "bg-[var(--color-ocean)] text-[var(--color-secondary)]",
  driftwood: "bg-[var(--color-driftwood)] text-[var(--color-secondary)]",
};

function metaLine(home: Home): string {
  const parts: string[] = [];
  if (home.beds != null) parts.push(`${home.beds} bed`);
  if (home.baths != null) parts.push(`${home.baths} bath`);
  if (home.sqft != null) parts.push(`${home.sqft.toLocaleString()} sqft`);
  return parts.join(" · ");
}

export function PropertyCard({
  home,
  compact = false,
}: {
  home: Home;
  compact?: boolean;
}) {
  const muted =
    home.tone === "sand"
      ? "text-[var(--color-primary)]/70"
      : "text-[var(--color-secondary)]/75";

  return (
    <article
      className={`${toneStyles[home.tone]} relative overflow-hidden flex flex-col justify-between ${
        compact ? "min-h-[240px] p-6" : "min-h-[320px] p-7 md:p-8"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <StatusBadge status={home.status} />
          {home.community ? (
            <p
              className={`text-[10px] uppercase tracking-[0.2em] text-right max-w-[50%] ${muted}`}
            >
              {home.community}
            </p>
          ) : null}
        </div>
        <h3
          className={`mt-4 font-display leading-tight ${
            compact ? "text-xl" : "text-2xl md:text-3xl"
          }`}
        >
          <Link
            href={`/homes/${home.slug}`}
            className="hover:opacity-90 transition-opacity"
          >
            {home.name}
          </Link>
        </h3>
        <p className={`mt-1 text-sm ${muted}`}>
          {home.city}, {home.state}
          {home.zip ? ` ${home.zip}` : ""}
        </p>
        {!compact ? (
          <p className={`mt-4 text-sm leading-relaxed line-clamp-3 ${muted}`}>
            {home.summary}
          </p>
        ) : null}
      </div>
      <div className="mt-6 flex items-end justify-between gap-4 border-t border-current/15 pt-4">
        <p className="text-xs uppercase tracking-[0.18em] opacity-80">
          {metaLine(home) || "Custom home"}
        </p>
        <Link
          href={`/homes/${home.slug}`}
          className="text-xs uppercase tracking-[0.22em] border-b border-current/40 pb-0.5 hover:border-current transition-colors shrink-0"
        >
          View →
        </Link>
      </div>
    </article>
  );
}
