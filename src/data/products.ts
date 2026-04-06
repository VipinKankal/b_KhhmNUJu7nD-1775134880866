export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  category: "men" | "women"
  subcategory: string
  description: string
  sizes: string[]
  colors: { name: string; hex: string }[]
  isBest?: boolean
  isNew?: boolean
  isSale?: boolean
}

export const products: Product[] = [
  // Women's Products
  {
    id: "w1",
    name: "Cambell Jacket (2colors)",
    price: 89.00,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "outer",
    description: "A stylish and versatile jacket perfect for any occasion. Made with premium quality fabric for lasting comfort.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Lavender", hex: "#B4A7D6" },
      { name: "Cream", hex: "#F5F5DC" },
    ],
    isNew: true,
  },
  {
    id: "w2",
    name: "Plop Hood Sweatshirt (2colors)",
    price: 65.00,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "top",
    description: "Comfortable oversized hood sweatshirt with a relaxed fit. Perfect for casual everyday wear.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Blue", hex: "#00BFFF" },
      { name: "Pink", hex: "#FFB6C1" },
    ],
    isNew: true,
  },
  {
    id: "w3",
    name: "Jellow Pants (2colors)",
    price: 78.00,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "pants",
    description: "Wide-leg pants with a comfortable high waist. Elegant and comfortable for all-day wear.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Navy", hex: "#000080" },
      { name: "Beige", hex: "#F5F5DC" },
    ],
    isNew: true,
  },
  {
    id: "w4",
    name: "Hammy Sleeveless",
    price: 42.00,
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "top",
    description: "Elegant sleeveless top with a flattering silhouette. Perfect for layering or wearing alone.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Gray", hex: "#808080" },
      { name: "White", hex: "#FFFFFF" },
    ],
    isNew: true,
  },
  {
    id: "w5",
    name: "Seren Tee (3colors)",
    price: 39.30,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1525171254930-643fc658b64e?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "top",
    description: "Classic tee with a modern twist. Soft cotton fabric for everyday comfort.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Gray", hex: "#808080" },
      { name: "White", hex: "#FFFFFF" },
      { name: "Black", hex: "#000000" },
    ],
    isBest: true,
  },
  {
    id: "w6",
    name: "Tempo Jumper (Ice Blue)",
    price: 95.70,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "knitwear",
    description: "Cozy knit jumper in a beautiful ice blue color. Perfect for cooler days.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Ice Blue", hex: "#A5F2F3" },
    ],
    isBest: true,
  },
  {
    id: "w7",
    name: "[Dearest] Sove Tee (4colors)",
    price: 36.80,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "top",
    description: "A premium quality tee from our Dearest collection. Soft and comfortable.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Cream", hex: "#F5F5DC" },
      { name: "Gray", hex: "#808080" },
      { name: "Navy", hex: "#000080" },
      { name: "Black", hex: "#000000" },
    ],
    isBest: true,
  },
  {
    id: "w8",
    name: "Journal Jumper (2colors)",
    price: 83.50,
    image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "knitwear",
    description: "Elegant knit jumper with unique detailing. A wardrobe essential.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Ivory", hex: "#FFFFF0" },
    ],
    isBest: true,
  },
  {
    id: "w9",
    name: "Bramble Jumper (Khaki)",
    price: 72.40,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "knitwear",
    description: "Relaxed fit jumper in earthy khaki tones.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Khaki", hex: "#C3B091" },
    ],
  },
  {
    id: "w10",
    name: "Galiotto Jumper (Salt)",
    price: 78.10,
    image: "https://images.unsplash.com/photo-1525450824786-227cbef70703?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1525450824786-227cbef70703?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "knitwear",
    description: "Premium quality jumper with a classic design.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Salt", hex: "#FAFAFA" },
    ],
  },
  {
    id: "w11",
    name: "Verda Skirt",
    price: 58.70,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0uj7a?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0uj7a?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "skirt",
    description: "Elegant midi skirt perfect for any occasion.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Navy", hex: "#000080" },
    ],
  },
  {
    id: "w12",
    name: "Koko Blouse Top",
    price: 51.00,
    originalPrice: 68.00,
    image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "shirt",
    description: "Elegant blouse with feminine details.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "White", hex: "#FFFFFF" },
    ],
    isSale: true,
  },

  // Men's Products
  {
    id: "m1",
    name: "Classic Oxford Shirt",
    price: 68.00,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop",
    ],
    category: "men",
    subcategory: "shirt",
    description: "A timeless Oxford shirt made from premium cotton. Perfect for both casual and formal occasions.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Light Blue", hex: "#ADD8E6" },
      { name: "Navy", hex: "#000080" },
    ],
    isNew: true,
  },
  {
    id: "m2",
    name: "Wool Blend Blazer",
    price: 189.00,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&h=800&fit=crop",
    ],
    category: "men",
    subcategory: "outer",
    description: "Sophisticated wool blend blazer with a modern slim fit. Ideal for business or evening wear.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal", hex: "#36454F" },
      { name: "Navy", hex: "#000080" },
    ],
    isBest: true,
  },
  {
    id: "m3",
    name: "Slim Fit Chinos",
    price: 72.00,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop",
    ],
    category: "men",
    subcategory: "pants",
    description: "Classic slim fit chinos made from stretch cotton for all-day comfort.",
    sizes: ["28", "30", "32", "34", "36"],
    colors: [
      { name: "Khaki", hex: "#C3B091" },
      { name: "Navy", hex: "#000080" },
      { name: "Black", hex: "#000000" },
    ],
    isNew: true,
  },
  {
    id: "m4",
    name: "Merino Wool Sweater",
    price: 98.00,
    image: "https://images.unsplash.com/photo-1638643391904-9b551ba91eaa?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1638643391904-9b551ba91eaa?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=600&h=800&fit=crop",
    ],
    category: "men",
    subcategory: "knitwear",
    description: "Luxuriously soft merino wool sweater. Breathable and perfect for layering.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Burgundy", hex: "#800020" },
      { name: "Gray", hex: "#808080" },
      { name: "Navy", hex: "#000080" },
    ],
    isBest: true,
  },
  {
    id: "m5",
    name: "Leather Bomber Jacket",
    price: 245.00,
    originalPrice: 320.00,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=600&h=800&fit=crop",
    ],
    category: "men",
    subcategory: "outer",
    description: "Premium leather bomber jacket with a classic silhouette. A timeless investment piece.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Brown", hex: "#964B00" },
    ],
    isSale: true,
  },
  {
    id: "m6",
    name: "Casual Linen Shirt",
    price: 58.00,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop",
    ],
    category: "men",
    subcategory: "shirt",
    description: "Relaxed linen shirt perfect for warm weather. Breathable and comfortable.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Beige", hex: "#F5F5DC" },
    ],
  },
  {
    id: "m7",
    name: "Denim Jacket",
    price: 95.00,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&h=800&fit=crop",
    ],
    category: "men",
    subcategory: "outer",
    description: "Classic denim jacket with a modern fit.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Indigo", hex: "#3F51B5" },
      { name: "Light Wash", hex: "#A5C8E1" },
    ],
    isNew: true,
  },
  {
    id: "m8",
    name: "Cotton Polo Shirt",
    price: 45.00,
    image: "https://images.unsplash.com/photo-1625910513413-5fc5e88a326a?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1625910513413-5fc5e88a326a?w=600&h=800&fit=crop",
    ],
    category: "men",
    subcategory: "top",
    description: "Classic cotton polo shirt for a smart casual look.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Navy", hex: "#000080" },
      { name: "Green", hex: "#228B22" },
    ],
    isBest: true,
  },
  {
    id: "m9",
    name: "Premium Henley Shirt",
    price: 52.00,
    image: "https://images.unsplash.com/photo-1518006675266-23910f4e32ca?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1518006675266-23910f4e32ca?w=600&h=800&fit=crop",
    ],
    category: "men",
    subcategory: "top",
    description: "Comfortable henley shirt with a timeless design. Perfect for layering or wearing alone.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Cream", hex: "#F5F5DC" },
      { name: "Navy", hex: "#000080" },
    ],
    isNew: true,
  },
  {
    id: "m10",
    name: "Cargo Pants",
    price: 85.00,
    image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=600&h=800&fit=crop",
    ],
    category: "men",
    subcategory: "pants",
    description: "Functional cargo pants with multiple pockets. Versatile and comfortable for everyday wear.",
    sizes: ["28", "30", "32", "34", "36"],
    colors: [
      { name: "Olive", hex: "#808000" },
      { name: "Black", hex: "#000000" },
    ],
  },
  {
    id: "w13",
    name: "Wrap Dress",
    price: 92.00,
    image: "https://images.unsplash.com/photo-1612336307429-8a88e8d08dbb?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1612336307429-8a88e8d08dbb?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "dress",
    description: "Elegant wrap dress that flatters all body types. Perfect for both casual and formal events.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Burgundy", hex: "#800020" },
    ],
    isNew: true,
  },
  {
    id: "w14",
    name: "Linen Blend Shirt",
    price: 68.00,
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "shirt",
    description: "Breathable linen blend shirt perfect for warm weather. Comfortable and stylish.",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Sand", hex: "#C2B280" },
    ],
  },
  {
    id: "w15",
    name: "Utility Jacket",
    price: 125.00,
    image: "https://images.unsplash.com/photo-1539533057440-7814bae20c69?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1539533057440-7814bae20c69?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "outer",
    description: "Functional utility jacket with multiple pockets. Modern and practical design.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Olive", hex: "#808000" },
      { name: "Tan", hex: "#D2B48C" },
    ],
    isNew: true,
  },
  {
    id: "w16",
    name: "Wide Leg Jeans",
    price: 79.00,
    image: "https://images.unsplash.com/photo-1542272406-74bef56dfe6d?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542272406-74bef56dfe6d?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "pants",
    description: "Comfortable wide-leg jeans with a contemporary fit. Classic style for every occasion.",
    sizes: ["24", "26", "28", "30"],
    colors: [
      { name: "Dark Blue", hex: "#1E3A8A" },
      { name: "Black", hex: "#000000" },
    ],
    isBest: true,
  },
  {
    id: "w17",
    name: "Ribbed Cardigan",
    price: 88.00,
    image: "https://images.unsplash.com/photo-1591028062966-6cbe1a88fb1f?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1591028062966-6cbe1a88fb1f?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "knitwear",
    description: "Soft ribbed cardigan perfect for layering. Versatile and timeless piece.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Cream", hex: "#F5F5DC" },
      { name: "Chocolate", hex: "#D2691E" },
      { name: "Charcoal", hex: "#36454F" },
    ],
    isNew: true,
  },
  {
    id: "w18",
    name: "Satin Camisole",
    price: 45.00,
    image: "https://images.unsplash.com/photo-1515995866535-0f6b3f42a4e9?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1515995866535-0f6b3f42a4e9?w=600&h=800&fit=crop",
    ],
    category: "women",
    subcategory: "top",
    description: "Luxurious satin camisole. Perfect for layering or wearing as a standalone piece.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Ivory", hex: "#FFFFF0" },
      { name: "Rose", hex: "#FF007F" },
      { name: "Sage", hex: "#9DC183" },
    ],
    isBest: true,
  },
  {
    id: "m11",
    name: "Crew Neck Sweater",
    price: 72.00,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop",
    ],
    category: "men",
    subcategory: "knitwear",
    description: "Classic crew neck sweater in premium knit. Perfect for a polished casual look.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Gray", hex: "#808080" },
      { name: "Navy", hex: "#000080" },
    ],
  },
  {
    id: "m12",
    name: "Shorts Collection",
    price: 48.00,
    originalPrice: 64.00,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=800&fit=crop",
    ],
    category: "men",
    subcategory: "pants",
    description: "Comfortable shorts perfect for summer. Available in various colors and sizes.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Khaki", hex: "#C3B091" },
      { name: "Navy", hex: "#000080" },
      { name: "Black", hex: "#000000" },
    ],
    isSale: true,
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(category: "men" | "women"): Product[] {
  return products.filter((p) => p.category === category)
}

export function getProductsBySubcategory(category: "men" | "women", subcategory: string): Product[] {
  return products.filter((p) => p.category === category && p.subcategory === subcategory)
}

export function getBestProducts(): Product[] {
  return products.filter((p) => p.isBest)
}

export function getNewProducts(): Product[] {
  return products.filter((p) => p.isNew)
}

export function getSaleProducts(): Product[] {
  return products.filter((p) => p.isSale)
}
