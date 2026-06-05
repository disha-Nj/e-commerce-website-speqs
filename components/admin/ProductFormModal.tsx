"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2 } from "lucide-react";
import type { Product, FrameShape, FrameMaterial, ProductBadge } from "@/lib/products";
import type { ProductFormData } from "@/app/admin/actions";
import { createProduct, updateProduct } from "@/app/admin/actions";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassInput } from "@/components/ui/GlassInput";
import { GlassButton } from "@/components/ui/GlassButton";
import { sanitizeImageUrls } from "@/lib/utils";

const shapes: FrameShape[] = ["round", "square", "aviator", "cat-eye", "wayfarer"];
const materials: FrameMaterial[] = ["titanium", "acetate", "TR90"];
const badges: ProductBadge[] = ["New", "Bestseller", "Sale"];

interface ProductFormModalProps {
  open: boolean;
  onClose: () => void;
  product?: Product | null;
  onSuccess: () => void;
}

const emptyForm: ProductFormData = {
  slug: "",
  name: "",
  brand: "SPEQS",
  price: 0,
  colors: ["#1a1a2e"],
  shape: "round",
  material: "acetate",
  images: [""],
  description: "",
  lensWidth: "",
  bridgeWidth: "",
  templeLength: "",
  frameWeight: "",
  rating: 4.5,
  reviewCount: 0,
};

function productToForm(product: Product): ProductFormData {
  return {
    slug: product.slug,
    name: product.name,
    brand: product.brand,
    price: product.price,
    originalPrice: product.originalPrice,
    colors: product.colors,
    shape: product.shape,
    material: product.material,
    images: product.images,
    description: product.description,
    lensWidth: product.specs.lensWidth,
    bridgeWidth: product.specs.bridgeWidth,
    templeLength: product.specs.templeLength,
    frameWeight: product.specs.frameWeight,
    rating: product.rating,
    reviewCount: product.reviewCount,
    badge: product.badge,
  };
}

export function ProductFormModal({ open, onClose, product, onSuccess }: ProductFormModalProps) {
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<ProductFormData>(emptyForm);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const isEdit = Boolean(product);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (product) {
      setForm(productToForm(product));
    } else {
      setForm(emptyForm);
    }
    setError(null);
  }, [product, open]);

  const update = (key: keyof ProductFormData, value: string | number | string[]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload: ProductFormData = {
      ...form,
      colors: form.colors.filter(Boolean),
      images: sanitizeImageUrls(form.images),
      badge: form.badge || undefined,
      originalPrice: form.originalPrice || undefined,
    };

    try {
      const result = isEdit && product
        ? await updateProduct(product.id, payload)
        : await createProduct(payload);

      if (result.error) {
        setError(result.error);
        return;
      }

      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto"
          >
            <GlassCard className="p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-[family-name:var(--font-cormorant)] text-2xl text-text-primary">
                  {isEdit ? "Edit Product" : "Add Product"}
                </h2>
                <button
                  onClick={onClose}
                  className="cursor-pointer text-text-muted hover:text-text-primary"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <GlassInput
                    label="Name"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    required
                  />
                  <GlassInput
                    label="Slug"
                    value={form.slug}
                    onChange={(e) => update("slug", e.target.value)}
                    required
                    placeholder="aurora-titanium"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <GlassInput
                    label="Brand"
                    value={form.brand}
                    onChange={(e) => update("brand", e.target.value)}
                    required
                  />
                  <GlassInput
                    label="Price ($)"
                    type="number"
                    value={form.price}
                    onChange={(e) => update("price", Number(e.target.value))}
                    required
                    min={0}
                  />
                  <GlassInput
                    label="Original Price ($)"
                    type="number"
                    value={form.originalPrice ?? ""}
                    onChange={(e) =>
                      update("originalPrice", e.target.value ? Number(e.target.value) : 0)
                    }
                    min={0}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-2 block text-sm text-text-muted">Shape</label>
                    <select
                      value={form.shape}
                      onChange={(e) => update("shape", e.target.value)}
                      className="glass w-full cursor-pointer rounded-xl border-glass-border bg-glass-bg px-4 py-3 text-sm text-text-primary"
                    >
                      {shapes.map((s) => (
                        <option key={s} value={s} className="bg-bg-base">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm text-text-muted">Material</label>
                    <select
                      value={form.material}
                      onChange={(e) => update("material", e.target.value)}
                      className="glass w-full cursor-pointer rounded-xl border-glass-border bg-glass-bg px-4 py-3 text-sm text-text-primary"
                    >
                      {materials.map((m) => (
                        <option key={m} value={m} className="bg-bg-base">
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm text-text-muted">Badge</label>
                    <select
                      value={form.badge ?? ""}
                      onChange={(e) => {
                        const val = e.target.value as ProductBadge | "";
                        setForm((prev) => ({ ...prev, badge: val || undefined }));
                      }}
                      className="glass w-full cursor-pointer rounded-xl border-glass-border bg-glass-bg px-4 py-3 text-sm text-text-primary"
                    >
                      <option value="" className="bg-bg-base">None</option>
                      {badges.map((b) => (
                        <option key={b} value={b} className="bg-bg-base">
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <GlassInput
                  label="Description"
                  value={form.description}
                  onChange={(e) => update("description", e.target.value)}
                  required
                />

                <GlassInput
                  label="Images (comma-separated URLs)"
                  value={form.images.join(", ")}
                  onChange={(e) =>
                    update(
                      "images",
                      e.target.value.split(",").map((s) => s.trim())
                    )
                  }
                  placeholder="https://images.unsplash.com/..."
                />

                <GlassInput
                  label="Colors (comma-separated hex)"
                  value={form.colors.join(", ")}
                  onChange={(e) =>
                    update(
                      "colors",
                      e.target.value.split(",").map((s) => s.trim())
                    )
                  }
                  placeholder="#1a1a2e, #c0c0c0"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <GlassInput
                    label="Lens Width"
                    value={form.lensWidth}
                    onChange={(e) => update("lensWidth", e.target.value)}
                    placeholder="49mm"
                  />
                  <GlassInput
                    label="Bridge Width"
                    value={form.bridgeWidth}
                    onChange={(e) => update("bridgeWidth", e.target.value)}
                    placeholder="20mm"
                  />
                  <GlassInput
                    label="Temple Length"
                    value={form.templeLength}
                    onChange={(e) => update("templeLength", e.target.value)}
                    placeholder="145mm"
                  />
                  <GlassInput
                    label="Frame Weight"
                    value={form.frameWeight}
                    onChange={(e) => update("frameWeight", e.target.value)}
                    placeholder="18g"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <GlassInput
                    label="Rating"
                    type="number"
                    value={form.rating}
                    onChange={(e) => update("rating", Number(e.target.value))}
                    min={0}
                    max={5}
                    step={0.1}
                  />
                  <GlassInput
                    label="Review Count"
                    type="number"
                    value={form.reviewCount}
                    onChange={(e) => update("reviewCount", Number(e.target.value))}
                    min={0}
                  />
                </div>

                {error && (
                  <p className="rounded-lg border border-accent-3/30 bg-accent-3/10 px-4 py-2 text-sm text-accent-3">
                    {error}
                  </p>
                )}

                <div className="flex gap-3 pt-2">
                  <GlassButton type="button" variant="ghost" onClick={onClose} className="flex-1">
                    Cancel
                  </GlassButton>
                  <GlassButton type="submit" variant="primary" className="flex-1" disabled={loading}>
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : isEdit ? "Save Changes" : "Create Product"}
                  </GlassButton>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
