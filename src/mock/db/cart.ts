import { getItem, setItem } from "../helpers/storage";
import type { MockProduct } from "./products";

export interface MockCartItem {
  product: MockProduct;
  quantity: number;
  totalPrice: number;
}

export interface MockCart {
  id: number;
  items: MockCartItem[];
  totalPrice: number;
}

export const CARTS_STORAGE_KEY = "mock_carts";

type CartsStore = Record<string, MockCart>;

function getCartsStore(): CartsStore {
  return getItem<CartsStore>(CARTS_STORAGE_KEY, {});
}

function saveCartsStore(store: CartsStore): void {
  setItem(CARTS_STORAGE_KEY, store);
}

export function getCartById(cartId: number | string): MockCart | undefined {
  const store = getCartsStore();
  return store[String(cartId)];
}

export function saveCart(cart: MockCart): MockCart {
  const store = getCartsStore();
  store[String(cart.id)] = cart;
  saveCartsStore(store);
  return cart;
}

export function createEmptyCart(): MockCart {
  const store = getCartsStore();
  const nextId =
    Object.values(store).reduce((max, cart) => Math.max(max, cart.id), 0) + 1;

  const cart: MockCart = {
    id: nextId,
    items: [],
    totalPrice: 0,
  };

  saveCart(cart);
  return cart;
}

function recalculateTotal(items: MockCartItem[]): number {
  return items.reduce((sum, item) => sum + item.totalPrice, 0);
}

export function addProductToCart(
  cart: MockCart,
  product: MockProduct,
  quantity = 1,
): MockCart {
  const items = [...cart.items];
  const existing = items.find((item) => item.product.id === product.id);

  if (existing) {
    existing.quantity += quantity;
    existing.totalPrice = existing.product.price * existing.quantity;
  } else {
    items.push({
      product,
      quantity,
      totalPrice: product.price * quantity,
    });
  }

  const updated: MockCart = {
    ...cart,
    items,
    totalPrice: recalculateTotal(items),
  };

  return saveCart(updated);
}

export function removeProductFromCart(
  cart: MockCart,
  productId: number,
): MockCart {
  const items = cart.items.filter((item) => item.product.id !== productId);
  const updated: MockCart = {
    ...cart,
    items,
    totalPrice: recalculateTotal(items),
  };

  return saveCart(updated);
}

export function clearCartItems(cart: MockCart): MockCart {
  const updated: MockCart = {
    ...cart,
    items: [],
    totalPrice: 0,
  };

  return saveCart(updated);
}
