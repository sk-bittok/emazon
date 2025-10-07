import type { ProductType } from "@/types/product";

export const mockProducts: ProductType[] = [
  {
    id: "439fadaf-c2e6-40f7-adf6-46d00fdff9b5",
    name: "Nike Air Force",
    price: 129.9,
    originalPrice: 169.9,
    rating: 4.7,
    reviewCount: 325,
    discount: 25,
    freeShipping: false,
    isNew: true,
    isBestSeller: true,
    colours: ["#1e293b", "#fff3f2", "#0ea5e9", "#f43f5e"],
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    images: {
      "#1e293b":
        "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.lL0GM1nmPthiqOZWU1nG8gHaE8%3Fcb%3D12%26pid%3DApi&f=1&ipt=b19cea21790a7f59bcf39aa031f557ddce9233e582306d3e58a2e4f78a42a1f0",
      "#fff3f2":
        "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fsneakerfreak.ru%2Fwp-content%2Fuploads%2F2021%2F05%2FNike-Air-Force-1-Shadow-Have-a-Nike-Day-1-696x488.jpg&f=1&nofb=1&ipt=4f627da5fa4b481766dd2550d871b8e41101b7114938a53d17255f63a02cc016",
      "#0ea5e9":
        "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fsneakernews.com%2Fwp-content%2Fuploads%2F2023%2F03%2Fnike-coast-air-force-1-low-los-angeles-FJ4434-491-2.jpg&f=1&nofb=1&ipt=f0e407b9bf23e3305c923d46f2a32a53a96dd556d67e13b5d507594a6eb0e845",
      "#f43f5e":
        "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fmedia.gq.com.mx%2Fphotos%2F6335dc5422c97ee0ad66e709%2Fmaster%2Fpass%2FNike-air-force-one-picante.jpg&f=1&nofb=1&ipt=21c3f9e63817f3f0dc8dcb8fcc88cf148fee67de09b8d40253f8b815f95e3d7f",
    },
    age: "both",
    category: "shoes",
    sex: "unisex",
  },
  {
    id: "c59e726f-7bbe-4654-af38-a5d6efc29e59",
    name: "Classic Cable Knit Jumper",
    price: 45.99,
    originalPrice: 65.99,
    rating: 4.5,
    reviewCount: 189,
    discount: 30,
    freeShipping: true,
    isNew: false,
    isBestSeller: true,
    colours: ["#065f46", "#065d32"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    images: {
      "#065f46":
        "https://plus.unsplash.com/premium_photo-1708275305451-1c28a9d2b29c?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "#065d32":
        "https://plus.unsplash.com/premium_photo-1733701621462-a74d3d408319?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    age: "both",
    category: "jumpers",
    sex: "unisex",
  },
  {
    id: "fe298ba0-b463-4950-8733-5b7169702511",
    name: "Premium Cotton Socks 3-Pack",
    price: 12.99,
    originalPrice: 12.99,
    rating: 4.8,
    reviewCount: 542,
    discount: 0,
    freeShipping: false,
    isNew: false,
    isBestSeller: true,
    colours: ["#000000", "#f5f5f5", "#6b7280"],
    sizes: ["S", "M", "L"],
    images: {
      "#000000":
        "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=1287&auto=format&fit=crop",
      "#f5f5f5":
        "https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?q=80&w=1287&auto=format&fit=crop",
      "#6b7280":
        "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=1287&auto=format&fit=crop",
    },
    age: "both",
    category: "socks",
    sex: "unisex",
  },
  {
    id: "79919c66-d36f-4caa-a3a3-10fb0a966760",
    name: "Pleated Midi Skirt",
    price: 38.99,
    originalPrice: 54.99,
    rating: 4.6,
    reviewCount: 267,
    discount: 29,
    freeShipping: true,
    isNew: true,
    isBestSeller: false,
    colours: ["#000000", "#831843", "#1e3a8a", "#78350f"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: {
      "#000000":
        "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1364&auto=format&fit=crop",
      "#831843":
        "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?q=80&w=1287&auto=format&fit=crop",
      "#1e3a8a":
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "#78350f":
        "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?q=80&w=1287&auto=format&fit=crop",
    },
    age: "adult",
    category: "skirts",
    sex: "female",
  },
  {
    id: "c02ea178-3690-4f92-821c-6d0bbdfe68d8",
    name: "Slim Fit Chino Trousers",
    price: 52.99,
    originalPrice: 79.99,
    rating: 4.4,
    reviewCount: 412,
    discount: 34,
    freeShipping: true,
    isNew: false,
    isBestSeller: true,
    colours: ["#18181b", "#4b5563", "#422006", "#1e3a8a"],
    sizes: ["28", "30", "32", "34", "36", "38"],
    images: {
      "#18181b":
        "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1287&auto=format&fit=crop",
      "#4b5563":
        "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1288&auto=format&fit=crop",
      "#422006":
        "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1288&auto=format&fit=crop",
      "#1e3a8a":
        "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1287&auto=format&fit=crop",
    },
    age: "adult",
    category: "trousers",
    sex: "male",
  },
  {
    id: "ca16f7cd-e981-4c48-8c8c-c7dca58e6686",
    name: "Oxford Button-Down Shirt",
    price: 42.99,
    originalPrice: 59.99,
    rating: 4.7,
    reviewCount: 338,
    discount: 28,
    freeShipping: false,
    isNew: false,
    isBestSeller: true,
    colours: ["#ffffff", "#3b82f6", "#f5f5f5", "#fecdd3"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: {
      "#ffffff":
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1288&auto=format&fit=crop",
      "#3b82f6":
        "https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=1287&auto=format&fit=crop",
      "#f5f5f5":
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1288&auto=format&fit=crop",
      "#fecdd3":
        "https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=1287&auto=format&fit=crop",
    },
    age: "adult",
    category: "shirts",
    sex: "male",
  },
  {
    id: "662d4a2d-f62a-44f4-80ed-fbf500cb618f",
    name: "Silk Touch Blouse",
    price: 48.99,
    originalPrice: 68.99,
    rating: 4.6,
    reviewCount: 221,
    discount: 29,
    freeShipping: true,
    isNew: true,
    isBestSeller: false,
    colours: ["#ffffff", "#000000", "#be123c", "#1e3a8a"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: {
      "#ffffff":
        "https://images.unsplash.com/photo-1686485237450-1fec16682579?q=80&w=728&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "#000000":
        "https://images.unsplash.com/photo-1530706651287-e499903d3df0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "#be123c":
        "https://images.unsplash.com/photo-1564362398157-912240269932?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE1fHxzaWxrJTIwdG91Y2glMjBibG91c2V8ZW58MHx8MHx8fDA%3D",
      "#1e3a8a":
        "https://images.unsplash.com/photo-1712196881076-857a9a6bde91?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    age: "adult",
    category: "blouses",
    sex: "female",
  },
  {
    id: "10e87bd6-d9f8-4d45-80bd-cf1e685c403d",
    name: "Essential Cotton T-Shirt",
    price: 18.99,
    originalPrice: 24.99,
    rating: 4.8,
    reviewCount: 891,
    discount: 24,
    freeShipping: false,
    isNew: false,
    isBestSeller: true,
    colours: ["#ffffff", "#000000", "#6b7280", "#1e3a8a"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    images: {
      "#ffffff":
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1280&auto=format&fit=crop",
      "#000000":
        "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1287&auto=format&fit=crop",
      "#6b7280":
        "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1287&auto=format&fit=crop",
      "#1e3a8a":
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1280&auto=format&fit=crop",
    },
    age: "both",
    category: "t-shirts",
    sex: "unisex",
  },
  {
    id: "e1ce0169-1e18-4566-91ef-7ba67f6727c3",
    name: "Merino Wool Crew Jumper",
    price: 79.99,
    originalPrice: 119.99,
    rating: 4.9,
    reviewCount: 156,
    discount: 33,
    freeShipping: true,
    isNew: false,
    isBestSeller: false,
    colours: ["#1e293b", "#78350f", "#4b5563", "#f5f5f5"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: {
      "#1e293b":
        "https://images.unsplash.com/photo-1604695573706-53170668f6a6?q=80&w=1364&auto=format&fit=crop",
      "#78350f":
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1372&auto=format&fit=crop",
      "#4b5563":
        "https://images.unsplash.com/photo-1604695573706-53170668f6a6?q=80&w=1364&auto=format&fit=crop",
      "#f5f5f5":
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1372&auto=format&fit=crop",
    },
    age: "adult",
    category: "jumpers",
    sex: "male",
  },
  {
    id: "3b946bf6-1f69-4cbb-ad7a-4dc1ca0b5f0d",
    name: "Wide Leg Linen Trousers",
    price: 56.99,
    originalPrice: 84.99,
    rating: 4.5,
    reviewCount: 198,
    discount: 33,
    freeShipping: true,
    isNew: true,
    isBestSeller: false,
    colours: ["#f5f5f5", "#000000", "#78350f", "#1e3a8a"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: {
      "#f5f5f5":
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1287&auto=format&fit=crop",
      "#000000":
        "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=1287&auto=format&fit=crop",
      "#78350f":
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1287&auto=format&fit=crop",
      "#1e3a8a":
        "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=1287&auto=format&fit=crop",
    },
    age: "adult",
    category: "trousers",
    sex: "female",
  },
  {
    id: "cd06a7f0-55db-4d17-820b-69b882fdee2d",
    name: "Graphic Print T-Shirt",
    price: 22.99,
    originalPrice: 32.99,
    rating: 4.4,
    reviewCount: 476,
    discount: 30,
    freeShipping: false,
    isNew: true,
    isBestSeller: true,
    colours: ["#000000", "#ffffff", "#1e3a8a", "#065f46"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: {
      "#000000":
        "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=1327&auto=format&fit=crop",
      "#ffffff":
        "https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1287&auto=format&fit=crop",
      "#1e3a8a":
        "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=1327&auto=format&fit=crop",
      "#065f46":
        "https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1287&auto=format&fit=crop",
    },
    age: "both",
    category: "t-shirts",
    sex: "unisex",
  },
  {
    id: "5b7bdda5-82da-43f0-9491-55485dd199c0",
    name: "Denim Mini Skirt",
    price: 34.99,
    originalPrice: 49.99,
    rating: 4.3,
    reviewCount: 312,
    discount: 30,
    freeShipping: false,
    isNew: false,
    isBestSeller: true,
    colours: ["#1e3a8a", "#18181b", "#f5f5f5"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: {
      "#1e3a8a":
        "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1364&auto=format&fit=crop",
      "#18181b":
        "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?q=80&w=1287&auto=format&fit=crop",
      "#f5f5f5":
        "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1364&auto=format&fit=crop",
    },
    age: "adult",
    category: "skirts",
    sex: "female",
  },
];
