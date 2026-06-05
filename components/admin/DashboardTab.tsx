"use client";

import { motion } from "framer-motion";
import {
  Package,
  Users,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  Star,
  Sparkles,
  Tag,
} from "lucide-react";
import type { AdminStats } from "@/lib/admin-service";
import { formatPrice } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { ProductImage } from "@/components/ui/ProductImage";

interface DashboardTabProps {
  stats: AdminStats;
}

const statCards = [
  { key: "totalProducts", label: "Total Products", icon: Package, iconClass: "text-accent-1", bgClass: "bg-accent-1/20" },
  { key: "totalUsers", label: "Total Users", icon: Users, iconClass: "text-accent-2", bgClass: "bg-accent-2/20" },
  { key: "totalOrders", label: "Total Orders", icon: ShoppingCart, iconClass: "text-accent-3", bgClass: "bg-accent-3/20" },
  { key: "totalRevenue", label: "Revenue", icon: DollarSign, iconClass: "text-accent-1", bgClass: "bg-accent-1/20", isCurrency: true },
] as const;

export function DashboardTab({ stats }: DashboardTabProps) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-[family-name:var(--font-cormorant)] text-3xl text-text-primary md:text-4xl">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-text-muted">Overview of your store performance</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          const value = stats[card.key as keyof AdminStats];
          const display = "isCurrency" in card && card.isCurrency
            ? formatPrice(value as number)
            : String(value);
          return (
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard className="flex items-center gap-4 p-5">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${card.bgClass}`}>
                  <Icon className={`h-5 w-5 ${card.iconClass}`} />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-space-mono)] text-xl text-text-primary">
                    {display}
                  </p>
                  <p className="text-xs text-text-muted">{card.label}</p>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <GlassCard className="flex items-center gap-4 p-5">
          <Star className="h-8 w-8 text-accent-1" />
          <div>
            <p className="text-2xl font-medium text-text-primary">{stats.badgeCounts.bestseller}</p>
            <p className="text-xs text-text-muted">Bestsellers</p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4 p-5">
          <Sparkles className="h-8 w-8 text-accent-2" />
          <div>
            <p className="text-2xl font-medium text-text-primary">{stats.badgeCounts.new}</p>
            <p className="text-xs text-text-muted">New Arrivals</p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4 p-5">
          <Tag className="h-8 w-8 text-accent-3" />
          <div>
            <p className="text-2xl font-medium text-text-primary">{stats.badgeCounts.sale}</p>
            <p className="text-xs text-text-muted">On Sale</p>
          </div>
        </GlassCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-accent-1" />
            <h2 className="font-[family-name:var(--font-cormorant)] text-xl text-text-primary">
              Bestsellers
            </h2>
          </div>
          {stats.bestsellers.length === 0 ? (
            <p className="text-sm text-text-muted">No bestsellers yet.</p>
          ) : (
            <div className="space-y-3">
              {stats.bestsellers.map((product) => (
                <div key={product.id} className="flex items-center gap-3 rounded-xl p-2 hover:bg-glass-hover">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                    <ProductImage images={product.images} alt={product.name} fill className="object-cover" sizes="48px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-medium text-text-primary">{product.name}</p>
                    <p className="text-xs text-text-muted capitalize">{product.shape} · {product.material}</p>
                  </div>
                  <span className="font-[family-name:var(--font-space-mono)] text-sm text-accent-1">
                    {formatPrice(product.price)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        <GlassCard className="p-6">
          <h2 className="mb-4 font-[family-name:var(--font-cormorant)] text-xl text-text-primary">
            Recent Orders
          </h2>
          {stats.recentOrders.length === 0 ? (
            <p className="text-sm text-text-muted">No orders yet.</p>
          ) : (
            <div className="space-y-3">
              {stats.recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between rounded-xl p-2 hover:bg-glass-hover">
                  <div>
                    <p className="text-sm font-medium text-text-primary">{order.invoiceNumber}</p>
                    <p className="text-xs text-text-muted">{order.userEmail}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-[family-name:var(--font-space-mono)] text-sm text-accent-1">
                      {formatPrice(order.total)}
                    </p>
                    <span className={`text-xs capitalize ${order.status === "paid" ? "text-accent-2" : "text-accent-3"}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>

      {stats.saleProducts.length > 0 && (
        <GlassCard className="p-6">
          <h2 className="mb-4 font-[family-name:var(--font-cormorant)] text-xl text-text-primary">
            Sale Items
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {stats.saleProducts.map((product) => (
              <div key={product.id} className="flex items-center gap-3 rounded-xl border border-glass-border p-3">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                  <ProductImage images={product.images} alt={product.name} fill className="object-cover" sizes="40px" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm text-text-primary">{product.name}</p>
                  <div className="flex items-center gap-2">
                    <span className="font-[family-name:var(--font-space-mono)] text-xs text-accent-1">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-text-muted line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>
                <Badge label="Sale" />
              </div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
