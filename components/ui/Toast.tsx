"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useCartStore } from "@/lib/store";

export function Toast() {
  const toast = useCartStore((s) => s.toast);
  const hideToast = useCartStore((s) => s.hideToast);

  return (
    <AnimatePresence>
      {toast?.visible && (
        <motion.div
          initial={{ opacity: 0, y: -20, x: 20 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: -20, x: 20 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="glass fixed top-24 right-6 z-[100] flex items-center gap-3 rounded-full border-accent-1/30 px-5 py-3 shadow-[0_8px_32px_rgba(124,110,255,0.2)]"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-1/20">
            <Check className="h-4 w-4 text-accent-1" />
          </div>
          <span className="text-sm text-text-primary">{toast.message}</span>
          <button
            onClick={hideToast}
            className="ml-1 cursor-pointer text-text-muted transition-colors hover:text-text-primary"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
