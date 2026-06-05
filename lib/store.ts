import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "./products";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
}

interface CartStore {
  items: CartItem[];
  toast: { message: string; visible: boolean } | null;
  addItem: (product: Product, color?: string, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  hideToast: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      toast: null,

      addItem: (product, color, quantity = 1) => {
        const selectedColor = color ?? product.colors[0];
        const existing = get().items.find(
          (item) => item.product.id === product.id && item.selectedColor === selectedColor
        );

        if (existing) {
          set({
            items: get().items.map((item) =>
              item.product.id === product.id && item.selectedColor === selectedColor
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
            toast: { message: `${product.name} added to cart`, visible: true },
          });
        } else {
          set({
            items: [...get().items, { product, quantity, selectedColor }],
            toast: { message: `${product.name} added to cart`, visible: true },
          });
        }

        setTimeout(() => get().hideToast(), 3000);
      },

      removeItem: (productId) => {
        set({ items: get().items.filter((item) => item.product.id !== productId) });
      },

      updateQuantity: (productId, quantity) => {
        if (quantity < 1) {
          get().removeItem(productId);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      hideToast: () => set({ toast: null }),

      getTotal: () =>
        get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),

      getItemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    { name: "speqs-cart" }
  )
);
