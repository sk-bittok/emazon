/** biome-ignore-all lint/performance/noImgElement: <explanation> */
"use client";

import Link from "next/link";
import { mockProducts } from "@/data/product";
import { ProductCard } from "../products/card";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ShoppingCart,
  Star,
} from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

export default function FeaturedProducts() {
  const featuredProducts = mockProducts.slice(0, 8);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps", // removes scroll positions - unecessary ones though.
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Featured Products
          </h2>
          <p className="text-muted-foreground">
            Discover our most popular items
          </p>
        </div>

        <Link href={"/products"} className="capitalize hover:underline">
          <Button variant={"ghost"}>View All Products</Button>
        </Link>
      </div>

      <div className="relative group">
        <button
          type="button"
          onClick={scrollPrev}
          aria-label="Previous product"
          className="-translate-y-1/2 z-10 p-2 bg-white/90 hover:bg-white shadow-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity -left-4 top-1/2 absolute"
        >
          <ChevronLeftIcon className="size-6" />
        </button>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {featuredProducts.map((product) => (
              // flex: 0 0 auto prevents the slide from growing/shrinking
              // Responsive widths: full width on mobile, half on tablet, quarter on desktop
              <div
                key={product.id}
                className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_calc(50% - 12px)] md:flex-[0_0_calc(50%-24px)] lg:flex-[0_0_calc(25%-18px)]"
              >
                <Card className="group pb-2 p-0 transition-all duration-300 hover:shadow-lg border-border/50">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={
                          product.images[product.colours[0]] ||
                          "/placeholder.svg"
                        }
                        alt={product.name}
                        className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                      />
                      {product.isNew && (
                        <Badge
                          className="absolute top-3 left-3"
                          variant={product.isNew ? "destructive" : "default"}
                        >
                          New
                        </Badge>
                      )}
                      <Button
                        size="icon"
                        className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        variant="secondary"
                      >
                        <ShoppingCart className="size-4" />
                      </Button>
                    </div>

                    <div className="p-4 space-y-3">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">
                          {product.category}
                        </p>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {product.name}
                        </h3>
                      </div>

                      <div className="flex items-center space-x-2">
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">
                            {product.rating}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          ({product.rating})
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-foreground">
                            ${product.price}
                          </span>
                          {product.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              ${product.originalPrice}
                            </span>
                          )}
                        </div>
                        <Link href={`/products/${product.id}`}>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs"
                          >
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={scrollNext}
          aria-label="Next product"
          className="absolute -right-4 top-1/2 p-2 opacity-0 group-hover:opacity-100 transition-opacity rounded-full bg-white/90 hover:bg-white shadow-lg z-10 -translate-y-1/2"
        >
          <ChevronRightIcon className="size-6" />
        </button>
      </div>
    </section>
  );
}
