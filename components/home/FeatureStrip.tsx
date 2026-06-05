"use client";

import { motion } from "framer-motion";
import { Truck, Home, Shield, Award } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

const features = [
  { icon: Truck, title: "Free Shipping", desc: "On all orders over $150" },
  { icon: Home, title: "Try at Home", desc: "5 frames, 5 days, free returns" },
  { icon: Shield, title: "Blue Light Filter", desc: "Protect your eyes daily" },
  { icon: Award, title: "2 Year Warranty", desc: "Full coverage guarantee" },
];

export function FeatureStrip() {
  return (
    <section className="relative z-10 px-6 py-16">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.1 } },
        }}
        className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {features.map((feature) => (
          <motion.div
            key={feature.title}
            variants={{
              hidden: { opacity: 0, y: 40 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            <GlassCard hover className="flex flex-col items-center p-6 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent-1/10">
                <feature.icon className="h-5 w-5 text-accent-1" />
              </div>
              <h3 className="text-sm font-medium text-text-primary">{feature.title}</h3>
              <p className="mt-1 text-xs text-text-muted">{feature.desc}</p>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
