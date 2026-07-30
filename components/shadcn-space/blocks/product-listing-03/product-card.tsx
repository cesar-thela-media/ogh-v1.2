"use client";

import { useState } from "react";
import { Heart, Plus, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  rating: number;
  reviews: number;
  isWishlisted?: boolean;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(
    product.isWishlisted || false,
  );

  return (
    <div className="flex flex-col sm:flex-row items-center bg-card border border-border rounded-2xl overflow-hidden group transition-all">
      <div className="relative w-full aspect-video sm:aspect-auto sm:w-45 sm:h-45 shrink-0 bg-muted/30 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <Button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-3 right-3 h-8 w-8 flex items-center bg-background text-foreground justify-center rounded-full hover:text-red-500 transition-all cursor-pointer z-10 group/wishlist"
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-all duration-300",
              isWishlisted
                ? "fill-red-500 text-red-500 scale-110"
                : "text-foreground",
            )}
          />
        </Button>
      </div>
      <div className="flex-1 flex flex-col md:flex-row items-start justify-between p-4 md:px-6 md:py-5 w-full gap-4 md:gap-6">
        <div className="flex flex-col gap-3 flex-1 min-w-0">
          <div className="flex flex-col gap-2">
            <p className="text-base text-foreground line-clamp-3 md:line-clamp-none max-w-md">
              {product.name}
            </p>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < Math.floor(product.rating)
                        ? "fill-orange-400 text-orange-400"
                        : "text-orange-400"
                    }`}
                  />
                ))}
              </div>
              <small className="text-sm text-foreground">
                {product.rating}
              </small>
              <small className="text-sm text-foreground">
                ({product.reviews})
              </small>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <small className="text-sm text-muted-foreground">Save with</small>
            <small className="text-sm font-medium text-foreground">
              Shadcnspace +
            </small>
          </div>
          <small className="text-sm font-medium text-foreground">
            Free shipping, arrives today
          </small>
        </div>

        <div className="flex flex-row md:flex-col items-start md:items-end justify-between md:justify-start w-full md:w-auto gap-4 md:gap-4 shrink-0">
          <div className="flex items-center gap-2 text-foreground whitespace-nowrap">
            <small className="text-sm font-normal">From</small>
            <span className="text-xl font-medium">{product.price}</span>
          </div>
          <Button className="rounded-full hover:bg-foreground/80 px-4 h-10 gap-2 cursor-pointer">
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
