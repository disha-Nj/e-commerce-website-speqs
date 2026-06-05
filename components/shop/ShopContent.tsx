"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import type { Product, FrameShape, FrameMaterial } from "@/lib/products";
import { ProductGrid } from "@/components/product/ProductGrid";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";

const shapes: FrameShape[] = ["round", "square", "aviator", "cat-eye", "wayfarer"];
const materials: FrameMaterial[] = ["titanium", "acetate", "TR90"];
const colors = ["Dark", "Silver", "Gold", "Brown", "Blue"];

type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

interface ShopContentProps {
  products: Product[];
}

export function ShopContent({ products }: ShopContentProps) {
  const [selectedShapes, setSelectedShapes] = useState<FrameShape[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<FrameMaterial[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 400]);
  const [sort, setSort] = useState<SortOption>("featured");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggle = <T,>(arr: T[], item: T) =>
    arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item];

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      if (selectedShapes.length && !selectedShapes.includes(p.shape)) return false;
      if (selectedMaterials.length && !selectedMaterials.includes(p.material)) return false;
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
      return true;
    });

    switch (sort) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [selectedShapes, selectedMaterials, priceRange, sort]);

  const FilterPanel = () => (
    <div className="space-y-8">
      <div>
        <h3 className="mb-3 text-sm font-medium text-text-primary">Frame Shape</h3>
        <div className="flex flex-wrap gap-2">
          {shapes.map((shape) => (
            <button
              key={shape}
              onClick={() => setSelectedShapes(toggle(selectedShapes, shape))}
              className={cn(
                "cursor-pointer rounded-full border px-3 py-1 text-xs capitalize transition-colors",
                selectedShapes.includes(shape)
                  ? "border-accent-1 bg-accent-1/20 text-accent-1"
                  : "border-glass-border text-text-muted hover:border-white/30"
              )}
            >
              {shape}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-medium text-text-primary">Material</h3>
        <div className="flex flex-wrap gap-2">
          {materials.map((mat) => (
            <button
              key={mat}
              onClick={() => setSelectedMaterials(toggle(selectedMaterials, mat))}
              className={cn(
                "cursor-pointer rounded-full border px-3 py-1 text-xs capitalize transition-colors",
                selectedMaterials.includes(mat)
                  ? "border-accent-2 bg-accent-2/20 text-accent-2"
                  : "border-glass-border text-text-muted hover:border-white/30"
              )}
            >
              {mat}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-medium text-text-primary">Color</h3>
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColors(toggle(selectedColors, color))}
              className={cn(
                "cursor-pointer rounded-full border px-3 py-1 text-xs transition-colors",
                selectedColors.includes(color)
                  ? "border-accent-3 bg-accent-3/20 text-accent-3"
                  : "border-glass-border text-text-muted hover:border-white/30"
              )}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-medium text-text-primary">
          Price Range: ${priceRange[0]} – ${priceRange[1]}
        </h3>
        <input
          type="range"
          min={0}
          max={400}
          value={priceRange[1]}
          onChange={(e) => setPriceRange([0, Number(e.target.value)])}
          className="w-full cursor-pointer accent-accent-1"
        />
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl text-text-primary md:text-5xl">
            Shop All Frames
          </h1>
          <p className="mt-2 text-text-muted">{filtered.length} products</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="glass flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm text-text-muted lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="glass cursor-pointer rounded-xl border-glass-border bg-glass-bg px-4 py-2 text-sm text-text-primary focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </motion.div>

      <div className="flex gap-8">
        <aside className="hidden w-64 shrink-0 lg:block">
          <GlassCard className="sticky top-28 p-6">
            <FilterPanel />
          </GlassCard>
        </aside>

        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass fixed inset-0 z-40 overflow-y-auto p-6 pt-24 lg:hidden"
          >
            <FilterPanel />
          </motion.div>
        )}

        <div className="flex-1">
          <ProductGrid products={filtered} />
        </div>
      </div>
    </div>
  );
}
