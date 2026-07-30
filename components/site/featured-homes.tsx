"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getHomesByStatus, type Home } from "@/lib/content/homes";
import { media, primaryHomeImage } from "@/lib/content/media";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

function statusLabel(status: Home["status"]) {
  if (status === "for-sale") return "For sale";
  if (status === "under-contract") return "Under contract";
  return "Sold";
}

function HomeCard({ home }: { home: Home }) {
  const img = primaryHomeImage(home.slug, home.images);
  return (
    <Link href={`/homes/${home.slug}`} className="group block h-full">
      <Card className="h-full overflow-hidden rounded-2xl border border-border bg-card p-0 shadow-sm transition-shadow group-hover:shadow-md">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img}
            alt={home.name}
            className="absolute inset-0 size-full max-h-none max-w-none object-cover object-center transition duration-500 group-hover:scale-[1.03]"
            loading="lazy"
            onError={(e) => {
              const el = e.currentTarget;
              if (el.src.includes(media.fallback)) return;
              el.src = media.fallback;
            }}
          />
          <Badge className="absolute left-3 top-3 z-10 rounded-full border-0 bg-primary px-2.5 py-1 text-[11px] text-primary-foreground">
            {statusLabel(home.status)}
          </Badge>
        </div>
        <CardContent className="flex flex-col gap-1 p-4 sm:p-5">
          <p className="text-xs tracking-wide text-[var(--color-driftwood)] uppercase">
            {home.community || home.city}
          </p>
          <h3 className="font-display text-lg text-primary">{home.name}</h3>
          <p className="text-sm text-muted-foreground">
            {[
              home.beds != null ? `${home.beds} bed` : null,
              home.baths != null ? `${home.baths} bath` : null,
              home.sqft != null ? `${home.sqft.toLocaleString()} sqft` : null,
            ]
              .filter(Boolean)
              .join(" · ") || "Details on request"}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}

export default function FeaturedHomes({
  title = "Homes for sale",
  subtitle = "New construction from Ocean Glory Homes",
  status = "for-sale" as const,
  limit = 6,
  seeAllHref = "/for-sale",
  seeAllLabel = "See every listing",
  className,
}: {
  title?: string;
  subtitle?: string;
  status?: Home["status"];
  limit?: number;
  seeAllHref?: string;
  seeAllLabel?: string;
  className?: string;
}) {
  const homes = getHomesByStatus(status).slice(0, limit);

  return (
    <section
      className={
        className ?? "bg-[var(--color-sand-50)] py-14 md:py-16 lg:py-20"
      }
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-3 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs tracking-[0.2em] text-[var(--color-driftwood)] uppercase">
              Inventory
            </p>
            <h2 className="mt-2 font-display text-3xl text-primary sm:text-4xl">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-2 text-base text-muted-foreground">{subtitle}</p>
            ) : null}
          </div>
          <Link
            href={seeAllHref}
            className="group inline-flex min-h-11 items-center gap-2 text-sm text-primary"
          >
            {seeAllLabel}
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Link>
        </div>

        {homes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-background p-10 text-center">
            <p className="text-muted-foreground">
              No homes in this list right now. Call us for current inventory.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-block text-sm text-primary hover:underline"
            >
              Contact us →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {homes.map((home) => (
              <HomeCard key={home.slug} home={home} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
