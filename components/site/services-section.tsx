"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { media } from "@/lib/content/media";
import { ArrowLeft, ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

/** services-07: navy band + photo service cards carousel */
const services = [
  {
    title: "Custom home builds",
    image: media.portfolio[5] ?? media.fallback,
    href: "/about",
  },
  {
    title: "Homes for sale",
    image: media.portfolio[1] ?? media.fallback,
    href: "/for-sale",
  },
  {
    title: "Lots & communities",
    image: media.communities["southwind-harbor"] ?? media.fallback,
    href: "/lots",
  },
  {
    title: "Portfolio craftsmanship",
    image: media.portfolio[6] ?? media.portfolio[2] ?? media.fallback,
    href: "/portfolio",
  },
  {
    title: "Interiors & finishes",
    image: media.portfolio[4] ?? media.fallback,
    href: "/portfolio",
  },
  {
    title: "Coastal living",
    image: media.communities["daryas-estates"] ?? media.fallback,
    href: "/community",
  },
];

export default function ServicesSection() {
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
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 flex flex-col"
        aria-hidden
      >
        <div className="flex-[0_0_68%] bg-primary sm:flex-[0_0_72%]" />
        <div className="flex-1 bg-background" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 py-12 sm:gap-12 sm:py-16 lg:py-20">
        <div className="flex flex-col items-center gap-3 px-4 text-center">
          <span className="rounded-full bg-primary-foreground/15 px-3 py-1 text-sm text-primary-foreground">
            What we offer
          </span>
          <h2 className="max-w-2xl font-display text-3xl tracking-tight text-primary-foreground sm:text-4xl md:text-5xl">
            Homes for sale, lots, and true custom builds
          </h2>
          <p className="max-w-xl text-sm text-primary-foreground/80 sm:text-base">
            Buy a new home, choose a lot for your floor plan, or build on land
            you already own - with Ocean Glory Homes in Corpus Christi and
            Rockport.
          </p>
        </div>

        <div className="relative px-4 sm:px-14">
          <Carousel setApi={setApi} className="w-full">
            <CarouselContent className="-ml-4">
              {services.map((s) => (
                <CarouselItem
                  key={s.title}
                  className="basis-[78%] pl-4 sm:basis-1/2 lg:basis-1/3"
                >
                  <Link
                    href={s.href}
                    className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm"
                  >
                    <div className="relative h-56 w-full overflow-hidden sm:h-60">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={s.image}
                        alt=""
                        className="absolute inset-0 size-full max-h-none max-w-none object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-center bg-card py-5 transition group-hover:bg-primary">
                      <span className="text-base font-medium text-foreground transition group-hover:text-primary-foreground">
                        {s.title}
                      </span>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <button
            type="button"
            disabled={!canPrev}
            onClick={() => api?.scrollPrev()}
            className="absolute top-1/2 left-1.5 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background shadow-sm disabled:opacity-40 sm:flex"
            aria-label="Previous"
          >
            <ArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            disabled={!canNext}
            onClick={() => api?.scrollNext()}
            className="absolute top-1/2 right-1.5 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background shadow-sm disabled:opacity-40 sm:flex"
            aria-label="Next"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>

        <div className="flex justify-center px-4">
          <a
            href="tel:+13617658888"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm text-foreground shadow-sm"
          >
            <Phone className="size-4 text-muted-foreground" />
            Talk with our team · (361) 765-8888
          </a>
        </div>
      </div>
    </section>
  );
}
