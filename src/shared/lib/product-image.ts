/** Product image paths under public/images/products/ */

export const PRODUCT_IMAGES_DIR = "/images/products";
export const PRODUCT_IMAGE_PLACEHOLDER = `${PRODUCT_IMAGES_DIR}/placeholder.svg`;

export type ProductWithImage = {
  id: number;
  image?: string | null;
};

/** Encodes each path segment (Arabic folder names, spaces, parentheses). */
export function encodeImagePath(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return path
    .split("/")
    .map((segment, index) =>
      index === 0 && segment === "" ? "" : encodeURIComponent(segment),
    )
    .join("/");
}

/**
 * Resolves image URL for a product.
 * - Uses `product.image` if set (absolute path or path under /images/products/)
 * - Otherwise `/images/products/{id}.jpg`
 */
export function getProductImageUrl(product: ProductWithImage): string {
  if (product.image?.trim()) {
    const value = product.image.trim();
    if (value.startsWith("http://") || value.startsWith("https://")) {
      return value;
    }
    if (value.startsWith("/")) {
      return encodeImagePath(value);
    }
    return encodeImagePath(`${PRODUCT_IMAGES_DIR}/${value}`);
  }
  return encodeImagePath(`${PRODUCT_IMAGES_DIR}/${product.id}.jpg`);
}
