"use client";

import { motion } from "framer-motion";
import type { Product } from "@/lib/products";
import { ProductCard } from "@/components/product/ProductCard";

const title = "Featured Frames";

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  const featured = products.filter((p) => p.badge === "Bestseller" || p.badge === "New").slice(0, 4);

  return (
    <section className="relative z-10 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-wrap gap-3 overflow-hidden">
          {title.split(" ").map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-[family-name:var(--font-cormorant)] text-4xl text-text-primary md:text-5xl"
            >
              {word}
            </motion.span>
          ))}
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {featured.map((product) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
