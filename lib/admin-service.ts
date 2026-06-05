import { createAdminClient } from "@/lib/supabase/admin";
import { mapDbToProduct } from "@/lib/products-service";
import type { Product } from "@/lib/products";

export interface AdminUser {
  id: string;
  email: string;
  role: string;
  createdAt: string;
  orderCount: number;
  totalSpent: number;
}

export interface AdminOrderItem {
  id: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  color: string | null;
}

export interface AdminOrder {
  id: string;
  invoiceNumber: string;
  userId: string;
  userEmail: string;
  status: "paid" | "pending" | "refunded" | "cancelled";
  subtotal: number;
  shipping: number;
  total: number;
  createdAt: string;
  items: AdminOrderItem[];
}

export interface AdminStats {
  totalProducts: number;
  totalUsers: number;
  totalOrders: number;
  totalRevenue: number;
  pendingInvoices: number;
  bestsellers: Product[];
  newArrivals: Product[];
  saleProducts: Product[];
  badgeCounts: { bestseller: number; new: number; sale: number };
  recentOrders: AdminOrder[];
}

function isConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

export async function fetchAdminProducts(): Promise<Product[]> {
  if (!isConfigured()) return [];
  const supabase = createAdminClient();
  const { data } = await supabase.from("products").select("*").order("created_at", { ascending: false });
  return (data ?? []).map((row) => mapDbToProduct(row));
}

export async function fetchAdminOrders(): Promise<AdminOrder[]> {
  if (!isConfigured()) return [];
  const supabase = createAdminClient();

  const { data: orders } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .order("created_at", { ascending: false });

  if (!orders) return [];

  return orders.map((o) => ({
    id: o.id,
    invoiceNumber: o.invoice_number,
    userId: o.user_id,
    userEmail: o.user_email ?? "Unknown",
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

export async function fetchAdminUsers(): Promise<AdminUser[]> {
  if (!isConfigured()) return [];
  const supabase = createAdminClient();

  const { data: profiles } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  const { data: orders } = await supabase
    .from("orders")
    .select("user_id, total, status");

  if (!profiles) return [];

  return profiles.map((p) => {
    const userOrders = (orders ?? []).filter(
      (o) => o.user_id === p.id && o.status === "paid"
    );
    return {
      id: p.id,
      email: p.email ?? "—",
      role: p.role,
      createdAt: p.created_at,
      orderCount: userOrders.length,
      totalSpent: userOrders.reduce((sum, o) => sum + Number(o.total), 0),
    };
  });
}

export async function fetchAdminStats(): Promise<AdminStats> {
  const [products, users, orders] = await Promise.all([
    fetchAdminProducts(),
    fetchAdminUsers(),
    fetchAdminOrders(),
  ]);

  const paidOrders = orders.filter((o) => o.status === "paid");
  const pendingInvoices = orders.filter((o) => o.status === "pending").length;

  return {
    totalProducts: products.length,
    totalUsers: users.length,
    totalOrders: orders.length,
    totalRevenue: paidOrders.reduce((sum, o) => sum + o.total, 0),
    pendingInvoices,
    bestsellers: products.filter((p) => p.badge === "Bestseller"),
    newArrivals: products.filter((p) => p.badge === "New"),
    saleProducts: products.filter((p) => p.badge === "Sale"),
    badgeCounts: {
      bestseller: products.filter((p) => p.badge === "Bestseller").length,
      new: products.filter((p) => p.badge === "New").length,
      sale: products.filter((p) => p.badge === "Sale").length,
    },
    recentOrders: orders.slice(0, 5),
  };
}
