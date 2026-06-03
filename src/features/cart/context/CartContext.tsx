import { createContext, useContext, useEffect, useState } from "react";
import {
  addItemToCart,
  createCart,
  getCart,
  clearCart,
  removeItemFromCart,
} from "@/features/cart/api/cart";
import type { Cart } from "@/features/cart/api/cart";
import type { ProductsResposne } from "../../products/api/products";

interface CartContextType {
  cart: Cart | null;
  loading: boolean;
  addToCart: (product: ProductsResposne) => Promise<void>;
  removeItem: (productId: number) => Promise<Cart>;
  clearallCart: (cartId: number) => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_ID_KEY = "cart_id";

function normalizeCart(cart: Cart): Cart {
  return {
    ...cart,
    items: cart.items ?? [],
  };
}

async function loadOrCreateCart(): Promise<Cart> {
  const storedCartId = localStorage.getItem(CART_ID_KEY);

  if (storedCartId) {
    try {
      const existingCart = await getCart(storedCartId);
      return normalizeCart(existingCart);
    } catch {
      // cart_id قديم (مثلاً بعد مسح mock_carts) — ننشئ سلة جديدة
      localStorage.removeItem(CART_ID_KEY);
    }
  }

  const newCart = await createCart();
  localStorage.setItem(CART_ID_KEY, String(newCart.id));
  return normalizeCart(newCart);
}

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<Cart | null>(null);
  const [cartId, setCartId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initCart = async () => {
      try {
        const activeCart = await loadOrCreateCart();
        setCart(activeCart);
        setCartId(activeCart.id);
      } catch (error) {
        console.error("Failed to initialize cart", error);
      } finally {
        setLoading(false);
      }
    };

    initCart();
  }, []);

  const addToCart = async (product: ProductsResposne) => {
    if (!cartId) return;

    try {
      const updatedCart = await addItemToCart(cartId, product.id, 1);
      setCart(normalizeCart(updatedCart));
    } catch (error) {
      console.error("Failed to add item to cart", error);
    }
  };

  const removeItem = async (productId: number): Promise<Cart> => {
    if (!cartId) throw new Error("No cart ID");

    const updatedCart = await removeItemFromCart(cartId, productId);
    const normalized = normalizeCart(updatedCart);
    setCart(normalized);
    return normalized;
  };

  const clearallCart = async (id: number) => {
    if (!id) return;

    await clearCart(id);
    setCart({ id, items: [], totalPrice: 0 });
  };

  return (
    <CartContext.Provider
      value={{ cart, loading, addToCart, removeItem, clearallCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
};
