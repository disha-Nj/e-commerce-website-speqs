"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ChevronDown, Glasses } from "lucide-react";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { products } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { ProductImage } from "@/components/ui/ProductImage";

const bestseller = products.find((p) => p.badge === "Bestseller") ?? products[0];

const floatingGlasses = [
  { x: "10%", y: "20%", delay: 0, duration: 8 },
  { x: "80%", y: "15%", delay: 1, duration: 10 },
  { x: "75%", y: "70%", delay: 2, duration: 9 },
  { x: "15%", y: "75%", delay: 0.5, duration: 11 },
];

function TiltCard() {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className="relative w-full max-w-sm"
    >
      <GlassCard className="overflow-hidden p-6" glow>
        <div className="relative aspect-square overflow-hidden rounded-xl">
          <ProductImage
            images={bestseller.images}
            alt={bestseller.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 400px"
            priority
          />
        </div>
        <div className="mt-4">
          <p className="text-xs tracking-widest text-accent-2 uppercase">Bestseller</p>
          <h3 className="font-[family-name:var(--font-cormorant)] text-2xl text-text-primary">
            {bestseller.name}
          </h3>
          <p className="font-[family-name:var(--font-space-mono)] text-lg text-accent-1">
            {formatPrice(bestseller.price)}
          </p>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center px-6 pt-24">
      {floatingGlasses.map((g, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute text-accent-1/20"
          style={{ left: g.x, top: g.y }}
          animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
          transition={{
            duration: g.duration,
            repeat: Infinity,
            delay: g.delay,
            ease: "easeInOut",
          }}
        >
          <Glasses className="h-12 w-12 md:h-16 md:w-16" />
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-cormorant)] text-5xl leading-[1.1] font-light md:text-7xl lg:text-[96px]"
          >
            <span className="shimmer-text">See the World</span>
            <br />
            <span className="shimmer-text">in Style</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-6 max-w-md text-lg text-text-muted"
          >
            Discover premium eyewear that blends cutting-edge design with
            uncompromising craftsmanship. Your vision, elevated.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link href="/shop">
              <GlassButton variant="primary" magnetic>
                Shop Now
              </GlassButton>
            </Link>
            <GlassButton variant="ghost">View Lookbook</GlassButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex justify-center lg:justify-end"
        >
          <TiltCard />
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="h-6 w-6 text-text-muted" />
      </motion.div>
    </section>
  );
}
