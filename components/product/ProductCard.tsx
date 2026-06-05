"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/products";
import { useCartStore } from "@/lib/store";
import { formatPrice, cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { Badge } from "@/components/ui/Badge";
import { ProductImage } from "@/components/ui/ProductImage";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <motion.div whileHover={{ scale: 1.03 }} transition={{ duration: 0.3 }}>
      <GlassCard
        glow
        className={cn("group overflow-hidden", className)}
      >
        <Link href={`/shop/${product.slug}`} className="block">
          <div className="relative aspect-[4/5] overflow-hidden">
            <ProductImage
              images={product.images}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            {product.badge && (
              <div className="absolute top-3 left-3">
                <Badge label={product.badge} />
              </div>
            )}
          </div>
        </Link>

        <div className="p-4">
          <Link href={`/shop/${product.slug}`}>
            <p className="text-xs text-text-muted">{product.brand}</p>
            <h3 className="font-[family-name:var(--font-cormorant)] text-xl text-text-primary transition-colors group-hover:text-accent-1">
              {product.name}
            </h3>
          </Link>
          <div className="mt-2 flex items-center gap-2">
            <span className="font-[family-name:var(--font-space-mono)] text-base text-accent-1">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="font-[family-name:var(--font-space-mono)] text-sm text-text-muted line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <div className="mt-4">
            <GlassButton
              variant="primary"
              magnetic
              fullWidth
              onClick={() => addItem(product)}
            >
              Add to Cart
            </GlassButton>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
