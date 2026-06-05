import { cn } from "@/lib/utils";
import type { ProductBadge } from "@/lib/products";

const badgeStyles: Record<ProductBadge, string> = {
  New: "bg-accent-2/20 text-accent-2 border-accent-2/30",
  Bestseller: "bg-accent-1/20 text-accent-1 border-accent-1/30",
  Sale: "bg-accent-3/20 text-accent-3 border-accent-3/30",
};

interface BadgeProps {
  label: ProductBadge;
  className?: string;
}

export function Badge({ label, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide uppercase",
        badgeStyles[label],
        className
      )}
    >
      {label}
    </span>
  );
}
