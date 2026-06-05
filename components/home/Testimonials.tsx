"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Creative Director",
    avatar: "SC",
    rating: 5,
    text: "The Aurora Titanium frames are impossibly light. I've worn them every day for six months — pure perfection.",
  },
  {
    name: "Marcus Webb",
    role: "Architect",
    avatar: "MW",
    rating: 5,
    text: "SPEQS changed how I think about eyewear. The craftsmanship rivals luxury brands at half the price.",
  },
  {
    name: "Elena Rodriguez",
    role: "Fashion Editor",
    avatar: "ER",
    rating: 5,
    text: "The Velvet Cat-Eye is my signature look now. Compliments everywhere I go. Stunning design.",
  },
  {
    name: "James Park",
    role: "Software Engineer",
    avatar: "JP",
    rating: 5,
    text: "Blue light filtering actually works. My eye strain disappeared within a week. Worth every penny.",
  },
  {
    name: "Aisha Patel",
    role: "Photographer",
    avatar: "AP",
    rating: 5,
    text: "Try at Home program sold me. Five frames, picked the Zenith Aviator. Customer service is exceptional.",
  },
  {
    name: "David Kim",
    role: "Entrepreneur",
    avatar: "DK",
    rating: 5,
    text: "From packaging to product, everything screams premium. SPEQS is the future of eyewear.",
  },
];

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <GlassCard className="w-[320px] shrink-0 p-6">
      <div className="mb-3 flex gap-1">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-accent-2 text-accent-2" />
        ))}
      </div>
      <p className="text-sm leading-relaxed text-text-muted">&ldquo;{t.text}&rdquo;</p>
      <div className="mt-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-1/20 text-xs font-medium text-accent-1">
          {t.avatar}
        </div>
        <div>
          <p className="text-sm font-medium text-text-primary">{t.name}</p>
          <p className="text-xs text-text-muted">{t.role}</p>
        </div>
      </div>
    </GlassCard>
  );
}

export function Testimonials() {
  const duplicated = [...testimonials, ...testimonials];

  return (
    <section className="relative z-10 overflow-hidden py-20">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 text-center font-[family-name:var(--font-cormorant)] text-4xl text-text-primary md:text-5xl"
      >
        Loved by Thousands
      </motion.h2>

      <div className="relative">
        <motion.div
          className="flex gap-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {duplicated.map((t, i) => (
            <TestimonialCard key={`${t.name}-${i}`} t={t} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
