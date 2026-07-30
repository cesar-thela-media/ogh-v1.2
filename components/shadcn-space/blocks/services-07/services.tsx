"use client";

import React, { useEffect, useRef } from "react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { ArrowLeft, ArrowRight, MessageCircleMore } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, useInView } from "motion/react";

export interface ServiceCard {
    title: string;
    image: string;
    highlighted?: boolean;
}

export interface Services07Props {
    badge?: string;
    heading?: string;
    description?: string;
    services?: ServiceCard[];
}

const defaultServices: ServiceCard[] = [
    {
        title: "Residential Projects",
        image: "https://images.shadcnspace.com/assets/services/services-7-img-1.webp",

    },
    {
        title: "Commercial Projects",
        image: "https://images.shadcnspace.com/assets/services/services-7-img-2.webp",
    },
    {
        title: "Renovation Services",
        image: "https://images.shadcnspace.com/assets/services/services-7-img-3.webp",
    },
    {
        title: "Surface & Floor Works",
        image: "https://images.shadcnspace.com/assets/services/services-7-img-4.webp",
    },
    {
        title: "Interior Design",
        image: "https://images.shadcnspace.com/assets/services/services-7-img-5.webp",
    },
    {
        title: "Space Planning & Layouts",
        image: "https://images.shadcnspace.com/assets/services/services-7-img-6.webp",
    },
    {
        title: "Outdoor Living Spaces",
        image: "https://images.shadcnspace.com/assets/services/services-7-img-7.webp",
    },
];

export default function Services07({
    badge = "On-time guarantee",
    heading = "We build spaces people love",
    description = "From foundation to final finish, we provide reliable construction services designed to deliver strong structures, and modern design.",
    services = defaultServices,
}: Services07Props) {

    const [api, setApi] = React.useState<CarouselApi>();
    const [, setCurrent] = React.useState(0);
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

    useEffect(() => {
        if (!api) return;
        api.on("select", () => setCurrent(api.selectedScrollSnap()));
    }, [api]);

    return (
        <section ref={sectionRef} className="relative overflow-hidden">
            <div
                className="absolute inset-0 flex flex-col pointer-events-none"
                aria-hidden="true"
            >
                <div className="bg-primary flex-[0_0_65%] sm:flex-[0_0_70%]" />
                <div className="bg-background flex-1" />
            </div>

            <div className="relative max-w-7xl mx-auto py-8 md:py-16 lg:py-20 flex flex-col gap-10 lg:gap-14">
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: "easeInOut" }}
                    className="flex flex-col items-center gap-4 text-center px-4"
                >
                    <span className="bg-white/20 dark:bg-gray-950/20 text-white dark:text-gray-950 text-sm font-medium px-3 py-1 rounded-full">
                        {badge}
                    </span>
                    <div className="flex flex-col items-center gap-3">
                        <h2 className="text-white dark:text-gray-950 text-3xl sm:text-5xl font-medium tracking-tight max-w-2xl">
                            {heading}
                        </h2>
                        <p className="text-white dark:text-gray-950 text-base sm:text-lg max-w-xl">
                            {description}
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeInOut" }}
                    className="flex flex-col gap-8"
                >
                    {/* Carousel with flanking arrows on desktop */}
                    <div className="relative sm:px-14">
                        <Carousel setApi={setApi} className="w-full">
                            <CarouselContent className="flex gap-0 pb-2">
                                {services.map((service, index) => (
                                    <CarouselItem key={index} className="basis-auto pl-6">
                                        <a href="#" className={cn("group rounded-lg overflow-hidden border border-foreground/10 shadow-sm flex flex-col w-67.5 shrink-0 ")}>
                                            <div className="h-60 relative w-full shrink-0 overflow-hidden">
                                                <img
                                                    src={service.image}
                                                    alt={service.title}
                                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                />
                                            </div>
                                            <div className={cn("flex items-center justify-center py-5 bg-card group-hover:bg-blue-500 transition-all duration-300 delay-150" )}>
                                                <span className={cn("text-lg font-medium whitespace-nowrap text-foreground group-hover:text-white transition-all duration-300 delay-150")}>
                                                    {service.title}
                                                </span>
                                            </div>
                                        </a>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                        </Carousel>

                        <Button
                            variant="outline"
                            size="icon"
                            className="absolute left-1.5 top-1/2 -translate-y-1/2 rounded-full h-10 w-10 shadow-xs cursor-pointer disabled:opacity-50 hidden sm:flex bg-background dark:bg-background hover:bg-background/80 dark:hover:bg-background/80"
                            onClick={() => api?.scrollPrev()}
                            disabled={!api?.canScrollPrev()}
                        >
                            <ArrowLeft className="size-4" />
                        </Button>

                        <Button
                            variant="outline"
                            size="icon"
                            className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full h-10 w-10 shadow-xs cursor-pointer hidden sm:flex bg-background dark:bg-background hover:bg-background/80 dark:hover:bg-background/80"
                            onClick={() => api?.scrollNext()}
                            disabled={!api?.canScrollNext()}
                        >
                            <ArrowRight className="size-4" />
                        </Button>
                    </div>

                    <div className="flex flex-col items-center justify-between sm:justify-center gap-8 px-4">
                        {/* Mobile-only arrows — below carousel */}
                        <div className="flex items-center gap-2 sm:hidden">
                            <Button
                                variant="outline"
                                size="icon"
                                className="rounded-full h-10 w-10 shadow-xs cursor-pointer disabled:opacity-50 bg-background dark:bg-background hover:bg-background/80 dark:hover:bg-background/80"
                                onClick={() => api?.scrollPrev()}
                                disabled={!api?.canScrollPrev()}
                            >
                                <ArrowLeft className="size-4" />
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="rounded-full h-10 w-10 shadow-xs cursor-pointer bg-background dark:bg-background hover:bg-background/80 dark:hover:bg-background/80"
                                onClick={() => api?.scrollNext()}
                                disabled={!api?.canScrollNext()}
                            >
                                <ArrowRight className="size-4" />
                            </Button>
                        </div>

                        {/* Message bar */}
                        <div className="bg-card border border-border rounded-lg px-4 py-2 flex items-center gap-2 shadow-xs">
                            <MessageCircleMore className="size-4 shrink-0 text-muted-foreground" />
                            <p className="text-base text-muted-foreground">
                                Have a project in mind? You&apos;re welcome to send a{" "}
                                <a href="#" className="text-blue-500 hover:text-blue-500/80 underline text-sm">
                                    message
                                </a>{" "}
                                or{" "}
                                <a href="#" className="text-blue-500 hover:text-blue-500/80 underline text-sm">
                                    give us a call.
                                </a>
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
