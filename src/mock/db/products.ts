import { getItem, setItem } from "../helpers/storage";
import {
  DIAMOND_IMAGE_FILES,
  DIAMOND_SET_FOLDER,
  GOLD_IMAGE_FILES,
  GOLD_SET_FOLDER,
  productImagePath,
} from "./product-image-files";

export interface MockProduct {
  id: number;
  name: string;
  price: number;
  description: string;
  categoryId: number;
  image?: string;
}

export const PRODUCTS_STORAGE_KEY = "mock_products";
export const PRODUCTS_SEED_VERSION_KEY = "mock_products_seed_version";
/** زِد الرقم عند تحديث قائمة المنتجات أو الصور */
export const PRODUCTS_SEED_VERSION = 2;

function buildSeedProducts(): MockProduct[] {
  const diamondProducts: MockProduct[] = DIAMOND_IMAGE_FILES.map(
    (file, index) => ({
      id: index + 1,
      name: `طقم ألماس وسط — موديل ${index + 1}`,
      price: 2200 + (index % 6) * 350,
      description:
        "طقم ألماس فاخر بتصميم أنيق يناسب المناسبات والإطلالات الراقية.",
      categoryId: 1,
      image: productImagePath(DIAMOND_SET_FOLDER, file),
    }),
  );

  const goldStartId = diamondProducts.length + 1;
  const goldProducts: MockProduct[] = GOLD_IMAGE_FILES.map((file, index) => ({
    id: goldStartId + index,
    name: `طقم ذهب برازيلي — موديل ${index + 1}`,
    price: 1650 + (index % 5) * 280,
    description:
      "طقم ذهب برازيلي بلمعة دافئة وتفاصيل راقية للّبس اليومي والمناسبات.",
    categoryId: 2,
    image: productImagePath(GOLD_SET_FOLDER, file),
  }));

  return [...diamondProducts, ...goldProducts];
}

export const SEED_PRODUCTS: MockProduct[] = buildSeedProducts();

export function getProducts(): MockProduct[] {
  const seedVersion = getItem<number>(PRODUCTS_SEED_VERSION_KEY, 0);

  if (seedVersion !== PRODUCTS_SEED_VERSION) {
    setItem(PRODUCTS_STORAGE_KEY, SEED_PRODUCTS);
    setItem(PRODUCTS_SEED_VERSION_KEY, PRODUCTS_SEED_VERSION);
    return [...SEED_PRODUCTS];
  }

  const stored = getItem<MockProduct[] | null>(PRODUCTS_STORAGE_KEY, null);
  if (!stored?.length) {
    setItem(PRODUCTS_STORAGE_KEY, SEED_PRODUCTS);
    return [...SEED_PRODUCTS];
  }
  return stored;
}

export function saveProducts(products: MockProduct[]): void {
  setItem(PRODUCTS_STORAGE_KEY, products);
}

export function findProductById(id: number): MockProduct | undefined {
  return getProducts().find((product) => product.id === id);
}
