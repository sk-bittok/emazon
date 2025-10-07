export interface ProductType {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  rating?: number;
  reviewCount?: number;
  images: Record<string, string>;
  colours: string[];
  sizes: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  discount?: number;
  freeShipping?: boolean;
  // use for filtering purposes
  category: string;
  age: "adult" | "children" | "both";
  sex?: "male" | "female" | "unisex";
}
