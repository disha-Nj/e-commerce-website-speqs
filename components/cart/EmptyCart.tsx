"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GlassButton } from "@/components/ui/GlassButton";

export function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <svg
        viewBox="0 0 120 60"
        className="mb-8 h-24 w-48 text-accent-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <motion.path
          d="M10 30 Q30 10 60 30 Q90 50 110 30"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        <motion.circle
          cx="30"
          cy="30"
          r="18"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
        />
        <motion.circle
          cx="90"
          cy="30"
          r="18"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
        />
        <motion.line
          x1="48"
          y1="30"
          x2="72"
          y2="30"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, ease: "easeInOut", delay: 1 }}
        />
      </svg>

      <h2 className="font-[family-name:var(--font-cormorant)] text-3xl text-text-primary">
        Your cart is empty
      </h2>
      <p className="mt-3 max-w-sm text-text-muted">
        Looks like you haven&apos;t found your perfect frame yet. Explore our collection.
      </p>
      <Link href="/shop" className="mt-8">
        <GlassButton variant="primary" magnetic>
          Browse Frames
        </GlassButton>
      </Link>
    </div>
  );
}
