import type { ProductsResposne } from "../../products/api/products";
import {
  mockAddItemToCart,
  mockClearCart,
  mockCreateCart,
  mockGetCart,
  mockRemoveItemFromCart,
} from "../../../mock/cart/cart.mock";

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

export const createCart = async (): Promise<Cart> => mockCreateCart();

export const getCart = async (cartId: string): Promise<Cart> =>
  mockGetCart(cartId);

export const addItemToCart = async (
  cartId: number,
  productId: number,
  quantity: number = 1,
): Promise<Cart> => mockAddItemToCart(cartId, productId, quantity);

export const clearCart = async (cartId: number): Promise<void> =>
  mockClearCart(cartId);

export const removeItemFromCart = async (
  cartId: number,
  productId: number,
): Promise<Cart> => mockRemoveItemFromCart(cartId, productId);
