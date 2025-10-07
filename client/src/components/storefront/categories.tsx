/** biome-ignore-all lint/performance/noImgElement: Prefer it over nextjs' Image */
"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import { useCallback } from "react";
import { mockCategories } from "@/data/categories";
import { Card, CardContent } from "../ui/card";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function ShopCategory() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    containScroll: "trimSnaps", // removes unecessary over scroll positions
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const url = useCallback(
    (category: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("category", category);
      return `/products?${params.toString()}`;
    },
    [searchParams],
  );

  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-foreground mb-4">
          Shop by Category
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore our comprehensive collection of premium styles across all
          major categories
        </p>
      </div>
      <div className="relative group">
        <button
          onClick={scrollPrev}
          type="button"
          className="p-2 bg-white/90 hover:bg-white rounded-full shadow-lg -translate-y-1/2 absolute z-10 -left-4 top-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronLeftIcon className="size-6" />
        </button>
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex gap-6">
            {mockCategories.map((category) => (
              <Link
                key={category.name}
                href={url(category.name.toLowerCase())}
                className="min-w-0 flex-[0_0_100%] sm:flex-[0_0_calc(50%-12px)] lg:flex-[0_0_calc(25%-18px)]"
              >
                <Card className="group hover:shadow-xl transition-all duration-300 border-border/50 hover:border-border overflow-hidden py-0 rounded-full size-86">
                  <CardContent className="p-0 flex flex-col h-full relative">
                    <div
                      className={`relative flex-1 bg-gradient-to-br ${category.gradient} flex items-center justify-center`}
                    >
                      <img
                        src={category.image || "/placeholder.svg"}
                        alt={category.name}
                        className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center bg-black/40 backdrop-blur-sm px-6 py-4 rounded-lg">
                        <h3 className="text-xl font-semibold text-white  transition-colors mb-2">
                          {category.name}
                        </h3>
                        <p className="text-white/90 text-sm">
                          {category.count}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
        <button
          onClick={scrollNext}
          type="button"
          className="p-2 bg-white/90 hover:bg-white rounded-full shadow-lg -translate-y-1/2 absolute z-10 -right-4 top-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ChevronRightIcon className="size-6" />
        </button>
      </div>
    </section>
  );
}
