"use client";

import { AnimatePresence } from "framer-motion";
import { useCartStore } from "@/lib/store";
import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { EmptyCart } from "@/components/cart/EmptyCart";

export default function CartPage() {
  const items = useCartStore((s) => s.items);

  return (
    <div className="px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 font-[family-name:var(--font-cormorant)] text-4xl text-text-primary md:text-5xl">
          Your Cart
        </h1>

        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <CartItem key={`${item.product.id}-${item.selectedColor}`} item={item} />
                ))}
              </AnimatePresence>
            </div>
            <CartSummary />
          </div>
        )}
      </div>
    </div>
  );
}
