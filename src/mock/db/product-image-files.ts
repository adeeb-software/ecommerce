/** Image filenames inside public/images/products/ */

export const DIAMOND_SET_FOLDER = "طقم ألماس وسط";
export const GOLD_SET_FOLDER = "اطقم ذهب برازيلي";

export const DIAMOND_IMAGE_FILES = [
  "WhatsApp Image 13.jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.39 PM (1).jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.39 PM.jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.40 PM (1).jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.40 PM (2).jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.40 PM (3).jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.40 PM (4).jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.40 PM.jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.41 PM (1).jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.41 PM (2).jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.41 PM (3).jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.41 PM (4).jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.41 PM.jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.42 PM (1).jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.42 PM (2).jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.42 PM (3).jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.42 PM.jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.43 PM (1).jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.43 PM (2).jpeg",
  "WhatsApp Image 2026-04-12 at 3.48.43 PM.jpeg",
] as const;

export const GOLD_IMAGE_FILES = [
  "WhatsApp Image 1.jpeg",
  "WhatsApp Image 2.jpeg",
  "WhatsApp Image 3.jpeg",
  "WhatsApp Image 4.jpeg",
  "WhatsApp Image 5.jpeg",
  "WhatsApp Image 6.jpeg",
  "WhatsApp Image 7.jpeg",
  "WhatsApp Image 8.jpeg",
  "WhatsApp Image 9.jpeg",
  "WhatsApp Image 10.jpeg",
  "WhatsApp Image 11.jpeg",
] as const;

export function productImagePath(folder: string, filename: string): string {
  return `${folder}/${filename}`;
}
