import { redirect } from "next/navigation";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import {
  fetchAdminProducts,
  fetchAdminStats,
  fetchAdminUsers,
  fetchAdminOrders,
} from "@/lib/admin-service";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata = {
  title: "Admin — SPEQS",
  description: "Manage SPEQS store",
};

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?redirect=/admin");

  const adminEmail = process.env.ADMIN_EMAIL;
  if (adminEmail && user.email !== adminEmail) redirect("/");

  const [products, stats, users, orders] = await Promise.all([
    fetchAdminProducts(),
    fetchAdminStats(),
    fetchAdminUsers(),
    fetchAdminOrders(),
  ]);

  return (
    <Suspense>
      <AdminShell
        userEmail={user.email ?? ""}
        products={products}
        stats={stats}
        users={users}
        orders={orders}
      />
    </Suspense>
  );
}
