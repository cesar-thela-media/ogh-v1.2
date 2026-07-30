"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const Hero29 = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
  };

  return (
    <section className="dark relative flex min-h-screen w-full flex-col overflow-hidden bg-background">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover z-0"
      >
        <source
          src="https://images.shadcnspace.com/assets/video/hero-29.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 z-1 bg-background/10" />

      <div className="relative z-10 flex flex-1 flex-col justify-end">
        <motion.div
          {...fadeIn}
          className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 pb-10 pt-28 sm:pb-12 sm:pt-32 lg:flex-row lg:items-end lg:justify-between lg:px-8 xl:px-16"
        >
          <h1 className="text-6xl sm:text-5xl lg:text-8xl font-normal leading-none tracking-tight text-foreground max-w-141">
            We make ideas feel inevitable
          </h1>

          <div className="flex flex-col gap-4 lg:w-92 lg:shrink-0">
            <p className="text-base font-normal leading-6 text-foreground max-w-141">
              We partner with founders, startups, and established brands to
              create work that feels clear, purposeful, and lasting.
            </p>
            <Button className="group h-10 w-fit gap-2 rounded-full px-5 font-medium hover:bg-primary/80 cursor-pointer">
              View project
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-300 ease-in-out"
              />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero29;
