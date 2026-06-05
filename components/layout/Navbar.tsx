"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { AuthNav } from "./AuthNav";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/shop", label: "Collections" },
  { href: "#", label: "Lookbook" },
  { href: "#", label: "About" },
];

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="group relative py-1 text-sm text-text-muted transition-colors hover:text-text-primary">
      {label}
      <motion.span
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-accent-1"
        whileHover={{ scaleX: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      />
    </Link>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const glassOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const itemCount = useCartStore((s) => s.getItemCount());

  return (
    <>
      <motion.header
        style={{ opacity: glassOpacity }}
        className="glass pointer-events-none fixed top-0 right-0 left-0 z-50 border-b border-glass-border"
      />
      <nav className="fixed top-0 right-0 left-0 z-50 px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="font-[family-name:var(--font-cormorant)] text-2xl italic text-text-primary md:text-3xl"
          >
            SPEQS
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <NavLink key={link.label} href={link.href} label={link.label} />
            ))}
          </div>

          <div className="flex items-center gap-4">
            <AuthNav />
            <Link href="/cart" className="relative cursor-pointer p-2 text-text-primary">
              <ShoppingBag className="h-5 w-5" />
              <AnimatePresence>
                {itemCount > 0 && (
                  <motion.span
                    key={itemCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                    className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent-1 text-[10px] font-bold text-white"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            <button
              className="cursor-pointer p-2 text-text-primary md:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass fixed inset-0 z-[60] flex flex-col items-center justify-center"
          >
            <button
              className="absolute top-6 right-6 cursor-pointer p-2 text-text-primary"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.div
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
              className="flex flex-col items-center gap-8"
            >
              {navLinks.map((link) => (
                <motion.div
                  key={link.label}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 },
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-[family-name:var(--font-cormorant)] text-3xl text-text-primary"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 },
                }}
              >
                <Link
                  href="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="font-[family-name:var(--font-cormorant)] text-3xl text-text-primary"
                >
                  Profile
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setMobileOpen(false)}
                  className="font-[family-name:var(--font-cormorant)] text-3xl text-accent-1"
                >
                  Cart ({itemCount})
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
