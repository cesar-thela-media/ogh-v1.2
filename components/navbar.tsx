"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/content/site";

const NAV_LINKS = [
  { href: "/for-sale", label: "For Sale" },
  { href: "/lots", label: "Lots" },
  { href: "/recently-sold", label: "Recently Sold" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

function WaveMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 16"
      width="34"
      height="17"
      className="text-[var(--color-accent)]"
    >
      <path
        d="M1 10 C 5 4, 9 4, 13 10 S 21 16, 25 10 S 31 4, 31 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-[var(--color-primary)] text-[var(--color-secondary)]">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-20 max-w-7xl items-center px-6 lg:px-10 gap-10"
      >
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 font-display text-xl tracking-tight"
        >
          <WaveMark />
          <span className="text-[var(--color-secondary)] group-hover:text-[var(--color-accent)] transition-colors">
            {site.name}
          </span>
        </Link>

        <div className="hidden lg:flex flex-1 items-center justify-end gap-6 xl:gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative px-1 text-sm uppercase tracking-[0.18em] text-[var(--color-secondary)]/85 hover:text-[var(--color-secondary)] transition-colors after:absolute after:left-1 after:right-1 after:-bottom-1 after:h-px after:bg-[var(--color-accent)] after:scale-x-0 after:origin-left after:transition-transform hover:after:scale-x-100"
            >
              {link.label}
            </Link>
          ))}
          <span
            aria-hidden="true"
            className="h-5 w-px bg-[var(--color-secondary)]/30"
          />
          <Link
            href="/es"
            className="text-sm uppercase tracking-[0.18em] text-[var(--color-accent)] hover:text-[var(--color-secondary)] transition-colors"
          >
            Español
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--color-secondary)]/30"
        >
          <span className="sr-only">Toggle navigation</span>
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6l-12 12" />
              </>
            ) : (
              <>
                <path d="M3 7h18" />
                <path d="M3 12h18" />
                <path d="M3 17h18" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {open ? (
        <div className="lg:hidden fixed inset-0 z-50 bg-[var(--color-primary)] text-[var(--color-secondary)] pt-20 px-6 pb-10 flex flex-col overflow-y-auto">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute right-6 top-6 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--color-secondary)]/30"
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12" />
              <path d="M18 6l-12 12" />
            </svg>
          </button>
          <ul className="flex flex-col gap-5 mt-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block font-display text-3xl text-[var(--color-secondary)] hover:text-[var(--color-accent)] transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-4 border-t border-[var(--color-secondary)]/20">
              <Link
                href="/es"
                onClick={() => setOpen(false)}
                className="block font-display text-3xl text-[var(--color-accent)]"
              >
                Español
              </Link>
            </li>
            <li>
              <Link
                href="/community"
                onClick={() => setOpen(false)}
                className="block font-display text-2xl text-[var(--color-secondary)]/80 hover:text-[var(--color-accent)]"
              >
                Community
              </Link>
            </li>
          </ul>
          <div className="mt-auto pt-10 border-t border-[var(--color-secondary)]/20">
            <a
              href={site.phoneHref}
              className="block font-display text-2xl text-[var(--color-secondary)] hover:text-[var(--color-accent)] transition-colors"
            >
              {site.phone}
            </a>
            <p className="mt-2 text-sm tracking-[0.18em] uppercase text-[var(--color-secondary)]/60">
              Call for a consultation
            </p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
