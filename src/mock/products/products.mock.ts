import {
  getProducts as getProductsFromDb,
  markProductDeleted,
  saveProducts,
  type MockProduct,
} from "../db/products";
import { delay } from "../helpers/delay";
import { rejectWith } from "../helpers/response";

export interface MockCreateProductPayload {
  name: string;
  price: number;
  description: string;
  categoryId: number;
}

export async function mockGetProducts(): Promise<MockProduct[]> {
  await delay();
  return getProductsFromDb();
}

export async function mockCreateProduct(
  payload: MockCreateProductPayload,
): Promise<MockProduct> {
  await delay();

  const products = getProductsFromDb();
  const product: MockProduct = {
    id: products.reduce((max, p) => Math.max(max, p.id), 0) + 1,
    ...payload,
  };

  saveProducts([...products, product]);
  return product;
}

export async function mockDeleteProduct(id: number): Promise<void> {
  await delay();

  const products = getProductsFromDb();
  const exists = products.some((product) => product.id === id);

  if (!exists) {
    return rejectWith("Product not found", 404);
  }

  // حذف للجلسة فقط — بعد refresh تعود المنتجات من الكتالوج
  markProductDeleted(id);
}
