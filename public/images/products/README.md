# Product images

## Folders in use

| Folder | Category | Products |
|--------|----------|----------|
| `طقم ألماس وسط/` | Diamond (categoryId: 1) | 20 images |
| `اطقم ذهب برازيلي/` | Brazilian gold (categoryId: 2) | 11 images |

Product data is generated in `src/mock/db/products.ts` from filenames in `product-image-files.ts`.

After adding or renaming files, update that list and bump `PRODUCTS_SEED_VERSION` in `products.ts`, then refresh the app.

Duplicate gold variants (`WhatsApp Image 7.jpg`, `7s.jpg`) are not used; `WhatsApp Image 7.jpeg` is used instead.
