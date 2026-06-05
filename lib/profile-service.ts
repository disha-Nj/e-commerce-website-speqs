import { createClient } from "@/lib/supabase/server";
import type { AdminOrder } from "@/lib/admin-service";

export interface UserProfile {
  id: string;
  email: string;
  role: string;
  fullName: string | null;
  phone: string | null;
  bio: string | null;
  avatarUrl: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  country: string | null;
  createdAt: string;
  updatedAt: string | null;
}

interface DbProfile {
  id: string;
  email: string | null;
  role: string;
  full_name: string | null;
  phone: string | null;
  bio: string | null;
  avatar_url: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  country: string | null;
  created_at: string;
  updated_at: string | null;
}

export function mapDbToProfile(row: DbProfile): UserProfile {
  return {
    id: row.id,
    email: row.email ?? "",
    role: row.role,
    fullName: row.full_name,
    phone: row.phone,
    bio: row.bio,
    avatarUrl: row.avatar_url,
    address: row.address,
    city: row.city,
    state: row.state,
    zip: row.zip,
    country: row.country,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function fetchUserProfile(userId: string): Promise<UserProfile | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (error || !data) return null;
  return mapDbToProfile(data as DbProfile);
}

export async function fetchUserOrders(userId: string): Promise<AdminOrder[]> {
  const supabase = await createClient();
  const { data: orders } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (!orders) return [];

  return orders.map((o) => ({
    id: o.id,
    invoiceNumber: o.invoice_number,
    userId: o.user_id,
    userEmail: o.user_email ?? "",
    status: o.status,
    subtotal: Number(o.subtotal),
    shipping: Number(o.shipping),
    total: Number(o.total),
    createdAt: o.created_at,
    items: (o.order_items ?? []).map((item: {
      id: string;
      product_name: string;
      quantity: number;
      unit_price: number;
      color: string | null;
    }) => ({
      id: item.id,
      productName: item.product_name,
      quantity: item.quantity,
      unitPrice: Number(item.unit_price),
      color: item.color,
    })),
  }));
}
