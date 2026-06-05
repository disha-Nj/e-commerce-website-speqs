"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Share2, Globe, Mail } from "lucide-react";
import { GlassInput } from "@/components/ui/GlassInput";
import { GlassButton } from "@/components/ui/GlassButton";

const footerLinks = {
  Shop: [
    { label: "All Frames", href: "/shop" },
    { label: "Sunglasses", href: "/shop" },
    { label: "Blue Light", href: "/shop" },
    { label: "Accessories", href: "/shop" },
  ],
  Support: [
    { label: "FAQ", href: "#" },
    { label: "Shipping", href: "#" },
    { label: "Returns", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Sustainability", href: "#" },
  ],
};

const socials = [
  { icon: Share2, href: "#", label: "Social" },
  { icon: Globe, href: "#", label: "Website" },
  { icon: Mail, href: "#", label: "Email" },
];

export function Footer() {
  return (
    <footer className="relative z-10 mt-20 px-6 pb-8">
      <div className="glass mx-auto max-w-7xl p-8 md:p-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="font-[family-name:var(--font-cormorant)] text-3xl italic text-text-primary"
            >
              SPEQS
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-muted">
              Premium eyewear crafted for those who see the world differently.
              Style, comfort, and clarity in every frame.
            </p>
            <div className="mt-6 flex gap-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.15 }}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-glass-border text-text-muted transition-colors hover:border-accent-1 hover:text-accent-1"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-4 text-sm font-medium tracking-wider text-text-primary uppercase">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-muted transition-colors hover:text-accent-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-glass-border pt-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-md flex-1">
              <h4 className="mb-3 text-sm font-medium text-text-primary">
                Join the SPEQS newsletter
              </h4>
              <div className="flex gap-3">
                <GlassInput placeholder="your@email.com" className="flex-1" />
                <GlassButton variant="primary">Subscribe</GlassButton>
              </div>
            </div>
            <p className="text-xs text-text-muted">
              &copy; {new Date().getFullYear()} SPEQS. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
