"use client";

import { Leaf, Shirt, Droplets, Flag } from "lucide-react";
import ProductOverview, { ProductData03 } from "@/components/shadcn-space/blocks/product-overview-03/product-overview";

const productData: ProductData03 = {
    images: [
        "https://images.shadcnspace.com/assets/ecommerce/product-overview/product-overview-03-img-1.webp",
    ],
    breadcrumb: [
        { label: "Men", href: "#" },
        { label: "Shirts", href: "#" },
        { label: "Short Sleeve", href: "#" },
    ],
    title: "Lightweight white casual shirt",
    rating: 4.4,
    reviewCount: 145,
    stockStatus: "8 left",
    description: "A clean, versatile white shirt designed for everyday comfort and effortless style. Crafted from breathable fabric with a relaxed silhouette, it’s perfect for both casual outings and smart-casual looks.",
    highlights: [
        { icon: Leaf, label: "100% cotton" },
        { icon: Shirt, label: "Regular fit" },
        { icon: Droplets, label: "Machine wash" },
        { icon: Flag, label: "Made in Italy" },
    ],
    mainFeatures: [
        "Made from high-quality cotton that feels soft on the skin and keeps you cool throughout the day.",
        "Minimal, clean look that pairs easily with jeans, chinos, or trousers.",
        "Lightweight construction ensures breathability, making it ideal for warm weather.",
        "Perfect for casual wear, office settings, or weekend outings.",
    ],
    memberBenefit: {
        title: "Become a Member",
        benefitText: "and enjoy free returns on all orders",
    },
    discount: 20,
    originalPrice: 59.00,
    colors: [
        { name: "White", hex: "#FFFFFF" },
        { name: "Gray", hex: "#9CA3AF" },
        { name: "Navy", hex: "#111827" },
    ],
    sizes: ["S", "M", "L"],
};

export default function ProductOverviewBlock() {
    return <ProductOverview product={productData} />;
}
