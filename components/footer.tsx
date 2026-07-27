import Link from "next/link";
import {
  BBBBadge,
  NAHBBadge,
  TABadge,
  CBHBABadge,
} from "@/components/landmarks/badges";
import { site } from "@/lib/content/site";

const SITEMAP_LINKS = [
  { href: "/for-sale", label: "For Sale" },
  { href: "/lots", label: "Lots" },
  { href: "/recently-sold", label: "Recently Sold" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/homes", label: "All Homes" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/community", label: "Community" },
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
              {site.name}
            </p>
            <p className="mt-2 max-w-sm text-sm text-[var(--color-secondary)]/75">
              Locally owned custom home builder. Homes worthy of your dreams —
              across the Texas Coastal Bend.
            </p>
            <a
              href={site.phoneHref}
              className="mt-6 inline-block font-display text-xl text-[var(--color-accent)] hover:text-[var(--color-secondary)] transition-colors"
            >
              {site.phone}
            </a>
            <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[var(--color-secondary)]/55">
              Serving {site.serviceLine}
            </p>
            <div className="mt-6 flex gap-4 text-sm">
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-secondary)]/70 hover:text-[var(--color-accent)] transition-colors"
              >
                Facebook
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-secondary)]/70 hover:text-[var(--color-accent)] transition-colors"
              >
                Instagram
              </a>
            </div>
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
              Licensed Texas Builder · A+ BBB
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-[var(--color-secondary)]/15 pt-6 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-[var(--color-secondary)]/55">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="text-xs text-[var(--color-secondary)]/55">
            <Link href="/es" className="hover:text-[var(--color-accent)]">
              ¿Hablas español? Visítanos aquí.
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
