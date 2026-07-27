import Link from "next/link";

type Crumb = { href?: string; label: string };

type Props = {
  eyebrow?: string;
  title: string;
  body?: string;
  crumbs?: Crumb[];
  actions?: React.ReactNode;
};

export function PageHero({ eyebrow, title, body, crumbs, actions }: Props) {
  return (
    <header className="border-b border-[var(--color-driftwood)]/15 bg-[var(--color-secondary)]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-28 pb-14 md:pt-32 md:pb-16">
        {crumbs && crumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.22em] text-[var(--color-driftwood)]">
              {crumbs.map((c, i) => (
                <li key={`${c.label}-${i}`} className="flex items-center gap-2">
                  {i > 0 ? <span aria-hidden="true">/</span> : null}
                  {c.href ? (
                    <Link
                      href={c.href}
                      className="hover:text-[var(--color-accent)] transition-colors"
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-[var(--color-primary)]">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        {eyebrow ? (
          <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-accent)]">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl text-[var(--color-primary)] leading-tight max-w-3xl">
          {title}
        </h1>
        {body ? (
          <p className="mt-5 max-w-2xl text-base md:text-lg text-[var(--color-ink)]/75 leading-relaxed">
            {body}
          </p>
        ) : null}
        {actions ? <div className="mt-8 flex flex-wrap gap-4">{actions}</div> : null}
      </div>
    </header>
  );
}
