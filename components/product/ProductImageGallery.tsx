"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn, isValidImageUrl } from "@/lib/utils";
import { ProductImage } from "@/components/ui/ProductImage";

interface ProductImageGalleryProps {
  images: string[];
  productName: string;
}

export function ProductImageGallery({ images, productName }: ProductImageGalleryProps) {
  const validImages = images.filter(isValidImageUrl);
  const [activeIndex, setActiveIndex] = useState(0);

  if (validImages.length === 0) {
    return (
      <div className="glass flex aspect-square items-center justify-center rounded-2xl text-text-muted">
        No image available
      </div>
    );
  }

  const safeIndex = Math.min(activeIndex, validImages.length - 1);

  return (
    <div className="space-y-4">
      <div className="glass relative aspect-square overflow-hidden rounded-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={safeIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative h-full w-full"
          >
            <ProductImage
              images={[validImages[safeIndex]]}
              alt={`${productName} - view ${safeIndex + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {validImages.length > 1 && (
        <div className="flex gap-3">
          {validImages.map((img, i) => (
            <button
              key={img}
              onClick={() => setActiveIndex(i)}
              className={cn(
                "glass relative h-20 w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl transition-all",
                safeIndex === i
                  ? "border-accent-1 ring-2 ring-accent-1/50"
                  : "border-glass-border hover:border-white/30"
              )}
              aria-label={`View image ${i + 1}`}
            >
              <ProductImage
                images={[img]}
                alt={`${productName} thumbnail ${i + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
