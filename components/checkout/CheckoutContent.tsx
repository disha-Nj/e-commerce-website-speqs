"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2, Package, ArrowRight } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { placeOrder } from "@/app/checkout/actions";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassInput } from "@/components/ui/GlassInput";
import { GlassButton } from "@/components/ui/GlassButton";

export function CheckoutContent() {
  const items = useCartStore((s) => s.items);
  const getTotal = useCartStore((s) => s.getTotal);
  const clearCart = useCartStore((s) => s.clearCart);

  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setStateVal] = useState("");
  const [zip, setZip] = useState("");
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);

  const subtotal = getTotal();
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  const handlePlaceOrder = async () => {
    setPlacing(true);
    setOrderError(null);

    const result = await placeOrder({
      items: items.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity,
        unitPrice: item.product.price,
        color: item.selectedColor,
      })),
      subtotal,
      shipping,
      total,
      email,
      shippingAddress: { address, city, state, zip },
    });

    setPlacing(false);

    if (result.error) {
      setOrderError(result.error);
      return;
    }

    clearCart();
    setOrderId(result.invoiceNumber ?? "SPEQS-ORDER");
  };

  if (items.length === 0 && !orderId) {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
        <h1 className="font-[family-name:var(--font-cormorant)] text-3xl text-text-primary">
          Nothing to checkout
        </h1>
        <p className="mt-3 text-text-muted">Add some frames to your cart first.</p>
        <Link href="/shop" className="mt-6">
          <GlassButton variant="primary">Go to Shop</GlassButton>
        </Link>
      </div>
    );
  }

  if (orderId) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          <GlassCard className="p-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.2 }}
              className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent-2/20"
            >
              <Check className="h-10 w-10 text-accent-2" />
            </motion.div>

            <h1 className="font-[family-name:var(--font-cormorant)] text-3xl text-text-primary">
              Order Placed!
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              Thank you for your purchase. This is a demo order — no payment was processed.
              Your order appears in your profile and the admin panel.
            </p>

            <div className="glass mt-6 rounded-xl p-4">
              <p className="text-xs tracking-wider text-text-muted uppercase">Order ID</p>
              <p className="mt-1 font-[family-name:var(--font-space-mono)] text-lg text-accent-1">
                {orderId}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link href="/shop">
                <GlassButton variant="primary" magnetic>
                  <Package className="h-4 w-4" />
                  Continue Shopping
                </GlassButton>
              </Link>
              <Link href="/profile">
                <GlassButton variant="ghost">
                  View Purchase History
                  <ArrowRight className="h-4 w-4" />
                </GlassButton>
              </Link>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 font-[family-name:var(--font-cormorant)] text-4xl text-text-primary md:text-5xl"
        >
          Checkout
        </motion.h1>

        <div className="grid gap-8 lg:grid-cols-5">
          <GlassCard className="space-y-6 p-8 lg:col-span-3">
            <h2 className="font-[family-name:var(--font-cormorant)] text-2xl text-text-primary">
              Shipping Details
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <GlassInput label="First Name" placeholder="Jane" />
              <GlassInput label="Last Name" placeholder="Doe" />
            </div>
            <GlassInput
              label="Email"
              type="email"
              placeholder="jane@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <GlassInput
              label="Address"
              placeholder="123 Style Street"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <div className="grid gap-4 sm:grid-cols-3">
              <GlassInput label="City" placeholder="New York" value={city} onChange={(e) => setCity(e.target.value)} />
              <GlassInput label="State" placeholder="NY" value={state} onChange={(e) => setStateVal(e.target.value)} />
              <GlassInput label="ZIP" placeholder="10001" value={zip} onChange={(e) => setZip(e.target.value)} />
            </div>

            <h2 className="pt-4 font-[family-name:var(--font-cormorant)] text-2xl text-text-primary">
              Payment
            </h2>
            <GlassInput label="Card Number" placeholder="4242 4242 4242 4242" />
            <div className="grid gap-4 sm:grid-cols-2">
              <GlassInput label="Expiry" placeholder="MM/YY" />
              <GlassInput label="CVC" placeholder="123" />
            </div>

            {orderError && (
              <p className="rounded-lg border border-accent-3/30 bg-accent-3/10 px-4 py-2 text-sm text-accent-3">
                {orderError}
              </p>
            )}

            <GlassButton
              type="button"
              variant="primary"
              fullWidth
              magnetic
              className="mt-4"
              disabled={placing}
              onClick={handlePlaceOrder}
            >
              <AnimatePresence mode="wait">
                {placing ? (
                  <motion.span
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Processing…
                  </motion.span>
                ) : (
                  <motion.span key="place" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    Place Order — {formatPrice(total)}
                  </motion.span>
                )}
              </AnimatePresence>
            </GlassButton>
            <p className="text-center text-xs text-text-muted">
              Demo checkout — order saved to your profile &amp; admin panel.
            </p>
          </GlassCard>

          <GlassCard className="h-fit p-6 lg:col-span-2">
            <h2 className="font-[family-name:var(--font-cormorant)] text-xl text-text-primary">
              Order Summary
            </h2>
            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedColor}`}
                  className="flex justify-between text-sm"
                >
                  <span className="text-text-muted">
                    {item.product.name} × {item.quantity}
                  </span>
                  <span className="font-[family-name:var(--font-space-mono)] text-text-primary">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2 border-t border-glass-border pt-4 text-sm">
              <div className="flex justify-between text-text-muted">
                <span>Subtotal</span>
                <span className="font-[family-name:var(--font-space-mono)]">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-text-muted">
                <span>Shipping</span>
                <span className="font-[family-name:var(--font-space-mono)]">
                  {shipping === 0 ? "Free" : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between font-medium text-text-primary">
                <span>Total</span>
                <span className="font-[family-name:var(--font-space-mono)] text-accent-1">
                  {formatPrice(total)}
                </span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
