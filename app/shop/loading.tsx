import { GlassCard } from "@/components/ui/GlassCard";

function ProductSkeleton() {
  return (
    <GlassCard className="overflow-hidden">
      <div className="skeleton-shimmer aspect-[4/5] rounded-t-2xl" />
      <div className="space-y-3 p-4">
        <div className="skeleton-shimmer h-3 w-16 rounded" />
        <div className="skeleton-shimmer h-5 w-3/4 rounded" />
        <div className="skeleton-shimmer h-4 w-20 rounded" />
        <div className="skeleton-shimmer h-10 w-full rounded-xl" />
      </div>
    </GlassCard>
  );
}

export default function ShopLoading() {
  return (
    <div className="px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="skeleton-shimmer mb-8 h-10 w-64 rounded" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
