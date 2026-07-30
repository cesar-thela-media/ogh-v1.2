"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Marquee } from "@/components/shadcn-space/animations/marquee";

const brandLogos = [
    {
        src: "https://images.shadcnspace.com/assets/brand-logo/logoipsum-muted-1.svg",
        srcLight: "https://images.shadcnspace.com/assets/brand-logo/logoipsum-muted-white-1.svg",
        alt: "Brand 1",
    },
    {
        src: "https://images.shadcnspace.com/assets/brand-logo/logoipsum-muted-2.svg",
        srcLight: "https://images.shadcnspace.com/assets/brand-logo/logoipsum-muted-white-2.svg",
        alt: "Brand 2",
    },
    {
        src: "https://images.shadcnspace.com/assets/brand-logo/logoipsum-muted-3.svg",
        srcLight: "https://images.shadcnspace.com/assets/brand-logo/logoipsum-muted-white-3.svg",
        alt: "Brand 3",
    },
    {
        src: "https://images.shadcnspace.com/assets/brand-logo/logoipsum-muted-4.svg",
        srcLight: "https://images.shadcnspace.com/assets/brand-logo/logoipsum-muted-white-4.svg",
        alt: "Brand 4",
    },
    {
        src: "https://images.shadcnspace.com/assets/brand-logo/logoipsum-muted-5.svg",
        srcLight: "https://images.shadcnspace.com/assets/brand-logo/logoipsum-muted-white-5.svg",
        alt: "Brand 5",
    },
    {
        src: "https://images.shadcnspace.com/assets/brand-logo/logoipsum-muted-1.svg",
        srcLight: "https://images.shadcnspace.com/assets/brand-logo/logoipsum-muted-white-1.svg",
        alt: "Brand 6",
    },
];

const LogoCloud06 = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.05 });

    return (
        <div ref={sectionRef} className="sm:py-12 py-8 relative overflow-hidden">
            <div className="max-w-7xl xl:px-16 lg:px-8 px-4 mx-auto flex flex-col md:gap-12 gap-8">

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                    className="flex items-center gap-4 sm:gap-8 py-8"
                >
                    <p className="text-lg text-muted-foreground shrink-0 w-40 lg:w-44">
                        Trusted by leading tech teams:
                    </p>
                    <div className="relative flex-1 overflow-hidden">
                        <Marquee className="[--duration:20s] [--gap:3rem] sm:[--gap:5rem]" repeat={3}>
                            {brandLogos.map((logo, i) => (
                                <div key={i} className="shrink-0">
                                    <img src={logo.src} alt={logo.alt} className="h-7 sm:h-8 w-auto dark:hidden" />
                                    <img src={logo.srcLight} alt={logo.alt} className="h-7 sm:h-8 w-auto hidden dark:block" />
                                </div>
                            ))}
                        </Marquee>
                        {/* Edge fades */}
                        <div className="absolute inset-y-0 left-0 w-16 bg-linear-to-r from-background to-transparent pointer-events-none z-10" />
                        <div className="absolute inset-y-0 right-0 w-16 bg-linear-to-l from-background to-transparent pointer-events-none z-10" />
                    </div>
                </motion.div>

            </div>
        </div>
    )
}

export default LogoCloud06