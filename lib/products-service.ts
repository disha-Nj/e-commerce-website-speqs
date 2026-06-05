import { createClient } from "@/lib/supabase/server";
import { sanitizeImageUrls } from "@/lib/utils";
import {
  products as staticProducts,
  type Product,
  type ProductBadge,
  type FrameShape,
  type FrameMaterial,
  type ProductSpecs,
} from "./products";

interface DbProduct {
  id: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  original_price: number | null;
  colors: string[];
  shape: FrameShape;
  material: FrameMaterial;
  images: string[];
  description: string;
  specs: ProductSpecs;
  rating: number;
  review_count: number;
  badge: ProductBadge | null;
}

export function mapDbToProduct(row: DbProduct): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    price: Number(row.price),
    originalPrice: row.original_price ? Number(row.original_price) : undefined,
    colors: row.colors ?? [],
    shape: row.shape,
    material: row.material,
    images: sanitizeImageUrls(row.images),
    description: row.description,
    specs: row.specs,
    rating: Number(row.rating),
    reviewCount: row.review_count,
    badge: row.badge ?? undefined,
  };
}

export function mapProductToDb(product: Partial<Product> & { slug: string; name: string; price: number }) {
  return {
    slug: product.slug,
    name: product.name,
    brand: product.brand ?? "SPEQS",
    price: product.price,
    original_price: product.originalPrice ?? null,
    colors: product.colors ?? [],
    shape: product.shape ?? "round",
    material: product.material ?? "acetate",
    images: sanitizeImageUrls(product.images ?? []),
    description: product.description ?? "",
    specs: product.specs ?? { lensWidth: "", bridgeWidth: "", templeLength: "", frameWeight: "" },
    rating: product.rating ?? 0,
    review_count: product.reviewCount ?? 0,
    badge: product.badge || null,
  };
}

function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function fetchProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured()) return staticProducts;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data?.length) return staticProducts;
    return data.map((row) => mapDbToProduct(row as DbProduct));
  } catch {
    return staticProducts;
  }
}

export async function fetchProductBySlug(slug: string): Promise<Product | undefined> {
  if (!isSupabaseConfigured()) {
    return staticProducts.find((p) => p.slug === slug);
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .single();

    if (error || !data) {
      return staticProducts.find((p) => p.slug === slug);
    }
    return mapDbToProduct(data as DbProduct);
  } catch {
    return staticProducts.find((p) => p.slug === slug);
  }
}

export async function fetchFeaturedProducts(): Promise<Product[]> {
  const all = await fetchProducts();
  return all.filter((p) => p.badge === "Bestseller" || p.badge === "New").slice(0, 4);
}

export async function fetchProductsForAdmin(): Promise<Product[]> {
  if (!isSupabaseConfigured()) return [];

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data) return [];
    return data.map((row) => mapDbToProduct(row as DbProduct));
  } catch {
    return [];
  }
}

export async function fetchRelatedProducts(slug: string): Promise<Product[]> {
  const all = await fetchProducts();
  const product = all.find((p) => p.slug === slug);
  if (!product) return all.slice(0, 4);
  return all.filter((p) => p.slug !== slug && p.shape === product.shape).slice(0, 4);
}
