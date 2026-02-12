import apiClient from "../../../core/api/client";
import type { ProductsResposne } from "./products";
export interface CartItem {
  product: ProductsResposne;
  quantity: number;
  totalPrice: number;
}

export interface Cart {
  id: number;
  items: CartItem[];
  totalPrice: number;
}

export const createCart = async (): Promise<Cart> => {
  const res = await apiClient.post("/carts");
  return res.data;
};

export const getCart = async (cartId: string): Promise<Cart> => {
  const response = await apiClient.get(`/carts/${cartId}`);
  return response.data;
};

export const addItemToCart = async (
  cartId: number,
  productId: number,
  quantity: number = 1,
): Promise<Cart> => {
  const res = await apiClient.post(`/carts/${cartId}/items`, {
    productId,
    quantity,
  });
  return res.data;
};
// Remove all items
export const clearCart = async (cartId: number): Promise<void> => {
  await apiClient.delete(`/carts/${cartId}/items`);
};

// Remove one item
export const removeItemFromCart = async (
  cartId: number,
  productId: number,
): Promise<Cart> => {
  const response = await apiClient.delete(
    `/carts/${cartId}/items/${productId}`,
  );

  return response.data;
};
