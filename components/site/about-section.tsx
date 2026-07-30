"use client";

import { Badge } from "@/components/ui/badge";
import { aboutCopy } from "@/lib/content/site";
import { media } from "@/lib/content/media";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import Link from "next/link";

/** about-us-04: badge + split headline/body + 3-column photo masonry + stats */
export default function AboutSection({
  stats = [
    { count: "100s", title: "Custom homes" },
    { count: "3", title: "Service cities" },
    { count: "A+", title: "BBB rating" },
  ],
}: {
  stats?: { count: string; title: string }[];
}) {
  const cols = [
    [media.portfolio[0], media.portfolio[1]],
    [media.portfolio[2], media.portfolio[3]],
    [media.portfolio[4], media.portfolio[5] ?? media.portfolio[0]],
  ];

  return (
    <section className="bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-8 md:gap-16 md:py-16 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-4"
        >
          <Badge className="w-fit rounded-full px-3 py-1 text-sm font-normal">
            About us
          </Badge>
          <div className="flex flex-col items-start gap-5 md:flex-row md:gap-10">
            <h2 className="max-w-md font-display text-3xl text-foreground sm:text-4xl lg:text-5xl">
              {aboutCopy.title}
            </h2>
            <div className="flex max-w-xl flex-col gap-4">
              <p className="text-base text-muted-foreground sm:text-lg">
                {aboutCopy.intro[0]}
              </p>
              <p className="text-base text-muted-foreground sm:text-lg">
                {aboutCopy.intro[1]}
              </p>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-accent"
              >
                Learn more · portfolio →
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 items-start gap-2 sm:grid-cols-3 sm:gap-4">
          {cols.map((col, ci) => (
            <div
              key={ci}
              className={cn(
                "flex flex-col gap-2 sm:gap-4",
                ci === 2 &&
                  "col-span-2 grid grid-cols-2 gap-2 sm:col-span-1 sm:flex sm:flex-col",
              )}
            >
              {col.map((src, ii) =>
                src ? (
                  <div
                    key={src + ii}
                    className={
                      ci === 1 && ii === 1
                        ? "relative aspect-[3/4] overflow-hidden rounded-xl bg-muted"
                        : "relative aspect-[4/3] overflow-hidden rounded-xl bg-muted"
                    }
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt=""
                      className="absolute inset-0 size-full max-h-none max-w-none object-cover"
                    />
                  </div>
                ) : null,
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3 border-t border-border pt-8 sm:gap-4">
          {stats.map((s) => (
            <div key={s.title}>
              <p className="font-display text-xl text-primary sm:text-3xl md:text-4xl">
                {s.count}
              </p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {s.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
