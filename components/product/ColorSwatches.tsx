"use client";

import { motion } from "framer-motion";

interface ColorSwatchesProps {
  colors: string[];
  selected: string;
  onSelect: (color: string) => void;
}

export function ColorSwatches({ colors, selected, onSelect }: ColorSwatchesProps) {
  return (
    <div className="flex gap-3">
      {colors.map((color) => (
        <button
          key={color}
          onClick={() => onSelect(color)}
          className="relative cursor-pointer"
          aria-label={`Select color ${color}`}
        >
          <div
            className="h-8 w-8 rounded-full border border-glass-border"
            style={{ backgroundColor: color }}
          />
          {selected === color && (
            <motion.div
              layoutId="color-ring"
              className="absolute -inset-1 rounded-full border-2 border-accent-1"
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            />
          )}
        </button>
      ))}
    </div>
  );
}
