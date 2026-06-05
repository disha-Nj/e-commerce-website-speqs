"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";

export function CartSummary() {
  const items = useCartStore((s) => s.items);
  const getTotal = useCartStore((s) => s.getTotal);
  const subtotal = getTotal();
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  return (
    <GlassCard className="sticky top-28 p-6">
      <h2 className="font-[family-name:var(--font-cormorant)] text-2xl text-text-primary">
        Order Summary
      </h2>

      <div className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between text-text-muted">
          <span>Subtotal ({items.length} items)</span>
          <span className="font-[family-name:var(--font-space-mono)] text-text-primary">
            {formatPrice(subtotal)}
          </span>
        </div>
        <div className="flex justify-between text-text-muted">
          <span>Shipping</span>
          <span className="font-[family-name:var(--font-space-mono)] text-text-primary">
            {shipping === 0 ? "Free" : formatPrice(shipping)}
          </span>
        </div>
        {subtotal > 0 && subtotal < 150 && (
          <p className="text-xs text-accent-2">
            Add {formatPrice(150 - subtotal)} more for free shipping
          </p>
        )}
        <div className="border-t border-glass-border pt-3">
          <div className="flex justify-between">
            <span className="font-medium text-text-primary">Total</span>
            <motion.span
              key={total}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              className="font-[family-name:var(--font-space-mono)] text-xl text-accent-1"
            >
              {formatPrice(total)}
            </motion.span>
          </div>
        </div>
      </div>

      <Link href="/checkout" className="mt-6 block">
        <GlassButton variant="primary" fullWidth magnetic>
          Proceed to Checkout
        </GlassButton>
      </Link>

      <Link href="/shop" className="mt-3 block text-center text-sm text-text-muted transition-colors hover:text-accent-2">
        Continue Shopping
      </Link>
    </GlassCard>
  );
}
