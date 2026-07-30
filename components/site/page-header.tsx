import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Shared inner-page hero (non-video).
 * Landing uses hero-landing (hero-29). Default tone is navy for brand consistency.
 */
export default function PageHeader({
  eyebrow,
  title,
  body,
  crumbs,
  actions,
  className,
  tone = "navy",
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  crumbs?: { href?: string; label: string }[];
  actions?: ReactNode;
  className?: string;
  tone?: "sand" | "navy";
}) {
  const navy = tone === "navy";
  return (
    <section
      className={cn(
        "border-b py-12 sm:py-14 md:py-16",
        navy
          ? "border-primary/20 bg-primary text-primary-foreground"
          : "border-border bg-[var(--color-sand-50)] text-foreground",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {crumbs?.length ? (
          <nav
            className={cn(
              "mb-5 flex flex-wrap gap-2 text-xs tracking-wide",
              navy ? "text-primary-foreground/65" : "text-muted-foreground",
            )}
            aria-label="Breadcrumb"
          >
            {crumbs.map((c, i) => (
              <span key={c.label} className="inline-flex items-center gap-2">
                {i > 0 ? <span aria-hidden>/</span> : null}
                {c.href ? (
                  <Link
                    href={c.href}
                    className={cn(
                      navy
                        ? "hover:text-primary-foreground"
                        : "hover:text-foreground",
                    )}
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span
                    className={
                      navy ? "text-primary-foreground" : "text-foreground"
                    }
                  >
                    {c.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        ) : null}
        {eyebrow ? (
          <p
            className={cn(
              "text-xs tracking-[0.2em] uppercase sm:text-sm",
              navy ? "text-accent" : "text-[var(--color-driftwood)]",
            )}
          >
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-3xl font-display text-2xl leading-tight break-words sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {body ? (
          <p
            className={cn(
              "mt-4 max-w-2xl text-base leading-relaxed",
              navy ? "text-primary-foreground/80" : "text-muted-foreground",
            )}
          >
            {body}
          </p>
        ) : null}
        {actions ? (
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {actions}
          </div>
        ) : null}
      </div>
    </section>
  );
}
