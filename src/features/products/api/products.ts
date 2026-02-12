import apiClient from "../../../core/api/client";

export interface ProductsResposne {
  id: number;
  name: string;
  price: number;
  description: string;
  categoryId: number;
}
export interface CreateProductPayload {
  name: string;
  price: number;
  description: string;
  categoryId: number;
}

// Products APIs

export const getProducts = async (): Promise<ProductsResposne[]> => {
  const response = await apiClient.get<ProductsResposne[]>("/products");

  return response.data;
};

export const createProduct = async (
  payload: CreateProductPayload,
): Promise<ProductsResposne> => {
  const response = await apiClient.post("/products", payload);
  return response.data;
};
export const deleteProduct = async (id: number): Promise<void> => {
  await apiClient.delete(`/products/${id}`);
};
