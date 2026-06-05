import Image from "next/image";
import { getProductThumbnail, cn } from "@/lib/utils";

interface ProductImageProps {
  images: string[];
  alt: string;
  fill?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

export function ProductImage({
  images,
  alt,
  fill,
  className,
  sizes,
  priority,
  width,
  height,
}: ProductImageProps) {
  const src = getProductThumbnail(images);

  if (!src) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-glass-bg text-text-muted",
          fill && "absolute inset-0",
          className
        )}
        aria-label={alt}
      >
        <span className="text-xs">No image</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={width}
      height={height}
      className={className}
      sizes={sizes}
      priority={priority}
    />
  );
}
