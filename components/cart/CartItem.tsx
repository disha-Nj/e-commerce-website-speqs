"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import type { CartItem as CartItemType } from "@/lib/store";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { ProductImage } from "@/components/ui/ProductImage";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { removeItem, updateQuantity } = useCartStore();
  const { product, quantity, selectedColor } = item;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.3 }}
      className="glass flex gap-4 overflow-hidden p-4"
    >
      <Link
        href={`/shop/${product.slug}`}
        className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl"
      >
        <ProductImage
          images={product.images}
          alt={product.name}
          fill
          className="object-cover"
          sizes="96px"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between">
          <div>
            <Link href={`/shop/${product.slug}`}>
              <h3 className="font-[family-name:var(--font-cormorant)] text-lg text-text-primary hover:text-accent-1">
                {product.name}
              </h3>
            </Link>
            <div className="mt-1 flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-full border border-glass-border"
                style={{ backgroundColor: selectedColor }}
              />
              <span className="text-xs text-text-muted capitalize">{product.material}</span>
            </div>
          </div>
          <button
            onClick={() => removeItem(product.id)}
            className="cursor-pointer p-1 text-text-muted transition-colors hover:text-accent-3"
            aria-label="Remove item"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <QuantitySelector
            quantity={quantity}
            onChange={(qty) => updateQuantity(product.id, qty)}
          />
          <span className="font-[family-name:var(--font-space-mono)] text-accent-1">
            {formatPrice(product.price * quantity)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
