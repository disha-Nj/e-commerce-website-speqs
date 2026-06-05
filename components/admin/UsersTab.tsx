"use client";

import { Fragment, useState } from "react";
import { motion } from "framer-motion";
import { Users, ShoppingBag, ChevronDown, ChevronUp } from "lucide-react";
import type { AdminUser, AdminOrder } from "@/lib/admin-service";
import { formatPrice, formatDate } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";

interface UsersTabProps {
  users: AdminUser[];
  orders: AdminOrder[];
}

export function UsersTab({ users, orders }: UsersTabProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const getUserOrders = (userId: string) =>
    orders.filter((o) => o.userId === userId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-[family-name:var(--font-cormorant)] text-3xl text-text-primary md:text-4xl">
          Users
        </h1>
        <p className="mt-1 text-sm text-text-muted">{users.length} registered accounts</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <GlassCard className="flex items-center gap-4 p-5">
          <Users className="h-8 w-8 text-accent-2" />
          <div>
            <p className="text-2xl font-medium text-text-primary">{users.length}</p>
            <p className="text-xs text-text-muted">Total Users</p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4 p-5">
          <ShoppingBag className="h-8 w-8 text-accent-1" />
          <div>
            <p className="text-2xl font-medium text-text-primary">
              {users.filter((u) => u.orderCount > 0).length}
            </p>
            <p className="text-xs text-text-muted">Customers with Purchases</p>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-glass-border text-text-muted">
                <th className="px-4 py-3 font-medium">User</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">Orders</th>
                <th className="px-4 py-3 font-medium">Total Spent</th>
                <th className="px-4 py-3 font-medium">Joined</th>
                <th className="px-4 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {users.map((user, i) => {
                const userOrders = getUserOrders(user.id);
                const isExpanded = expanded === user.id;
                return (
                  <Fragment key={user.id}>
                    <motion.tr
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-glass-border/50 hover:bg-glass-hover"
                    >
                      <td className="px-4 py-3">
                        <p className="font-medium text-text-primary">{user.email}</p>
                        <p className="text-xs text-text-muted">{user.id.slice(0, 8)}…</p>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "rounded-full border px-2.5 py-0.5 text-xs capitalize",
                            user.role === "admin"
                              ? "border-accent-1/30 bg-accent-1/20 text-accent-1"
                              : "border-glass-border text-text-muted"
                          )}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-text-muted">{user.orderCount}</td>
                      <td className="px-4 py-3 font-[family-name:var(--font-space-mono)] text-accent-1">
                        {formatPrice(user.totalSpent)}
                      </td>
                      <td className="px-4 py-3 text-text-muted">
                        {formatDate(user.createdAt)}
                      </td>
                      <td className="px-4 py-3">
                        {userOrders.length > 0 && (
                          <button
                            onClick={() => setExpanded(isExpanded ? null : user.id)}
                            className="flex cursor-pointer items-center gap-1 text-xs text-accent-2 hover:underline"
                          >
                            Purchases
                            {isExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                          </button>
                        )}
                      </td>
                    </motion.tr>
                    {isExpanded && userOrders.map((order) => (
                      <tr key={order.id} className="bg-glass-bg/50">
                        <td colSpan={6} className="px-8 py-3">
                          <div className="rounded-xl border border-glass-border p-4">
                            <div className="mb-2 flex items-center justify-between">
                              <span className="text-sm font-medium text-text-primary">
                                {order.invoiceNumber}
                              </span>
                              <span className={cn(
                                "text-xs capitalize",
                                order.status === "paid" ? "text-accent-2" : "text-accent-3"
                              )}>
                                {order.status} · {formatPrice(order.total)}
                              </span>
                            </div>
                            <ul className="space-y-1">
                              {order.items.map((item) => (
                                <li key={item.id} className="text-xs text-text-muted">
                                  {item.productName} × {item.quantity} — {formatPrice(item.unitPrice * item.quantity)}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
