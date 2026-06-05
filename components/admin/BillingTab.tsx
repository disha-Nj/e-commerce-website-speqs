"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Receipt, Download, Filter } from "lucide-react";
import type { AdminOrder } from "@/lib/admin-service";
import { formatPrice, formatDateTime, cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";

interface BillingTabProps {
  orders: AdminOrder[];
}

type StatusFilter = "all" | "paid" | "pending" | "refunded" | "cancelled";

const statusStyles: Record<string, string> = {
  paid: "border-accent-2/30 bg-accent-2/20 text-accent-2",
  pending: "border-accent-3/30 bg-accent-3/20 text-accent-3",
  refunded: "border-glass-border text-text-muted",
  cancelled: "border-glass-border text-text-muted",
};

export function BillingTab({ orders }: BillingTabProps) {
  const [filter, setFilter] = useState<StatusFilter>("all");

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);
  const totalPaid = orders.filter((o) => o.status === "paid").reduce((s, o) => s + o.total, 0);
  const totalPending = orders.filter((o) => o.status === "pending").reduce((s, o) => s + o.total, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-[family-name:var(--font-cormorant)] text-3xl text-text-primary md:text-4xl">
          Billing & Invoices
        </h1>
        <p className="mt-1 text-sm text-text-muted">{orders.length} invoices on record</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <GlassCard className="flex items-center gap-4 p-5">
          <Receipt className="h-8 w-8 text-accent-1" />
          <div>
            <p className="font-[family-name:var(--font-space-mono)] text-xl text-text-primary">
              {formatPrice(totalPaid)}
            </p>
            <p className="text-xs text-text-muted">Collected Revenue</p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4 p-5">
          <Receipt className="h-8 w-8 text-accent-3" />
          <div>
            <p className="font-[family-name:var(--font-space-mono)] text-xl text-text-primary">
              {formatPrice(totalPending)}
            </p>
            <p className="text-xs text-text-muted">Pending Payments</p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4 p-5">
          <Receipt className="h-8 w-8 text-accent-2" />
          <div>
            <p className="text-2xl font-medium text-text-primary">
              {orders.filter((o) => o.status === "paid").length}
            </p>
            <p className="text-xs text-text-muted">Paid Invoices</p>
          </div>
        </GlassCard>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Filter className="h-4 w-4 text-text-muted" />
        {(["all", "paid", "pending", "refunded", "cancelled"] as StatusFilter[]).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1 text-xs capitalize transition-colors",
              filter === s
                ? "border-accent-1 bg-accent-1/20 text-accent-1"
                : "border-glass-border text-text-muted hover:border-white/30"
            )}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <GlassCard className="py-12 text-center text-text-muted">
            No invoices match this filter.
          </GlassCard>
        ) : (
          filtered.map((order, i) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <GlassCard className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-[family-name:var(--font-space-mono)] text-lg text-text-primary">
                        {order.invoiceNumber}
                      </h3>
                      <span className={cn("rounded-full border px-2.5 py-0.5 text-xs capitalize", statusStyles[order.status])}>
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-text-muted">{order.userEmail}</p>
                    <p className="text-xs text-text-muted">
                      {formatDateTime(order.createdAt)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-[family-name:var(--font-space-mono)] text-2xl text-accent-1">
                      {formatPrice(order.total)}
                    </p>
                    <p className="text-xs text-text-muted">
                      Subtotal {formatPrice(order.subtotal)} + Shipping {order.shipping === 0 ? "Free" : formatPrice(order.shipping)}
                    </p>
                    <button
                      className="mt-2 flex cursor-pointer items-center gap-1 text-xs text-accent-2 hover:underline ml-auto"
                      onClick={() => window.print()}
                    >
                      <Download className="h-3 w-3" />
                      Print Invoice
                    </button>
                  </div>
                </div>

                <div className="mt-4 border-t border-glass-border pt-4">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-text-muted">
                        <th className="pb-2 font-medium">Item</th>
                        <th className="pb-2 font-medium">Qty</th>
                        <th className="pb-2 font-medium">Unit Price</th>
                        <th className="pb-2 text-right font-medium">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {order.items.map((item) => (
                        <tr key={item.id} className="border-t border-glass-border/50">
                          <td className="py-2 text-text-primary">{item.productName}</td>
                          <td className="py-2 text-text-muted">{item.quantity}</td>
                          <td className="py-2 font-[family-name:var(--font-space-mono)] text-text-muted">
                            {formatPrice(item.unitPrice)}
                          </td>
                          <td className="py-2 text-right font-[family-name:var(--font-space-mono)] text-accent-1">
                            {formatPrice(item.unitPrice * item.quantity)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </GlassCard>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
