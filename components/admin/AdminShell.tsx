"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import type { Product } from "@/lib/products";
import type { AdminStats, AdminUser, AdminOrder } from "@/lib/admin-service";
import { AdminSidebar, type AdminTab } from "./AdminSidebar";
import { DashboardTab } from "./DashboardTab";
import { ProductsTab } from "./ProductsTab";
import { UsersTab } from "./UsersTab";
import { BillingTab } from "./BillingTab";

interface AdminShellProps {
  userEmail: string;
  products: Product[];
  stats: AdminStats;
  users: AdminUser[];
  orders: AdminOrder[];
}

function AdminContent({ userEmail, products, stats, users, orders }: AdminShellProps) {
  const searchParams = useSearchParams();
  const tab = (searchParams.get("tab") as AdminTab) || "dashboard";

  return (
    <>
      {tab === "dashboard" && <DashboardTab stats={stats} />}
      {tab === "products" && <ProductsTab products={products} />}
      {tab === "users" && <UsersTab users={users} orders={orders} />}
      {tab === "billing" && <BillingTab orders={orders} />}
    </>
  );
}

export function AdminShell(props: AdminShellProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-[calc(100vh-5rem)]">
      <Suspense>
        <AdminSidebar
          userEmail={props.userEmail}
          collapsed={collapsed}
          onToggle={() => setCollapsed((c) => !c)}
        />
      </Suspense>
      <div className="flex-1 overflow-y-auto p-6 md:p-8">
        <Suspense>
          <AdminContent {...props} />
        </Suspense>
      </div>
    </div>
  );
}
