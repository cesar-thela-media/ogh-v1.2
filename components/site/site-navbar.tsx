"use client";

import Logo from "@/assets/logo/logo";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { site } from "@/lib/content/site";
import { ChevronDown, MapPin, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const primaryLinks = [
  { href: "/for-sale", label: "For Sale" },
  { href: "/lots", label: "Lots" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
  { href: "/es", label: "Español" },
];

const moreLinks = [
  { href: "/homes", label: "All Homes" },
  { href: "/recently-sold", label: "Recently Sold" },
  { href: "/neighborhoods", label: "Neighborhoods" },
  { href: "/community", label: "Community" },
  { href: "/news", label: "News" },
];

/** Sticky top bar + solid nav row (no broken pill / base-ui menu) */
export default function SiteNavbar() {
  const pathname = usePathname();
  const [sticky, setSticky] = useState(false);
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  const onScroll = useCallback(() => setSticky(window.scrollY >= 8), []);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    const close = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [moreOpen]);

  const linkClass = (href: string) => {
    const active =
      pathname === href || (href !== "/" && pathname.startsWith(href));
    return cn(
      "rounded-md px-2 py-1.5 text-sm whitespace-nowrap transition-colors",
      active
        ? "bg-primary/10 text-primary"
        : "text-foreground/75 hover:bg-muted hover:text-foreground",
    );
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border/60 bg-background",
        sticky && "shadow-sm shadow-primary/5",
      )}
    >
      {/* Utility bar */}
      <div className="hidden bg-primary sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-primary-foreground">
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-accent"
            >
              <Phone size={13} className="shrink-0" />
              Call us today at {site.phone}
            </a>
            <span className="hidden items-center gap-1.5 md:inline-flex opacity-90">
              <MapPin size={13} className="shrink-0" />
              {site.serviceLine}
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs text-primary-foreground/90">
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              Facebook
            </a>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              Instagram
            </a>
            <a
              href={site.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>

      {/* Main nav - compact height */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-1.5 sm:gap-4 sm:px-6 sm:py-2 lg:px-8">
        <Link href="/" className="min-w-0 shrink leading-none">
          <Logo />
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex">
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={linkClass(link.href)}
            >
              {link.label}
            </Link>
          ))}
          <div className="relative" ref={moreRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-sm",
                moreOpen
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/75 hover:bg-muted hover:text-foreground",
              )}
              aria-expanded={moreOpen}
            >
              More
              <ChevronDown
                size={14}
                className={cn("transition", moreOpen && "rotate-180")}
              />
            </button>
            {moreOpen ? (
              <div className="absolute left-0 top-full z-50 mt-1 min-w-48 rounded-xl border border-border bg-background p-1.5 shadow-lg">
                {moreLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </nav>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <a
            href={site.phoneHref}
            className="inline-flex h-9 items-center gap-2 rounded-lg px-2.5 text-sm text-foreground hover:bg-muted"
          >
            <Phone size={14} />
            <span>{site.phone}</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex h-9 items-center bg-primary px-3.5 text-sm text-primary-foreground hover:bg-primary/90"
          >
            Contact us
          </Link>
        </div>

        {/* < xl: hamburger + compact contact */}
        <div className="flex shrink-0 items-center gap-2 xl:hidden">
          <Link
            href="/contact"
            className="hidden h-9 items-center rounded-lg bg-primary px-3 text-sm text-primary-foreground sm:inline-flex"
          >
            Contact
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-background"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </SheetTrigger>
            <SheetContent
              side="right"
              showCloseButton={false}
              className="w-[min(100vw-1rem,20rem)] max-w-[100vw] border-l border-border p-0"
            >
              <div className="border-b border-primary/20 bg-primary px-4 py-3 text-primary-foreground">
                <a href={site.phoneHref} className="text-sm font-medium">
                  Call {site.phone}
                </a>
              </div>
              <ScrollArea className="h-[calc(100dvh-3.25rem)]">
                <div className="relative p-4">
                  <SheetHeader className="mb-4 p-0 text-left">
                    <SheetTitle>
                      <Logo />
                    </SheetTitle>
                  </SheetHeader>
                  <SheetClose className="absolute top-4 right-4 rounded-lg bg-primary p-2 text-primary-foreground">
                    <X size={16} />
                  </SheetClose>
                  <div className="flex flex-col gap-0.5">
                    {[...primaryLinks, ...moreLinks].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="rounded-lg px-3 py-3 text-base text-foreground hover:bg-muted"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-col gap-2">
                    <a
                      href={site.phoneHref}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary text-sm text-primary-foreground"
                    >
                      <Phone size={16} />
                      {site.phone}
                    </a>
                    <Link
                      href="/contact"
                      onClick={() => setOpen(false)}
                      className="inline-flex h-12 items-center justify-center rounded-lg border border-border text-sm"
                    >
                      Contact form
                    </Link>
                  </div>
                </div>
              </ScrollArea>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
