import {
  addProductToCart,
  clearCartItems,
  createEmptyCart,
  getCartById,
  removeProductFromCart,
  type MockCart,
} from "../db/cart";
import { findProductById } from "../db/products";
import { delay } from "../helpers/delay";
import { rejectWith } from "../helpers/response";

export async function mockCreateCart(): Promise<MockCart> {
  await delay();
  return createEmptyCart();
}

export async function mockGetCart(cartId: string): Promise<MockCart> {
  await delay();

  const cart = getCartById(cartId);

  if (!cart) {
    return rejectWith("Cart not found", 404);
  }

  return {
    ...cart,
    items: cart.items ?? [],
  };
}

export async function mockAddItemToCart(
  cartId: number,
  productId: number,
  quantity = 1,
): Promise<MockCart> {
  await delay();

  const cart = getCartById(cartId);

  if (!cart) {
    return rejectWith("Cart not found", 404);
  }

  const product = findProductById(productId);

  if (!product) {
    return rejectWith("Product not found", 404);
  }

  return addProductToCart(cart, product, quantity);
}

export async function mockClearCart(cartId: number): Promise<void> {
  await delay();

  const cart = getCartById(cartId);

  if (!cart) {
    return rejectWith("Cart not found", 404);
  }

  clearCartItems(cart);
}

export async function mockRemoveItemFromCart(
  cartId: number,
  productId: number,
): Promise<MockCart> {
  await delay();

  const cart = getCartById(cartId);

  if (!cart) {
    return rejectWith("Cart not found", 404);
  }

  const itemExists = cart.items.some((item) => item.product.id === productId);

  if (!itemExists) {
    return rejectWith("Item not found in cart", 404);
  }

  return removeProductFromCart(cart, productId);
}
