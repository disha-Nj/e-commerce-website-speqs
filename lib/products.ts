export type FrameShape = "round" | "square" | "aviator" | "cat-eye" | "wayfarer";
export type FrameMaterial = "titanium" | "acetate" | "TR90";
export type ProductBadge = "New" | "Bestseller" | "Sale";

export interface ProductSpecs {
  lensWidth: string;
  bridgeWidth: string;
  templeLength: string;
  frameWeight: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  colors: string[];
  shape: FrameShape;
  material: FrameMaterial;
  images: string[];
  description: string;
  specs: ProductSpecs;
  rating: number;
  reviewCount: number;
  badge?: ProductBadge;
}

export const products: Product[] = [
  {
    id: "1",
    slug: "aurora-titanium",
    name: "Aurora Titanium",
    brand: "SPEQS",
    price: 289,
    originalPrice: 349,
    colors: ["#1a1a2e", "#c0c0c0", "#2d4a3e"],
    shape: "round",
    material: "titanium",
    images: [
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",
      "https://images.unsplash.com/photo-1577803645773-f964705096ce?w=800&q=80",
    ],
    description:
      "Ultra-lightweight titanium frames with a minimalist round silhouette. Engineered for all-day comfort with adjustable nose pads and spring hinges.",
    specs: { lensWidth: "49mm", bridgeWidth: "20mm", templeLength: "145mm", frameWeight: "18g" },
    rating: 4.9,
    reviewCount: 128,
    badge: "Bestseller",
  },
  {
    id: "2",
    slug: "midnight-aviator",
    name: "Midnight Aviator",
    brand: "SPEQS",
    price: 249,
    colors: ["#0f0f23", "#b8860b", "#4a3728"],
    shape: "aviator",
    material: "titanium",
    images: [
      "https://images.unsplash.com/photo-1572635196233-39b4b1ff4e8c?w=800&q=80",
      "https://images.unsplash.com/photo-1572635196233-39b4b1ff4e8c?w=800&q=80",
      "https://images.unsplash.com/photo-1509695507497-903aff118b51?w=800&q=80",
    ],
    description:
      "Classic aviator reimagined in premium titanium. Double bridge design with gradient lenses and anti-reflective coating.",
    specs: { lensWidth: "58mm", bridgeWidth: "14mm", templeLength: "140mm", frameWeight: "22g" },
    rating: 4.8,
    reviewCount: 94,
    badge: "New",
  },
  {
    id: "3",
    slug: "velvet-cat-eye",
    name: "Velvet Cat-Eye",
    brand: "SPEQS",
    price: 199,
    originalPrice: 259,
    colors: ["#2c1810", "#8b4513", "#1a0a2e"],
    shape: "cat-eye",
    material: "acetate",
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
      "https://images.unsplash.com/photo-1591076482161-42ce6e5c2b1d?w=800&q=80",
      "https://images.unsplash.com/photo-1556306534-0f09f537fa8f?w=800&q=80",
    ],
    description:
      "Bold cat-eye frames crafted from Italian acetate. Hand-polished finish with subtle gradient temples for a luxurious feel.",
    specs: { lensWidth: "52mm", bridgeWidth: "18mm", templeLength: "140mm", frameWeight: "28g" },
    rating: 4.7,
    reviewCount: 76,
    badge: "Sale",
  },
  {
    id: "4",
    slug: "nebula-wayfarer",
    name: "Nebula Wayfarer",
    brand: "SPEQS",
    price: 219,
    colors: ["#1e1e3f", "#3d3d5c", "#0d1b2a"],
    shape: "wayfarer",
    material: "acetate",
    images: [
      "https://images.unsplash.com/photo-1473496169514-62c933ce2914?w=800&q=80",
      "https://images.unsplash.com/photo-1563906267088-b029fe777111?w=800&q=80",
      "https://images.unsplash.com/photo-1582555172866-f73bb12a7ab1?w=800&q=80",
    ],
    description:
      "Iconic wayfarer shape with a modern twist. Chunky acetate construction and keyhole bridge for timeless style.",
    specs: { lensWidth: "51mm", bridgeWidth: "22mm", templeLength: "150mm", frameWeight: "32g" },
    rating: 4.6,
    reviewCount: 112,
  },
  {
    id: "5",
    slug: "prism-square",
    name: "Prism Square",
    brand: "SPEQS",
    price: 179,
    colors: ["#2b2d42", "#8d99ae", "#1b263b"],
    shape: "square",
    material: "TR90",
    images: [
      "https://images.unsplash.com/photo-1556306534-38d0ae4bce4d?w=800&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
    ],
    description:
      "Geometric square frames in flexible TR90 material. Lightweight yet durable with integrated blue light filtering lenses.",
    specs: { lensWidth: "54mm", bridgeWidth: "19mm", templeLength: "145mm", frameWeight: "20g" },
    rating: 4.5,
    reviewCount: 58,
    badge: "New",
  },
  {
    id: "6",
    slug: "eclipse-round",
    name: "Eclipse Round",
    brand: "SPEQS",
    price: 269,
    colors: ["#0a0a0a", "#4a4a6a", "#1a3a4a"],
    shape: "round",
    material: "titanium",
    images: [
      "https://images.unsplash.com/photo-1591076482161-42ce6e5c2b1d?w=800&q=80",
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",
    ],
    description:
      "Perfectly circular titanium frames with a slim profile. Ideal for both prescription and sun lenses.",
    specs: { lensWidth: "46mm", bridgeWidth: "21mm", templeLength: "142mm", frameWeight: "16g" },
    rating: 4.8,
    reviewCount: 89,
  },
  {
    id: "7",
    slug: "cosmos-aviator",
    name: "Cosmos Aviator",
    brand: "SPEQS",
    price: 299,
    originalPrice: 359,
    colors: ["#1a1a40", "#ffd700", "#2f4f4f"],
    shape: "aviator",
    material: "titanium",
    images: [
      "https://images.unsplash.com/photo-1572635196233-39b4b1ff4e8c?w=800&q=80",
      "https://images.unsplash.com/photo-1572635196233-39b4b1ff4e8c?w=800&q=80",
      "https://images.unsplash.com/photo-1509695507497-903aff118b51?w=800&q=80",
    ],
    description:
      "Premium double-bridge aviator with polarized lenses. Gold accents and matte titanium temples.",
    specs: { lensWidth: "59mm", bridgeWidth: "15mm", templeLength: "138mm", frameWeight: "24g" },
    rating: 4.9,
    reviewCount: 156,
    badge: "Bestseller",
  },
  {
    id: "8",
    slug: "luna-cat-eye",
    name: "Luna Cat-Eye",
    brand: "SPEQS",
    price: 189,
    colors: ["#3c1361", "#1a0a2e", "#4a0e4e"],
    shape: "cat-eye",
    material: "acetate",
    images: [
      "https://images.unsplash.com/photo-1556306534-0f09f537fa8f?w=800&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
      "https://images.unsplash.com/photo-1591076482161-42ce6e5c2b1d?w=800&q=80",
    ],
    description:
      "Elegant upswept cat-eye with crystal-clear acetate temples. A statement piece for evening wear.",
    specs: { lensWidth: "50mm", bridgeWidth: "17mm", templeLength: "138mm", frameWeight: "26g" },
    rating: 4.6,
    reviewCount: 43,
  },
  {
    id: "9",
    slug: "orbit-wayfarer",
    name: "Orbit Wayfarer",
    brand: "SPEQS",
    price: 209,
    colors: ["#16213e", "#0f3460", "#533483"],
    shape: "wayfarer",
    material: "TR90",
    images: [
      "https://images.unsplash.com/photo-1563906267088-b029fe777111?w=800&q=80",
      "https://images.unsplash.com/photo-1473496169514-62c933ce2914?w=800&q=80",
      "https://images.unsplash.com/photo-1582555172866-f73bb12a7ab1?w=800&q=80",
    ],
    description:
      "Sport-inspired wayfarer in flexible TR90. Rubberized temple tips for secure fit during active lifestyles.",
    specs: { lensWidth: "53mm", bridgeWidth: "20mm", templeLength: "148mm", frameWeight: "22g" },
    rating: 4.4,
    reviewCount: 67,
    badge: "Sale",
  },
  {
    id: "10",
    slug: "stellar-square",
    name: "Stellar Square",
    brand: "SPEQS",
    price: 239,
    colors: ["#1b1b2f", "#6c757d", "#343a40"],
    shape: "square",
    material: "titanium",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
      "https://images.unsplash.com/photo-1556306534-38d0ae4bce4d?w=800&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
    ],
    description:
      "Sharp-edged square frames in brushed titanium. Ultra-thin rims with a sophisticated matte finish.",
    specs: { lensWidth: "55mm", bridgeWidth: "18mm", templeLength: "144mm", frameWeight: "19g" },
    rating: 4.7,
    reviewCount: 81,
  },
  {
    id: "11",
    slug: "horizon-round",
    name: "Horizon Round",
    brand: "SPEQS",
    price: 159,
    colors: ["#2d3436", "#636e72", "#0984e3"],
    shape: "round",
    material: "TR90",
    images: [
      "https://images.unsplash.com/photo-1577803645773-f964705096ce?w=800&q=80",
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",
    ],
    description:
      "Entry-level round frames with premium feel. TR90 construction offers flexibility and impact resistance.",
    specs: { lensWidth: "48mm", bridgeWidth: "20mm", templeLength: "140mm", frameWeight: "21g" },
    rating: 4.3,
    reviewCount: 34,
    badge: "New",
  },
  {
    id: "12",
    slug: "zenith-aviator",
    name: "Zenith Aviator",
    brand: "SPEQS",
    price: 319,
    colors: ["#0d1117", "#21262d", "#30363d"],
    shape: "aviator",
    material: "titanium",
    images: [
      "https://images.unsplash.com/photo-1509695507497-903aff118b51?w=800&q=80",
      "https://images.unsplash.com/photo-1572635196233-39b4b1ff4e8c?w=800&q=80",
      "https://images.unsplash.com/photo-1572635196233-39b4b1ff4e8c?w=800&q=80",
    ],
    description:
      "The pinnacle of aviator design. Hand-finished titanium with Carl Zeiss lenses and leather case included.",
    specs: { lensWidth: "60mm", bridgeWidth: "16mm", templeLength: "142mm", frameWeight: "23g" },
    rating: 5.0,
    reviewCount: 201,
    badge: "Bestseller",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.badge === "Bestseller" || p.badge === "New").slice(0, 4);
}

export function getRelatedProducts(slug: string): Product[] {
  const product = getProductBySlug(slug);
  if (!product) return products.slice(0, 4);
  return products.filter((p) => p.slug !== slug && p.shape === product.shape).slice(0, 4);
}
