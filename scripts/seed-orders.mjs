import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { createClient } from "@supabase/supabase-js";

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadEnv() {
  const content = readFileSync(join(__dirname, "..", ".env.local"), "utf-8");
  const env = {};
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    env[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim();
  }
  return env;
}

async function main() {
  const env = loadEnv();
  const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, email")
    .eq("email", "user@gmail.com")
    .single();

  if (!profile) {
    console.error("user@gmail.com profile not found. Run npm run seed:users first.");
    process.exit(1);
  }

  const { data: products } = await supabase.from("products").select("id, name, price").limit(3);
  if (!products?.length) {
    console.error("No products found. Seed products first.");
    process.exit(1);
  }

  const { count } = await supabase.from("orders").select("*", { count: "exact", head: true });
  if (count > 0) {
    console.log(`Orders already exist (${count}). Skipping seed.`);
    return;
  }

  const orders = [
    {
      user_id: profile.id,
      user_email: profile.email,
      invoice_number: "INV-2026-001",
      status: "paid",
      subtotal: products[0].price + (products[1]?.price ?? 0),
      shipping: 0,
      total: products[0].price + (products[1]?.price ?? 0),
      items: [
        { product_id: products[0].id, product_name: products[0].name, quantity: 1, unit_price: products[0].price, color: "#1a1a2e" },
        ...(products[1] ? [{ product_id: products[1].id, product_name: products[1].name, quantity: 1, unit_price: products[1].price, color: "#c0c0c0" }] : []),
      ],
    },
    {
      user_id: profile.id,
      user_email: profile.email,
      invoice_number: "INV-2026-002",
      status: "pending",
      subtotal: products[2]?.price ?? products[0].price,
      shipping: 15,
      total: (products[2]?.price ?? products[0].price) + 15,
      items: [
        { product_id: products[2]?.id ?? products[0].id, product_name: products[2]?.name ?? products[0].name, quantity: 1, unit_price: products[2]?.price ?? products[0].price, color: "#2d4a3e" },
      ],
    },
  ];

  for (const order of orders) {
    const { items, ...orderData } = order;
    const { data: created, error } = await supabase.from("orders").insert(orderData).select("id").single();
    if (error) throw new Error(error.message);

    const { error: itemsError } = await supabase.from("order_items").insert(
      items.map((item) => ({ ...item, order_id: created.id }))
    );
    if (itemsError) throw new Error(itemsError.message);
    console.log(`Created order ${order.invoice_number}`);
  }

  console.log("Done seeding orders.");
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
