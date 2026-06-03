import {
  mockCreateProduct,
  mockDeleteProduct,
  mockGetProducts,
} from "../../../mock/products/products.mock";

export interface ProductsResposne {
  id: number;
  name: string;
  price: number;
  description: string;
  categoryId: number;
  /** Path or filename under public/images/products/ */
  image?: string;
}

export interface CreateProductPayload {
  name: string;
  price: number;
  description: string;
  categoryId: number;
  image?: string;
}

export const getProducts = async (): Promise<ProductsResposne[]> =>
  mockGetProducts();

export const createProduct = async (
  payload: CreateProductPayload,
): Promise<ProductsResposne> => mockCreateProduct(payload);

export const deleteProduct = async (id: number): Promise<void> =>
  mockDeleteProduct(id);
