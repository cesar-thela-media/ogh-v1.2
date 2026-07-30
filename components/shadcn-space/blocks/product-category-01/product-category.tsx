"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface Category {
  id: string;
  name: string;
}

interface FeaturedCard {
  id: string;
  type: "large" | "small";
  badge?: string;
  title: string;
  count?: string;
  cta: string;
  image: string;
  bgColor: string;
  textColor: string;
  width: number;
  height: number;
}

const categories: Category[] = [
  { id: "all", name: "All" },
  { id: "electronics", name: "Electronics" },
  { id: "fashion", name: "Fashion" },
  { id: "home-living", name: "Home & Living" },
  { id: "beauty", name: "Beauty" },
  { id: "sports", name: "Sports" },
  { id: "bags", name: "Bags" },
];

const featuredCards: FeaturedCard[] = [
  {
    id: "new-arrivals",
    type: "large",
    badge: "Featured",
    title: "New Arrivals, Fresh drops every week",
    cta: "Try shadcnspace+ now",
    image: "https://images.shadcnspace.com/assets/ecommerce/product-category/product-category-01-1-new.webp",
    width: 251,
    height: 170,
    bgColor: "bg-primary dark:bg-background dark:ring dark:ring-border",
    textColor: "text-white",
  },
  {
    id: "fashion",
    type: "small",
    title: "Fashion",
    count: "248 Products",
    cta: "Shop now",
    image: "https://images.shadcnspace.com/assets/ecommerce/product-category/product-category-01-2.webp",
    width: 157,
    height: 162,
    bgColor: "bg-teal-400/20", // Light teal-ish
    textColor: "text-foreground",
  },
  {
    id: "accessories",
    type: "small",
    title: "Accessories",
    count: "512 Products",
    cta: "Shop now",
    image: "https://images.shadcnspace.com/assets/ecommerce/product-category/product-category-01-3.webp",
    width: 163,
    height: 162,
    bgColor: "bg-amber-400/20", // Light amber-ish
    textColor: "text-foreground",
  },
];

const ProductCategory = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl xl:px-16 lg:px-8 px-4 mx-auto w-full">
        <div className="flex flex-col gap-5">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex flex-col gap-6"
          >
            <h2 className="text-3xl font-semibold tracking-tight">
              Shop by category
            </h2>
            
            {/* Categories scroll area */}
            <ScrollArea className="w-full whitespace-nowrap">
              <div className="flex w-max gap-2 pb-3">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={activeCategory === category.id ? "default" : "outline"}
                    className={cn(
                      "rounded-full px-5 h-9 font-medium transition-all duration-300 cursor-pointer",
                      activeCategory === category.id 
                        ? "bg-primary text-primary-foreground" 
                        : "border-border text-foreground hover:bg-muted dark:bg-background dark:border-border"
                    )}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    {category.name}
                  </Button>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </motion.div>

          {/* Featured Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6">
            {featuredCards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 32 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
                transition={{ duration: 0.8, delay: index * 0.1 + 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
                className={cn(
                  card.type === "large" ? "md:col-span-6" : "md:col-span-3"
                )}
              >
                <Card
                  className={cn(
                    "relative overflow-hidden rounded-2xl group h-65 md:h-72.5 border-none ring-0 shadow-none bg-transparent p-0",
                    card.bgColor,
                    card.textColor
                  )}
                >
                  <CardContent className={cn(
                    "p-6 flex flex-col gap-3 h-full relative z-10",
                    card.count ? "justify-start" : "justify-between"
                  )}>
                    <div className="flex flex-col items-start gap-1 max-w-61.5 w-full">
                      {card.badge && (
                        <p className="text-sm text-white/50">{card.badge}</p>
                      )}
                      <p className={cn(
                        "font-medium",
                        card.type === "large" ? "text-xl" : "text-lg"
                      )}>
                        {card.title}
                      </p>
                      {card.count && (
                        <p className="text-sm font-normal text-muted-foreground">
                          {card.count}
                        </p>
                      )}
                    </div>

                    <div>
                      <Button
                        className={cn(
                          "rounded-full px-3 h-8 text-sm font-medium transition-all duration-300 hover:bg-primary/80 cursor-pointer",
                            card.id === "new-arrivals" && "text-gray-950 bg-white hover:bg-white/80"
                        )}
                      >
                        {card.cta}
                      </Button>
                    </div>
                  </CardContent>

                  {/* Card Image */}
                  <div className={cn(
                    "absolute -bottom-1 -right-15 md:-right-24 pointer-events-none transition-all duration-700 ease-out group-hover:scale-105 group-hover:-translate-y-2",
                    card.id === "new-arrivals" && "-right-22",
                    card.type === "large" ? "w-70 md:w-85" : "w-50 md:w-60"
                  )}>
                    <img
                      src={card.image}
                      alt={card.title}
                      width={card.width}
                      height={card.height}
                      className="object-contain object-bottom"
                    />
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCategory;
