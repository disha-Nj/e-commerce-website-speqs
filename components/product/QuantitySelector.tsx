"use client";

import { motion, useSpring, useTransform, useMotionValue } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useEffect } from "react";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (qty: number) => void;
  min?: number;
  max?: number;
}

export function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 10,
}: QuantitySelectorProps) {
  const motionQty = useMotionValue(quantity);
  const springQty = useSpring(motionQty, { stiffness: 300, damping: 20 });
  const displayQty = useTransform(springQty, (v) => Math.round(v));

  useEffect(() => {
    motionQty.set(quantity);
  }, [quantity, motionQty]);

  return (
    <div className="glass inline-flex items-center gap-4 rounded-xl px-4 py-2">
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        className="cursor-pointer text-text-muted transition-colors hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-30"
        aria-label="Decrease quantity"
      >
        <Minus className="h-4 w-4" />
      </motion.button>
      <motion.span className="font-[family-name:var(--font-space-mono)] block w-6 text-center text-text-primary">
        {displayQty}
      </motion.span>
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => onChange(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
        className="cursor-pointer text-text-muted transition-colors hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-30"
        aria-label="Increase quantity"
      >
        <Plus className="h-4 w-4" />
      </motion.button>
    </div>
  );
}
