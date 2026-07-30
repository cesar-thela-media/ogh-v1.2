"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { communityImage } from "@/lib/content/media";
import { lots } from "@/lib/content/lots";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

/** Neighborhoods - photo-led cards on navy, builder site language */
export default function CommunitiesSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => {
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <section className="bg-primary py-14 text-primary-foreground sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 border-b border-primary-foreground/15 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.22em] text-accent uppercase">
              Rockport & the Coastal Bend
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl">
              Neighborhoods we know by name
            </h2>
            <p className="mt-3 text-[15px] text-primary-foreground/75">
              Communities for custom floor plans or specs under construction.
              Build with us on our lots or land you already own.
            </p>
          </div>
          <Link
            href="/lots"
            className="shrink-0 text-sm text-accent hover:text-primary-foreground"
          >
            View all communities →
          </Link>
        </div>

        <Carousel setApi={setApi} className="mt-10 w-full">
          <CarouselContent className="-ml-4">
            {lots.map((lot) => {
              const src = communityImage(lot.slug);
              return (
                <CarouselItem
                  key={lot.slug}
                  className="basis-[88%] pl-4 sm:basis-1/2 lg:basis-1/3"
                >
                  <Link
                    href={`/lots/${lot.slug}`}
                    className="group block overflow-hidden rounded-xl bg-[var(--color-secondary)] text-foreground shadow-sm"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt=""
                        className="absolute inset-0 size-full max-h-none max-w-none object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-col gap-2 p-5 sm:p-6">
                      <p className="text-xs tracking-wide text-[var(--color-driftwood)] uppercase">
                        {lot.location}
                      </p>
                      <h3 className="font-display text-xl text-primary sm:text-2xl">
                        {lot.shortName}
                      </h3>
                      <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {lot.description}
                      </p>
                      <span className="mt-2 text-sm text-primary group-hover:underline">
                        Explore community →
                      </span>
                    </div>
                  </Link>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            disabled={!canPrev}
            onClick={() => api?.scrollPrev()}
            className="inline-flex size-10 items-center justify-center border border-primary-foreground/30 text-primary-foreground disabled:opacity-35"
            aria-label="Previous"
          >
            <ArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            disabled={!canNext}
            onClick={() => api?.scrollNext()}
            className="inline-flex size-10 items-center justify-center border border-primary-foreground/30 text-primary-foreground disabled:opacity-35"
            aria-label="Next"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
