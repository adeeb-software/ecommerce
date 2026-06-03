import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import {
  getProductImageUrl,
  PRODUCT_IMAGE_PLACEHOLDER,
  type ProductWithImage,
} from "@/shared/lib/product-image";

type ProductImageProps = {
  product: ProductWithImage;
  alt: string;
  className?: string;
  imageClassName?: string;
};

export function ProductImage({
  product,
  alt,
  className,
  imageClassName,
}: ProductImageProps) {
  const [src, setSrc] = useState(() => getProductImageUrl(product));

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-muted/40",
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={cn("h-full w-full object-cover", imageClassName)}
        onError={() => {
          if (src !== PRODUCT_IMAGE_PLACEHOLDER) {
            setSrc(PRODUCT_IMAGE_PLACEHOLDER);
          }
        }}
      />
    </div>
  );
}
