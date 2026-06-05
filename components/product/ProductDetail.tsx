"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Scan } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { Badge } from "@/components/ui/Badge";
import { ProductImageGallery } from "./ProductImageGallery";
import { ColorSwatches } from "./ColorSwatches";
import { QuantitySelector } from "./QuantitySelector";

const tabs = ["Description", "Specifications", "Reviews"] as const;
type Tab = (typeof tabs)[number];

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<Tab>("Description");
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const colorIndex = product.colors.indexOf(selectedColor);
  const displayImages =
    colorIndex >= 0 && colorIndex < product.images.length
      ? [product.images[colorIndex], ...product.images.filter((_, i) => i !== colorIndex)]
      : product.images;

  const handleAddToCart = () => {
    addItem(product, selectedColor, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <ProductImageGallery images={displayImages} productName={product.name} />

      <div className="space-y-6">
        <GlassCard className="p-8">
          <div className="flex items-start justify-between">
            <div>
              {product.badge && <Badge label={product.badge} />}
              <p className="mt-2 text-sm text-text-muted">{product.brand}</p>
              <h1 className="font-[family-name:var(--font-cormorant)] text-4xl text-text-primary md:text-5xl">
                {product.name}
              </h1>
            </div>
            <div className="glass flex items-center gap-2 rounded-full px-3 py-1.5">
              <Scan className="h-4 w-4 text-accent-2" />
              <span className="text-xs text-accent-2">Try On</span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="font-[family-name:var(--font-space-mono)] text-2xl text-accent-1">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="font-[family-name:var(--font-space-mono)] text-lg text-text-muted line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-text-muted">
            {product.description}
          </p>

          <div className="mt-6">
            <p className="mb-3 text-sm text-text-muted">Color</p>
            <ColorSwatches
              colors={product.colors}
              selected={selectedColor}
              onSelect={setSelectedColor}
            />
          </div>

          <div className="mt-6">
            <p className="mb-3 text-sm text-text-muted">Quantity</p>
            <QuantitySelector quantity={quantity} onChange={setQuantity} />
          </div>

          <div className="mt-8">
            <GlassButton
              variant="primary"
              fullWidth
              magnetic
              onClick={handleAddToCart}
            >
              <AnimatePresence mode="wait">
                {added ? (
                  <motion.span
                    key="check"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                    className="flex items-center gap-2"
                  >
                    <Check className="h-5 w-5" />
                    Added to Cart
                  </motion.span>
                ) : (
                  <motion.span key="add" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    Add to Cart
                  </motion.span>
                )}
              </AnimatePresence>
            </GlassButton>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="relative flex gap-6 border-b border-glass-border pb-4">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="relative cursor-pointer pb-1 text-sm text-text-muted transition-colors hover:text-text-primary"
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="tab-underline"
                    className="tab-indicator absolute right-0 -bottom-4 left-0 h-0.5 rounded-full"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="pt-6">
            {activeTab === "Description" && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm leading-relaxed text-text-muted"
              >
                {product.description} Crafted from premium {product.material} with a{" "}
                {product.shape} frame shape. Rated {product.rating}/5 from{" "}
                {product.reviewCount} reviews.
              </motion.p>
            )}
            {activeTab === "Specifications" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-2 gap-4"
              >
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key}>
                    <p className="text-xs tracking-wider text-text-muted uppercase">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </p>
                    <p className="font-[family-name:var(--font-space-mono)] text-sm text-text-primary">
                      {value}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}
            {activeTab === "Reviews" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-text-muted"
              >
                <p className="mb-2">
                  <span className="font-[family-name:var(--font-space-mono)] text-accent-1">
                    {product.rating}
                  </span>{" "}
                  out of 5 · {product.reviewCount} reviews
                </p>
                <p>
                  Customers love the {product.name} for its comfort and style.
                  Premium materials and attention to detail make it a standout choice.
                </p>
              </motion.div>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
