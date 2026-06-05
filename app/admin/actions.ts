"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { mapProductToDb } from "@/lib/products-service";
import type { Product, FrameShape, FrameMaterial, ProductBadge } from "@/lib/products";

export interface ProductFormData {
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
  lensWidth: string;
  bridgeWidth: string;
  templeLength: string;
  frameWeight: string;
  rating: number;
  reviewCount: number;
  badge?: ProductBadge;
}

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Unauthorized");

  const adminEmail = process.env.ADMIN_EMAIL;
  if (adminEmail && user.email !== adminEmail) {
    throw new Error("Forbidden: admin access only");
  }

  return supabase;
}

export async function createProduct(data: ProductFormData) {
  try {
  const supabase = await requireAdmin();

  const product: Partial<Product> & { slug: string; name: string; price: number } = {
    slug: data.slug,
    name: data.name,
    brand: data.brand,
    price: data.price,
    originalPrice: data.originalPrice,
    colors: data.colors,
    shape: data.shape,
    material: data.material,
    images: data.images,
    description: data.description,
    specs: {
      lensWidth: data.lensWidth,
      bridgeWidth: data.bridgeWidth,
      templeLength: data.templeLength,
      frameWeight: data.frameWeight,
    },
    rating: data.rating,
    reviewCount: data.reviewCount,
    badge: data.badge || undefined,
  };

  const { error } = await supabase.from("products").insert(mapProductToDb(product));

  if (error) return { error: error.message };

  revalidatePath("/admin");
  revalidatePath("/shop");
  revalidatePath("/");
  return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to create product" };
  }
}

export async function updateProduct(id: string, data: ProductFormData) {
  try {
  const supabase = await requireAdmin();

  const product: Partial<Product> & { slug: string; name: string; price: number } = {
    slug: data.slug,
    name: data.name,
    brand: data.brand,
    price: data.price,
    originalPrice: data.originalPrice,
    colors: data.colors,
    shape: data.shape,
    material: data.material,
    images: data.images,
    description: data.description,
    specs: {
      lensWidth: data.lensWidth,
      bridgeWidth: data.bridgeWidth,
      templeLength: data.templeLength,
      frameWeight: data.frameWeight,
    },
    rating: data.rating,
    reviewCount: data.reviewCount,
    badge: data.badge || undefined,
  };

  const { error } = await supabase
    .from("products")
    .update(mapProductToDb(product))
    .eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/admin");
  revalidatePath("/shop");
  revalidatePath(`/shop/${data.slug}`);
  revalidatePath("/");
  return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to update product" };
  }
}

export async function deleteProduct(id: string) {
  try {
  const supabase = await requireAdmin();

  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/admin");
  revalidatePath("/shop");
  revalidatePath("/");
  return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to delete product" };
  }
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/");
}
