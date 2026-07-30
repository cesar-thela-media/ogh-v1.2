"use client";

import { Badge } from "@/components/ui/badge";
import type { Home } from "@/lib/content/homes";
import { localHomeImage, media, primaryHomeImage } from "@/lib/content/media";
import { site } from "@/lib/content/site";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useMemo, useState } from "react";

/** product-overview-03 inspired layout for property detail */
export default function HomeDetail({ home }: { home: Home }) {
  const images = useMemo(() => {
    const local = localHomeImage(home.slug);
    const remote = home.images.filter(Boolean);
    const primary = primaryHomeImage(home.slug, remote);
    if (local) return [local, ...remote.filter((u) => u !== local)];
    return [primary, ...remote.filter((u) => u !== primary)];
  }, [home]);
  const [active, setActive] = useState(0);
  const statusLabel =
    home.status === "for-sale"
      ? "For sale"
      : home.status === "under-contract"
        ? "Under contract"
        : "Sold";

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-10 lg:px-12">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted sm:rounded-2xl">
            {images[active] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={images[active]}
                alt={home.name}
                className="absolute inset-0 size-full max-h-none max-w-none object-cover object-center"
                onError={(e) => {
                  e.currentTarget.src = media.fallback;
                }}
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                Photo coming soon
              </div>
            )}
          </div>
          {images.length > 1 ? (
            <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
              {images.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn(
                    "relative aspect-square w-full overflow-hidden rounded-lg ring-offset-2",
                    active === i ? "ring-2 ring-primary" : "opacity-80",
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt=""
                    className="absolute inset-0 size-full max-h-none max-w-none object-cover object-center"
                    onError={(e) => {
                      e.currentTarget.src = media.fallback;
                    }}
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="min-w-0 lg:col-span-5">
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-8 lg:sticky lg:top-28">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="rounded-full">{statusLabel}</Badge>
              {home.community ? (
                <span className="text-xs text-muted-foreground">
                  {home.community}
                </span>
              ) : null}
            </div>
            <h1 className="mt-3 font-display text-3xl text-foreground">
              {home.name}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {[home.address, home.city, home.state].filter(Boolean).join(", ")}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {home.beds != null ? (
                <div className="rounded-lg bg-secondary/60 p-3">
                  <dt className="text-muted-foreground">Beds</dt>
                  <dd className="mt-0.5 text-foreground">{home.beds}</dd>
                </div>
              ) : null}
              {home.baths != null ? (
                <div className="rounded-lg bg-secondary/60 p-3">
                  <dt className="text-muted-foreground">Baths</dt>
                  <dd className="mt-0.5 text-foreground">{home.baths}</dd>
                </div>
              ) : null}
              {home.sqft != null ? (
                <div className="rounded-lg bg-secondary/60 p-3">
                  <dt className="text-muted-foreground">Sqft</dt>
                  <dd className="mt-0.5 text-foreground">
                    {home.sqft.toLocaleString()}
                  </dd>
                </div>
              ) : null}
              {home.garage ? (
                <div className="rounded-lg bg-secondary/60 p-3">
                  <dt className="text-muted-foreground">Garage</dt>
                  <dd className="mt-0.5 text-foreground">{home.garage}</dd>
                </div>
              ) : null}
            </dl>

            {home.features.length ? (
              <ul className="mt-6 space-y-2 border-t border-border pt-6 text-sm text-foreground">
                {home.features.map((f) => (
                  <li key={f}>· {f}</li>
                ))}
              </ul>
            ) : null}

            <div className="mt-8 flex flex-col gap-2">
              <a
                href={site.phoneHref}
                className="inline-flex h-11 items-center justify-center rounded-lg bg-primary text-sm text-primary-foreground hover:bg-primary/90"
              >
                Call {site.phone}
              </a>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-border text-sm hover:bg-muted"
              >
                Inquire about this home
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 max-w-3xl">
        <h2 className="font-display text-2xl text-foreground">Description</h2>
        <div className="mt-4 whitespace-pre-line text-base leading-relaxed text-muted-foreground">
          {home.description}
        </div>
      </div>
    </section>
  );
}
