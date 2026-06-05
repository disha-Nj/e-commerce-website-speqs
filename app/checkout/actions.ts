"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export interface CheckoutItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  color: string;
}

export interface PlaceOrderInput {
  items: CheckoutItem[];
  subtotal: number;
  shipping: number;
  total: number;
  email: string;
  shippingAddress?: {
    address?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
  };
}

export async function placeOrder(input: PlaceOrderInput) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const invoiceNumber = `INV-${Date.now().toString(36).toUpperCase()}`;
    const userEmail = user?.email ?? input.email;
    const admin = createAdminClient();

    const { data: order, error: orderError } = await admin
      .from("orders")
      .insert({
        user_id: user?.id ?? null,
        user_email: userEmail,
        invoice_number: invoiceNumber,
        status: "paid",
        subtotal: input.subtotal,
        shipping: input.shipping,
        total: input.total,
        shipping_address: input.shippingAddress ?? {},
      })
      .select("id")
      .single();

    if (orderError) return { error: orderError.message };

    const orderItems = input.items.map((item) => ({
      order_id: order.id,
      product_id: item.productId,
      product_name: item.productName,
      quantity: item.quantity,
      unit_price: item.unitPrice,
      color: item.color,
    }));

    const { error: itemsError } = await admin.from("order_items").insert(orderItems);
    if (itemsError) return { error: itemsError.message };

    revalidatePath("/profile");
    revalidatePath("/admin");

    return { success: true, invoiceNumber, orderId: order.id };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to place order" };
  }
}
