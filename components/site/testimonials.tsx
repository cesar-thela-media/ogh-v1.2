"use client";

import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  getFeaturedReviews,
  reviewInitials,
  reviewsPageCopy,
  type Review,
} from "@/lib/content/reviews";
import GradientOrbs from "@/components/site/gradient-orbs";
import SectionBackdrop from "@/components/site/section-backdrop";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";

function GoogleStars() {
  return (
    <div
      className="flex items-center justify-center gap-0.5"
      aria-label="5 star review"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="size-4 fill-accent text-accent sm:size-[1.125rem]"
          strokeWidth={0}
        />
      ))}
    </div>
  );
}

function ReviewAvatar({ review }: { review: Review }) {
  const [failed, setFailed] = useState(false);
  if (review.avatar && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={review.avatar}
        alt=""
        width={48}
        height={48}
        className="size-12 shrink-0 rounded-full object-cover ring-2 ring-border"
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <span
      className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground ring-2 ring-border"
      aria-hidden
    >
      {reviewInitials(review.name)}
    </span>
  );
}

/** Homepage testimonials - live OGH Google reviews */
export default function SiteTestimonials() {
  const reviews = getFeaturedReviews(6);
  const [api, setApi] = useState<CarouselApi | null>(null);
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
    <section className="relative isolate overflow-hidden bg-background py-16 md:py-24">
      <SectionBackdrop preset="texture" />
      <GradientOrbs variant="cream" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="mb-10 text-center">
          <p className="text-xs tracking-[0.18em] text-[var(--color-driftwood)] uppercase">
            Homeowner reviews
          </p>
          <h2 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">
            {reviewsPageCopy.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            {reviewsPageCopy.intro}
          </p>
        </div>

        <Carousel setApi={setApi} className="w-full">
          <CarouselContent>
            {reviews.map((review) => (
              <CarouselItem key={review.id}>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center"
                >
                  {review.source === "google" ? <GoogleStars /> : null}
                  <blockquote className="mt-5 px-1 font-display text-lg leading-snug text-foreground sm:text-2xl md:text-[1.75rem] md:leading-snug">
                    “
                    {review.quote.length > 260
                      ? `${review.quote.slice(0, 260).trim()}…`
                      : review.quote}
                    ”
                  </blockquote>
                  <div className="mt-8 flex items-center gap-3">
                    <ReviewAvatar review={review} />
                    <div className="text-left">
                      <p className="text-sm font-medium text-foreground">
                        {review.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {[
                          review.source === "google" ? "Google review" : null,
                          review.date,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="mt-8 flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full"
            disabled={!canPrev}
            onClick={() => api?.scrollPrev()}
          >
            <ArrowLeft className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="rounded-full"
            disabled={!canNext}
            onClick={() => api?.scrollNext()}
          >
            <ArrowRight className="size-4" />
          </Button>
          <Link
            href="/reviews"
            className="ml-2 text-sm text-primary hover:underline"
          >
            More reviews →
          </Link>
        </div>
      </div>
    </section>
  );
}
