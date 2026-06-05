"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, Package } from "lucide-react";
import type { Product } from "@/lib/products";
import { deleteProduct } from "@/app/admin/actions";
import { formatPrice } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { Badge } from "@/components/ui/Badge";
import { ProductFormModal } from "./ProductFormModal";
import { ProductImage } from "@/components/ui/ProductImage";

interface ProductsTabProps {
  products: Product[];
}

export function ProductsTab({ products }: ProductsTabProps) {
  const [items, setItems] = useState(products);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    setDeleting(id);
    const result = await deleteProduct(id);
    setDeleting(null);
    if (!result.error) setItems((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-cormorant)] text-3xl text-text-primary md:text-4xl">
            Products
          </h1>
          <p className="mt-1 text-sm text-text-muted">{items.length} frames in catalog</p>
        </div>
        <GlassButton
          type="button"
          variant="primary"
          magnetic
          onClick={() => { setEditing(null); setModalOpen(true); }}
        >
          <Plus className="h-4 w-4" />
          Add Product
        </GlassButton>
      </div>

      {items.length === 0 ? (
        <GlassCard className="flex flex-col items-center py-16 text-center">
          <Package className="mb-4 h-12 w-12 text-text-muted" />
          <p className="text-text-muted">No products yet. Add your first frame.</p>
          <GlassButton
            type="button"
            variant="primary"
            className="mt-4"
            onClick={() => { setEditing(null); setModalOpen(true); }}
          >
            <Plus className="h-4 w-4" />
            Add Product
          </GlassButton>
        </GlassCard>
      ) : (
        <GlassCard className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-glass-border text-text-muted">
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Shape</th>
                  <th className="px-4 py-3 font-medium">Material</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Badge</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((product, i) => (
                  <motion.tr
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-glass-border/50 hover:bg-glass-hover"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                          <ProductImage images={product.images} alt={product.name} fill className="object-cover" sizes="40px" />
                        </div>
                        <div>
                          <p className="font-medium text-text-primary">{product.name}</p>
                          <p className="text-xs text-text-muted">{product.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 capitalize text-text-muted">{product.shape}</td>
                    <td className="px-4 py-3 capitalize text-text-muted">{product.material}</td>
                    <td className="px-4 py-3 font-[family-name:var(--font-space-mono)] text-accent-1">
                      {formatPrice(product.price)}
                    </td>
                    <td className="px-4 py-3">
                      {product.badge ? <Badge label={product.badge} /> : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => { setEditing(product); setModalOpen(true); }}
                          className="cursor-pointer rounded-lg p-2 text-text-muted hover:bg-accent-1/10 hover:text-accent-1"
                          aria-label="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          disabled={deleting === product.id}
                          className="cursor-pointer rounded-lg p-2 text-text-muted hover:bg-accent-3/10 hover:text-accent-3 disabled:opacity-50"
                          aria-label="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      <ProductFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        product={editing}
        onSuccess={() => window.location.reload()}
      />
    </div>
  );
}
