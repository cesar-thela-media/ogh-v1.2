import Link from "next/link";
import {
  BBBBadge,
  NAHBBadge,
  TABadge,
  CBHBABadge,
} from "@/components/landmarks/badges";

const SITEMAP_LINKS = [
  { href: "/homes", label: "Homes" },
  { href: "/lots", label: "Lots" },
  { href: "/neighborhoods", label: "Neighborhoods" },
  { href: "/for-sale", label: "For Sale" },
  { href: "/recently-sold", label: "Recently Sold" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/es", label: "Español" },
];

const BADGES = [
  { Component: BBBBadge, label: "BBB Accredited Business" },
  { Component: NAHBBadge, label: "National Association of Home Builders member" },
  { Component: TABadge, label: "Texas Association of Builders member" },
  { Component: CBHBABadge, label: "Coastal Bend Home Builders Association member" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[var(--color-primary)] text-[var(--color-secondary)]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl text-[var(--color-secondary)]">
              Ocean Glory Homes
            </p>
            <p className="mt-2 max-w-sm text-sm text-[var(--color-secondary)]/75">
              Custom homes on the Texas coast. Built with craft, served with care.
            </p>
            <a
              href="tel:+13617658888"
              className="mt-6 inline-block font-display text-xl text-[var(--color-accent)] hover:text-[var(--color-secondary)] transition-colors"
            >
              (361) 765-8888
            </a>
            <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[var(--color-secondary)]/55">
              Serving Corpus Christi · Rockport · Portland, TX
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accent)]">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
              {SITEMAP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--color-secondary)]/85 hover:text-[var(--color-accent)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accent)]">
              Certifications
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-4">
              {BADGES.map(({ Component, label }) => (
                <li
                  key={label}
                  className="flex h-20 items-center justify-center rounded-sm bg-[var(--color-secondary)]/95 p-3"
                >
                  <Component size={32} className="h-full w-auto" />
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[var(--color-secondary)]/55">
              Licensed Texas Builder
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-[var(--color-secondary)]/15 pt-6 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-[var(--color-secondary)]/55">
            © {year} Ocean Glory Homes. All rights reserved.
          </p>
          <p className="text-xs text-[var(--color-secondary)]/55">
            Built on the Texas Gulf Coast.
          </p>
        </div>
      </div>
    </footer>
  );
}
