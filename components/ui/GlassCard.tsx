"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  hover?: boolean;
  glow?: boolean;
}

export function GlassCard({
  children,
  className,
  hover = false,
  glow = false,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        "glass",
        hover && "glass-hover transition-colors duration-300",
        glow && "hover:shadow-[0_0_30px_rgba(124,110,255,0.3)]",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
