import { ProductCard, type Product } from "@/components/shadcn-space/blocks/product-listing-03/product-card";

const DUMMY_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Apple Watch Series 11 [GPS 46mm] Smartwatch with Jet Black Aluminum Case with Black Sport Band - M/L",
    price: "$684.00",
    image: "https://images.shadcnspace.com/assets/ecommerce/product-category/product-category-03-1.webp",
    rating: 4.5,
    reviews: 105
  },
  {
    id: "2",
    name: "Beige Jacket Classic Fit [Men’s Medium] Casual Outerwear with Soft Cotton Fabric and Button Closure",
    price: "$479.20",
    image: "https://images.shadcnspace.com/assets/ecommerce/product-category/product-category-02-2.webp",
    rating: 4.5,
    reviews: 105
  },
  {
    id: "3",
    name: "Glow Serum Radiance Boost [30ml] Skincare with Vitamin C Formula and Hydrating Finish - All Skin Types",
    price: "$46.00",
    image: "https://images.shadcnspace.com/assets/ecommerce/product-category/product-category-03-3.webp",
    rating: 4.5,
    reviews: 105
  },
  {
    id: "4",
    name: "Space WH-1000XM5 Wireless Headphones [Over-Ear] Audio Device with Black Finish with Noise Canceling Feature",
    price: "$279.00",
    image: "https://images.shadcnspace.com/assets/ecommerce/product-category/product-category-03-4.webp",
    rating: 4.5,
    reviews: 105
  }
];

interface ProductListingProps {
  products?: Product[];
}

export default function ProductListing({ products = DUMMY_PRODUCTS }: ProductListingProps) {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-medium text-foreground">
              All products
            </h2>
            <p className="text-base text-muted-foreground">
              ({products.length} results)
            </p>
          </div>
          
          <div className="flex flex-col gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
