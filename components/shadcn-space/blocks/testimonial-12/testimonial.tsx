"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "motion/react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

const testimonialData = [
  {
    quote:
      "It’s rare to find a tool this intuitive. Our team adopted it instantly, and we’ve seen consistent improvements in speed & efficiency.",
    author: "Samantha Reed",
    role: "Head of Operations",
    image: "https://images.shadcnspace.com/assets/profiles/jenny.webp",
    logo: "https://images.shadcnspace.com/assets/brand-logo/logoipsum-1.svg",
    lightLogo:
      "https://images.shadcnspace.com/assets/brand-logo/logoipsum-light-1.svg",
  },
  {
    quote:
      "The level of technical expertise and design sensibility they brought to the table was exactly what we needed for our scale and growth.",
    author: "Sarah Jenkins",
    role: "Product Designer",
    image: "https://images.shadcnspace.com/assets/profiles/rough.webp",
    logo: "https://images.shadcnspace.com/assets/brand-logo/logoipsum-2.svg",
    lightLogo:
      "https://images.shadcnspace.com/assets/brand-logo/logoipsum-light-2.svg",
  },
  {
    quote:
      "Their strategic approach and flawless execution transformed our ideas into a powerful digital experience that our users absolutely love.",
    author: "Michael Thompson",
    role: "VP of Engineering",
    image: "https://images.shadcnspace.com/assets/profiles/linda.webp",
    logo: "https://images.shadcnspace.com/assets/brand-logo/logoipsum-3.svg",
    lightLogo:
      "https://images.shadcnspace.com/assets/brand-logo/logoipsum-light-3.svg",
  },
];

export default function Testimonial() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };

    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  return (
    <section ref={sectionRef} className="overflow-hidden bg-background py-16 md:py-24 lg:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative"
        >
          <Carousel setApi={setApi} className="w-full">
            <CarouselContent>
              {testimonialData.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <div className="flex flex-col items-center text-center px-4 md:px-20 lg:px-32">
                    {/* Company Logo */}
                    <div className="mb-12 h-10 md:h-12 flex items-center justify-center">
                      <img
                        src={testimonial.logo}
                        alt="Company logo"
                        className="h-full w-auto dark:hidden"
                      />
                      <img
                        src={testimonial.lightLogo}
                        alt="Company logo"
                        className="hidden h-full w-auto dark:block"
                      />
                    </div>

                    {/* Testimonial Quote */}
                    <blockquote className="mb-10 max-w-3xl text-2xl font-medium text-foreground">
                      "{testimonial.quote}"
                    </blockquote>

                    {/* Author Info */}
                    <div className="flex flex-col items-center gap-4">
                      <Avatar className="h-12 w-12 border border-border">
                        <AvatarImage src={testimonial.image} alt={testimonial.author} />
                        <AvatarFallback>{testimonial.author[0]}</AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <h4 className="text-base font-semibold text-foreground">
                          {testimonial.author}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Navigation Buttons */}
            <div className="hidden md:block">
              <Button
                variant="outline"
                size="icon"
                disabled={!canScrollPrev}
                onClick={() => api?.scrollPrev()}
                className={cn(
                  "absolute left-0 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full border-border bg-background shadow-xs transition-all hover:bg-muted disabled:opacity-30 cursor-pointer",
                  !canScrollPrev && "cursor-not-allowed"
                )}
              >
                <ArrowLeft className="h-5 w-5" />
                <span className="sr-only">Previous slide</span>
              </Button>
              <Button
                variant="outline"
                size="icon"
                disabled={!canScrollNext}
                onClick={() => api?.scrollNext()}
                className={cn(
                  "absolute right-0 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full border-border bg-background shadow-xs transition-all hover:bg-muted disabled:opacity-30 cursor-pointer",
                  !canScrollNext && "cursor-not-allowed"
                )}
              >
                <ArrowRight className="h-5 w-5" />
                <span className="sr-only">Next slide</span>
              </Button>
            </div>
            
            {/* Mobile Navigation */}
            <div className="flex justify-center gap-4 mt-12 md:hidden">
              <Button
                variant="outline"
                size="icon"
                disabled={!canScrollPrev}
                onClick={() => api?.scrollPrev()}
                className="h-10 w-10 rounded-full border-border"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Previous slide</span>
              </Button>
              <Button
                variant="outline"
                size="icon"
                disabled={!canScrollNext}
                onClick={() => api?.scrollNext()}
                className="h-10 w-10 rounded-full border-border"
              >
                <ArrowRight className="h-4 w-4" />
                <span className="sr-only">Next slide</span>
              </Button>
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}
