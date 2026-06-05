"use client";

import { motion } from "framer-motion";

const orbs = [
  {
    color: "rgba(124, 110, 255, 0.35)",
    size: 600,
    initial: { x: "-10%", y: "10%" },
    animate: { x: ["-10%", "5%", "-10%"], y: ["10%", "25%", "10%"] },
    duration: 20,
  },
  {
    color: "rgba(0, 212, 255, 0.25)",
    size: 500,
    initial: { x: "60%", y: "50%" },
    animate: { x: ["60%", "70%", "60%"], y: ["50%", "35%", "50%"] },
    duration: 25,
  },
  {
    color: "rgba(255, 107, 157, 0.2)",
    size: 450,
    initial: { x: "30%", y: "70%" },
    animate: { x: ["30%", "20%", "30%"], y: ["70%", "60%", "70%"] },
    duration: 18,
  },
];

export function FloatingOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: "blur(80px)",
            left: orb.initial.x,
            top: orb.initial.y,
          }}
          animate={orb.animate}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
