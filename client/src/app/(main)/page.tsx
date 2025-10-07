"use client";

import ProductList from "@/components/products/list";
import ShopCategory from "@/components/storefront/categories";
import FeaturedProducts from "@/components/storefront/featured-products";
import { HeroSection } from "@/components/storefront/hero-section";

export default function Home() {
  return (
    <div className="h-full flex-1">
      <HeroSection />
      <div className="container mx-auto px-6 py-12 space-y-16">
        <FeaturedProducts />

        <ShopCategory />
      </div>
    </div>
  );
}
