/** biome-ignore-all lint/performance/noImgElement: <explanation> */
"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MinusIcon,
  PlusIcon,
  Share2Icon,
  ShoppingBagIcon,
  Star,
} from "lucide-react";
import { use, useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { mockProducts } from "@/data/product";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ProductReview from "@/components/products/review";

export default function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [quantity, setQuantity] = useState(1);

  const product =
    mockProducts.find((product) => product.id === id) || mockProducts[0];

  const [productType, setProductType] = useState<{
    size: string;
    colour: string;
  }>({
    size: product.sizes[0],
    colour: product.colours[0],
  });

  const [selectedImage, setSelectedImage] = useState(
    Object.values(product.images)[0],
  );

  const imagesUrl = useMemo(() => {
    const images = Object.values(product.images);

    return images;
  }, [product]);

  return (
    <div className=" space-y-6 px-4 pb-8">
      <div className="flex items-start justify-between">
        <div className="grid gap-2">
          <div className="text-sm text-gray-500 capitalize">
            {product.category}
          </div>
          <h1 className="text-3xl font-bold">{product.name}</h1>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-[0.5]">
              {Array.from({ length: 5 }, (_, idx) => {
                const fillPercentage =
                  Math.min(Math.max(product.rating - idx, 0), 1) * 100;
                console.log(fillPercentage);
                return (
                  <div className="relative size-4" key={idx}>
                    <Star className="size-4 text-gray-300" />
                    <div
                      className="absolute left-0 top-0 overflow-hidden"
                      style={{ width: `${fillPercentage}%` }}
                    >
                      <Star className="size-4 text-yellow-500 fill-yellow-500" />
                    </div>
                  </div>
                );
              })}
            </div>
            <span className="text-sm text-gray-500">{product.rating}</span>
          </div>
        </div>

        <Button
          variant={"ghost"}
          size={"icon"}
          className="rounded-lg cursor-pointer"
        >
          <Share2Icon className="size-5" />
          <span className="sr-only">Share</span>
        </Button>
      </div>

      <Separator />

      <div className="grid items-start gap-8 md:grid-cols-2 lg:gap-12">
        {/* Image gallery */}
        <div className="grid gap-4 md:grid-cols-[100px_1fr] lg:grid-cols-[120px_1fr]">
          {/* Thumbnail Images */}
          <div className="hidden flex-col gap-4 md:flex">
            {imagesUrl.map((image, idx) => (
              <button
                key={image}
                onClick={() => setSelectedImage(image)}
                type="button"
                className="overflow-hidden rounded-lg border transition-colors hover:border-gray-900 border-gray-50 "
              >
                <div className="aspect-[4/3] relative overflow-hidden rounded-lg">
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`${product.name}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="sr-only">View Image {idx + 1}</span>
              </button>
            ))}
          </div>
          {/* Main Product Image/ Selected Image */}
          <div className="relative">
            <img
              src={selectedImage}
              alt={`${product.name}`}
              className="aspect-[4/3] h-[410px] w-full rounded-lg border object-cover"
            />

            {product.isNew && (
              <div className="absolute top-4 left-4 rounded-full bg-red-500 px-3 py-1 text-xs font-medium text-white">
                New Arrival
              </div>
            )}

            <Button
              size={"icon"}
              variant={"ghost"}
              className="absolute top-1/2 left-4 -translate-y-1/2 rounded-full bg-white/80 hover:bg-white"
            >
              <ChevronLeftIcon className="size-5" />
              <span className="sr-only">Previous Image</span>
            </Button>

            <Button
              size={"icon"}
              variant={"ghost"}
              className="absolute top-1/2 right-4 -translate-y-1/2 rounded-full bg-white/80 hover:bg-white"
            >
              <ChevronRightIcon className="size-5" />
              <span className="sr-only">Next Image</span>
            </Button>
          </div>
        </div>

        {/* Details Section */}
        <div className="grid gap-6">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">
              £{product.price.toFixed(2)}
            </span>
            <span className="text-lg text-gray-500 line-through">
              £{product.originalPrice}
            </span>
          </div>
          <div className="text-sm text-gray-500">498 products sold out</div>

          {/*  */}
          <div className="grid gap-4">
            {/* Colours */}
            <div className="grid gap-2">
              <Label htmlFor="colour" className="text-base font-medium">
                Colours
              </Label>
              <div
                id="colour"
                defaultValue={productType.colour}
                className="flex items-center gap-3"
              >
                {product.colours.map((colour) => (
                  <button
                    type="button"
                    key={`${colour}`}
                    onClick={() => {
                      setProductType((prev) => ({
                        ...prev,
                        colour,
                      }));
                    }}
                    value={colour}
                    className={`cursor-pointer border-2 rounded-full p-[2px] ${colour === productType.colour ? "border-gray-400" : "border-white"}`}
                  >
                    <div
                      className="size-8 rounded-full"
                      style={{ backgroundColor: colour }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="grid gap-2">
              <Label htmlFor="size" className="text-base font-medium">
                Sizes
              </Label>
              <div
                id="size"
                defaultValue={productType.size}
                className="flex items-center gap-2"
              >
                {product.sizes.map((size) => (
                  <button
                    type="button"
                    onClick={() => {
                      setProductType((prev) => ({
                        ...prev,
                        size,
                      }));
                    }}
                    key={`${size}`}
                    value={size}
                    className={`border-2 rounded-lg cursor-pointer p-[2px] transition-all duration-300 ease-in-out ${
                      size === productType.size
                        ? "border-black/60"
                        : "border-gray-400"
                    }`}
                  >
                    <div
                      className={`size-10 flex items-center justify-center rounded-lg transition-colors duration-300 ${size === productType.size ? "bg-black text-white" : ""}`}
                    >
                      {size}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity buttons */}
            <div className="grid gap-2">
              <Label className="text-base" htmlFor="quantity">
                Quantity
              </Label>
              <div className="flex items-center gap-2">
                <Button
                  variant={"outline"}
                  className="size-8 bg-transparent"
                  onClick={() => {
                    if (quantity === 1) {
                      toast.warning("Quantity cannot be fewer than 1", {
                        id: "quantity",
                      });
                      return;
                    }
                    setQuantity((prev) => prev - 1);
                  }}
                >
                  <MinusIcon className="size-4" />
                  <span className="sr-only">Decrease Quantity</span>
                </Button>
                <div className="flex h-8 w-12 items-center justify-center rounded-md border border-gray-200 bg-white text-sm font-medium dark:border-gray-800 dark:bg-gray-950">
                  {quantity}
                </div>
                <Button
                  variant={"outline"}
                  className="size-8 bg-transparent"
                  onClick={() => {
                    setQuantity((prev) => prev + 1);
                  }}
                >
                  <PlusIcon className="size-4" />
                  <span className="sr-only">Increase Quantity</span>
                </Button>
              </div>
            </div>

            {/* Cart and Shopping Buttons  */}
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button className="h-12 flex-1 text-lg">
                <ShoppingBagIcon className="" />
                <span>Add to Cart</span>
              </Button>

              <Button className="h-12 flex-1 bg-[#D9FF66] text-lg text-gray-900 hover:bg-[#C6EB5E]">
                Buy Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Separator className="mt-8" />

      <Accordion
        type="single"
        collapsible
        className="w-full"
        defaultValue="item-1"
      >
        <AccordionItem value="item-1">
          <AccordionTrigger>Product Information</AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4 text-balance">
            <p>
              <span className="capitalize font-medium">{product.name}</span>{" "}
              combines flashy style with sleek design. Built with premium
              materials, it offers unparalleled style and durability.
            </p>
            <p>
              Key features include advanced processing capabilities, and an
              intuitive user interface designed for both beginners and experts.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Shipping Details</AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4 text-balance">
            <p>
              We offer worldwide shipping through trusted courier partners.
              Standard delivery takes 3-5 business days, while express shipping
              ensures delivery within 1-2 business days.
            </p>
            <p>
              All orders are carefully packaged and fully insured. Track your
              shipment in real-time through our dedicated tracking portal.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Return Policy</AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4 text-balance">
            <p>
              We stand behind our products with a comprehensive 30-day return
              policy. If you&apos;re not completely satisfied, simply return the
              item in its original condition.
            </p>
            <p>
              Our hassle-free return process includes free return shipping and
              full refunds processed within 48 hours of receiving the returned
              item.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <ProductReview />
      <ProductReview
        rating={3.5}
        reviewerName="John Keynes"
        reviewTitle="Just above average. Nothing special"
      />
    </div>
  );
}
