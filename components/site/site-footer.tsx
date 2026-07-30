import Logo from "@/assets/logo/logo";
import { Separator } from "@/components/ui/separator";
import { site } from "@/lib/content/site";
import Link from "next/link";

const footerSections = [
  {
    title: "Homes",
    links: [
      { title: "For Sale", href: "/for-sale" },
      { title: "Recently Sold", href: "/recently-sold" },
      { title: "All Homes", href: "/homes" },
      { title: "Portfolio", href: "/portfolio" },
    ],
  },
  {
    title: "Build",
    links: [
      { title: "Lots", href: "/lots" },
      { title: "Neighborhoods", href: "/neighborhoods" },
      { title: "About", href: "/about" },
      { title: "Reviews", href: "/reviews" },
    ],
  },
  {
    title: "More",
    links: [
      { title: "Contact", href: "/contact" },
      { title: "Community", href: "/community" },
      { title: "News", href: "/news" },
      { title: "Español", href: "/es" },
      { title: "Privacy", href: "/privacy" },
    ],
  },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-primary pb-20 text-primary-foreground md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-12 sm:py-16">
        <div className="grid grid-cols-2 gap-8 sm:gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            <Link href="/" className="inline-block">
              <Logo onDark />
            </Link>
            <p className="mt-5 max-w-sm text-base text-primary-foreground/70">
              Locally owned custom home builder in Corpus Christi and Rockport.
              Homes for sale, available lots, and true custom builds.
            </p>
            <a
              href={site.phoneHref}
              className="mt-5 inline-block font-display text-2xl text-accent hover:text-primary-foreground"
            >
              {site.phone}
            </a>
            <p className="mt-2 text-sm text-primary-foreground/55">
              {site.serviceLine}
            </p>
            <div className="mt-5 flex gap-4 text-sm">
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/70 hover:text-accent"
              >
                Facebook
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/70 hover:text-accent"
              >
                Instagram
              </a>
              <a
                href={site.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/70 hover:text-accent"
              >
                TikTok
              </a>
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title} className="col-span-1 md:col-span-2">
              <p className="text-sm text-accent">{section.title}</p>
              <ul className="mt-3 flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-primary-foreground/75 hover:text-primary-foreground"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-2">
            <p className="text-sm text-accent">Associations</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-primary-foreground/75">
              {site.associations.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/15" />
        <div className="flex flex-col gap-2 text-xs text-primary-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}
          </p>
          <p>Corpus Christi · Rockport · Portland, TX</p>
        </div>
      </div>
    </footer>
  );
}
