/** biome-ignore-all lint/performance/noImgElement: Image el from vercel is suspicious */
"use client";

import {
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Loader2,
  ShoppingCart,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { ProductType } from "@/types/product";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { useRouter } from "next/navigation";

export function ProductCard({
  id,
  name,
  price,
  originalPrice,
  rating,
  reviewCount,
  images,
  colours,
  sizes,
  isNew,
  isBestSeller,
  discount = 5,
  freeShipping = false,
  sex,
  category,
  age,
}: ProductType) {
  const [productType, setProductType] = useState<{
    size: string;
    colour: string;
    imageIndex: number;
  }>({
    size: sizes[0],
    colour: colours[0],
    imageIndex: 0,
  });
  const [isWishlisted, setIsWishlisted] = useState(false);
  // TODO:// Replace the zustang global state management
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const router = useRouter();

  // Get all unique image URLs for the current color
  const currentColourImages = useMemo(() => {
    const imagesUrl = Object.values(images);
    return imagesUrl;
  }, [images]);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setProductType((prev) => ({
      ...prev,
      imageIndex: (prev.imageIndex + 1) % currentColourImages.length,
    }));
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setProductType((prev) => ({
      ...prev,
      imageIndex:
        (prev.imageIndex - 1 + currentColourImages.length) %
        currentColourImages.length,
    }));
  };

  const handleAddToCart = () => {
    if (isAddedToCart) return;
    setIsAddingToCart(true);
    setTimeout(() => {
      setIsAddingToCart(false);
      setIsAddedToCart(true);
      setTimeout(() => setIsAddedToCart(false), 2000);
    }, 800);
  };

  const handleColourChange = useCallback(
    (colour: string) => {
      const colourIndex = colours.indexOf(colour);
      setProductType((prev) => ({
        ...prev,
        colour: colour,
        imageIndex: colourIndex,
      }));
    },
    [colours],
  );

  const handleSizeChange = useCallback((size: string) => {
    setProductType((prev) => ({
      ...prev, // Keep colour and imageIndex unchanged
      size: size, // Update only the size
    }));
  }, []);

  const handleClick = useCallback(
    (id: string) => {
      router.push(`/products/${id}`);
    },
    [router],
  );

  return (
    <Card className="w-full max-w-sm overflow-hidden group bg-background text-foreground shadow-md hover:shadow-xl transition-all duration-300 rounded-xl pt-0 pb-0">
      {/* Image carousel */}
      <div className="relative aspect-[4/3] overflow-hidden ">
        <motion.img
          key={`${productType.colour}-${productType.imageIndex}`}
          onClick={() => handleClick(id)}
          src={currentColourImages[productType.imageIndex]}
          alt={`${name} - ${productType.colour}`}
          className="object-cover w-full h-full cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />

        {/* Navigation arrows - only show if multiple images */}
        {currentColourImages.length > 1 && (
          <div className="absolute inset-0 flex items-center justify-between p-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="secondary"
              size="icon"
              className="size-8 rounded-full bg-background/80 backdrop-blur-sm shadow-sm"
              onClick={prevImage}
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="size-8 rounded-full bg-background/80 backdrop-blur-sm shadow-sm"
              onClick={nextImage}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        )}

        {/* Image indicators - only show if multiple images */}
        {currentColourImages.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
            {currentColourImages.map((colour, index) => (
              <button
                type="button"
                key={`${colour}-idx${index * 10}`}
                className={`size-2.5 rounded-full transition-all ${
                  index === productType.imageIndex
                    ? "bg-primary w-4"
                    : "bg-primary/30"
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  setProductType((prev) => ({
                    ...prev,
                    imageIndex: index,
                  }));
                }}
              />
            ))}
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isNew && (
            <Badge className="bg-blue-500 hover:bg-blue-500/90">New</Badge>
          )}
          {isBestSeller && (
            <Badge className="bg-amber-500 hover:bg-amber-500/90">
              Best Seller
            </Badge>
          )}
          {discount > 0 && (
            <Badge className="bg-rose-500 hover:bg-rose-500/90">
              -{discount}%
            </Badge>
          )}
          {freeShipping && (
            <Badge className="bg-emerald-500 hover:bg-emerald-500/90">
              Free Shipping
            </Badge>
          )}
        </div>

        {/* Wishlist button */}
        <Button
          variant="secondary"
          size="icon"
          className={`absolute top-3 right-3 size-8 rounded-full bg-background/80 backdrop-blur-sm shadow-sm ${
            isWishlisted ? "text-rose-500" : ""
          }`}
          onClick={(e) => {
            e.stopPropagation();
            setIsWishlisted(!isWishlisted);
          }}
        >
          <Heart className={`size-4 ${isWishlisted ? "fill-rose-500" : ""}`} />
        </Button>
      </div>

      {/* Content */}
      <CardContent className="px-4 pb-0 pt-0">
        <div className="space-y-2">
          <div className="flex">
            <h3 className="font-medium line-clamp-1">{name}</h3>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-semibold">${price.toFixed(2)}</span>
              {originalPrice > price && (
                <span className="text-sm text-muted-foreground line-through">
                  ${originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              <div className="flex items-center">
                <Star className="size-3.5 fill-amber-500 text-amber-500" />
                <span className="ml-1 text-sm font-medium">{rating}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                ({reviewCount} reviews)
              </span>
            </div>
          </div>

          {/* Colours & Sizes */}
          <div className="flex items-center justify-between">
            <div className="space-y-1.5">
              <div className="text-xs text-muted-foreground">Colours</div>
              <div className="flex gap-2">
                {colours.map((colour) => (
                  <button
                    type="button"
                    key={colour}
                    className={`size-4 rounded-full transition-all ${
                      productType.colour === colour
                        ? "ring-2 ring-primary ring-offset-1"
                        : "ring-1 ring-muted hover:ring-primary"
                    }`}
                    style={{ backgroundColor: colour }}
                    onClick={() => handleColourChange(colour)}
                    aria-label={`Select colour ${colour}`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs text-muted-foreground">Sizes</div>
              <div className="flex flex-wrap gap-2">
                <Select
                  value={productType.size}
                  onValueChange={handleSizeChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Size" />
                  </SelectTrigger>
                  <SelectContent>
                    {sizes.map((size) => (
                      <SelectItem
                        key={size}
                        value={size}
                        className="font-medium"
                      >
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </CardContent>

      {/* Footer */}
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          onClick={handleAddToCart}
          disabled={isAddingToCart || isAddedToCart}
        >
          {isAddingToCart ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Adding...
            </>
          ) : isAddedToCart ? (
            <>
              <Check className="mr-2 size-4" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart className="mr-2 size-4" />
              Add to Cart
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
