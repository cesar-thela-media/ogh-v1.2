"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Heart, Home, Star, Truck, Undo2, ChevronRight, Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

export interface BreadcrumbStep {
    label: string;
    href: string;
}

export interface Highlight {
    icon: React.ElementType;
    label: string;
}

export interface ProductColor {
    name: string;
    hex: string;
}

export interface ProductData03 {
    images: string[];
    breadcrumb: BreadcrumbStep[];
    title: string;
    rating: number;
    reviewCount: number;
    stockStatus?: string;
    description: string;
    highlights: Highlight[];
    mainFeatures: string[];
    memberBenefit: {
        title: string;
        benefitText: string;
    };
    discount?: number;
    originalPrice: number;
    colors: ProductColor[];
    sizes: string[];
}

interface ProductOverviewProps {
    product: ProductData03;
}

export default function ProductOverview({ product }: ProductOverviewProps) {
    const {
        images,
        breadcrumb,
        title,
        rating,
        reviewCount,
        stockStatus,
        description,
        highlights,
        mainFeatures,
        memberBenefit,
        discount,
        originalPrice,
        colors,
        sizes,
    } = product;

    const [selectedColor, setSelectedColor] = React.useState(colors[0].name);
    const [selectedSize, setSelectedSize] = React.useState(sizes[1] || sizes[0]);
    const [isLiked, setIsLiked] = React.useState(false);
    const [isInCart, setIsInCart] = React.useState(false);

    const handleCartToggle = () => {
        if (isInCart) {
            toast.success("product removed from cart");
        } else {
            toast.success("product added to cart");
        }
        setIsInCart(!isInCart);
    };

    const discountedPrice = React.useMemo(() => {
        if (discount !== undefined) {
            return originalPrice * (1 - discount / 100);
        }
        return originalPrice;
    }, [originalPrice, discount]);

    const displayPrice = discountedPrice;
    const hasDiscount = discount !== undefined && discount > 0;

    return (
        <section className="w-full py-8 md:py-16 bg-background">
            <div className="max-w-7xl mx-auto px-4 lg:px-16">
                <div className="flex flex-col gap-6 lg:gap-8">
                    {/* Breadcrumb */}
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem>
                                <BreadcrumbLink href="#">
                                    <Home className="size-4" />
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                            {breadcrumb.map((step, idx) => (
                                <React.Fragment key={idx}>
                                    <BreadcrumbSeparator>
                                        <ChevronRight className="size-4" />
                                    </BreadcrumbSeparator>
                                    <BreadcrumbItem>
                                        {idx === breadcrumb.length - 1 ? (
                                            <BreadcrumbPage>{step.label}</BreadcrumbPage>
                                        ) : (
                                            <BreadcrumbLink href={step.href}>{step.label}</BreadcrumbLink>
                                        )}
                                    </BreadcrumbItem>
                                </React.Fragment>
                            ))}
                        </BreadcrumbList>
                    </Breadcrumb>

                    {/* Main Image */}
                    <div className="relative w-full aspect-video md:aspect-[2.05/1] lg:h-[560px] rounded-xl overflow-hidden bg-muted">
                        <img
                            src={images[0]}
                            alt={title}
                            className="size-full object-cover"
                        />
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-4 lg:mt-0">
                        {/* Left Side: Details */}
                        <div className="lg:col-span-7 flex flex-col gap-8 lg:pe-6">
                            <div className="flex flex-col gap-8">
                                <div className="flex flex-col gap-4">
                                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight">
                                        {title}
                                    </h2>
                                    <div className="flex items-center gap-3 flex-wrap">
                                        <div className="flex items-center gap-1.5">
                                            <div className="flex text-orange-400">
                                                {Array.from({ length: 5 }).map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={cn(
                                                            "size-4",
                                                            i < Math.floor(rating)
                                                                ? "fill-current"
                                                                : "text-orange-400"
                                                        )}
                                                    />
                                                ))}
                                            </div>
                                            <span className="text-base font-medium">{rating}</span>
                                        </div>
                                        <div className="size-1 rounded-full bg-muted-foreground/30" />
                                        <span className="text-base text-foreground">
                                            {reviewCount} reviews
                                        </span>
                                        {stockStatus && (
                                            <Badge variant="secondary" className="bg-red-500/10 text-red-500 rounded-full border-none px-3 py-0.5">
                                                <span className="size-1.5 rounded-full bg-red-500 mr-1.5" />
                                                {stockStatus}
                                            </Badge>
                                        )}
                                    </div>
                                    <p className="text-base text-muted-foreground leading-relaxed">
                                        {description}
                                    </p>
                                </div>

                                {/* Highlights Section */}
                                <div className="grid grid-cols-4 gap-4 p-4 md:p-6 bg-muted/50 rounded-xl">
                                    {highlights.map((highlight, idx) => {
                                        const Icon = highlight.icon;
                                        return (
                                            <div key={idx} className="flex flex-col items-center justify-center gap-2 text-center p-2">
                                                <Icon className="size-6 text-foreground" />
                                                <span className="text-sm font-medium text-foreground">
                                                    {highlight.label}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Main Features */}
                                <div className="flex flex-col gap-4">
                                    <h3 className="text-lg font-medium">Main Features</h3>
                                    <ul className="list-disc pl-5 flex flex-col gap-2">
                                        {mainFeatures.map((feature, idx) => (
                                            <li key={idx} className="text-base text-muted-foreground">
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Member Benefit Banner */}
                                <div className="p-8 border border-border border-dashed rounded-xl flex flex-col items-center text-center gap-2">
                                    <h3 className="text-lg font-medium">{memberBenefit.title}</h3>
                                    <p className="text-base text-muted-foreground">
                                        Get extra{" "}
                                        <span className="text-red-500 font-medium">
                                            {discount}% discount
                                        </span>{" "}
                                        {memberBenefit.benefitText}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Pricing Card */}
                        <div className="lg:col-span-5">
                            <div className="flex flex-col gap-8 p-6 md:p-8 border rounded-2xl bg-card sticky top-8">
                                <div className="flex flex-col gap-6">
                                    {/* Price */}
                                    <div className="flex items-baseline gap-4">
                                        <span className="text-3xl font-semibold">
                                            ${displayPrice.toFixed(2)}
                                        </span>
                                        {hasDiscount && (
                                            <span className="text-xl text-foreground/40 line-through font-medium">
                                                ${originalPrice.toFixed(2)}
                                            </span>
                                        )}
                                    </div>

                                    <Separator />

                                    {/* Color Selection */}
                                    <div className="flex items-center justify-between">
                                        <span className="text-base font-medium">Color</span>
                                        <div className="flex items-center gap-2">
                                            {colors.map((color) => (
                                                <Button
                                                    key={color.name}
                                                    variant="ghost"
                                                    onClick={() => setSelectedColor(color.name)}
                                                    className={cn(
                                                        "h-7 w-7 shrink-0 rounded-full p-0 border transition-all flex items-center justify-center",
                                                        selectedColor === color.name
                                                            ? "border-foreground"
                                                            : "border-transparent hover:border-muted-foreground/30"
                                                    )}
                                                >
                                                    <div
                                                        className="h-5 w-5 rounded-full border border-border"
                                                        style={{ backgroundColor: color.hex }}
                                                    />
                                                    <span className="sr-only">{color.name}</span>
                                                </Button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Size Selection */}
                                    <div className="flex flex-col gap-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-base font-medium">Size</span>
                                            <div className="flex items-center gap-4">
                                                <div className="flex flex-wrap gap-2">
                                                    {sizes.map((size) => (
                                                        <Button
                                                            key={size}
                                                            variant={selectedSize === size ? "default" : "outline"}
                                                            onClick={() => setSelectedSize(size)}
                                                            className={cn(
                                                                "h-10 px-5 rounded-full text-sm font-medium transition-all shadow-xs",
                                                                selectedSize !== size && "hover:bg-muted"
                                                            )}
                                                        >
                                                            {size}
                                                        </Button>
                                                    ))}
                                                </div>
                                                <Button variant="link" className="h-auto p-0 text-sm font-medium underline underline-offset-4 hover:text-primary">
                                                    Size Guide
                                                </Button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-4">
                                        <Button size="lg" className="w-full h-12 rounded-lg font-medium cursor-pointer">
                                            Buy at ${displayPrice.toFixed(2)}
                                        </Button>
                                        <div className="flex gap-4">
                                            <Button
                                                variant="outline"
                                                size="lg"
                                                className="flex-1 h-12 rounded-lg font-medium shadow-xs cursor-pointer"
                                                onClick={handleCartToggle}
                                            >
                                                {isInCart ? "Remove from Cart" : "Add to Cart"}
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                className={cn(
                                                    "size-12 rounded-lg shrink-0 shadow-xs transition-all",
                                                    isLiked && "text-red-500"
                                                )}
                                                onClick={() => setIsLiked(!isLiked)}
                                            >
                                                <Heart className={cn("size-4 transition-transform active:scale-125", isLiked && "fill-current")} />
                                            </Button>
                                        </div>
                                    </div>

                                    {/* Shipping Info */}
                                    <div className="flex flex-col gap-4">
                                        <div className="flex items-center gap-3">
                                            <Truck className="size-4 text-muted-foreground" />
                                            <span className="text-sm font-medium">In stock, ready to ship</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Undo2 className="size-4 text-muted-foreground" />
                                            <span className="text-sm font-medium">Free 30-day returns</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
