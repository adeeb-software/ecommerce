// src/cart/CartContext.tsx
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

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<Cart | null>(null);
  const [cartId, setCartId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  // 🔹 init cart (first load)
  useEffect(() => {
    const initCart = async () => {
      try {
        const storedCartId = localStorage.getItem(CART_ID_KEY);

        if (storedCartId) {
          // عنده كارت سابق
          const existingCart = await getCart(storedCartId);
          // setCart(existingCart);
          setCart({
            ...existingCart,
            items: existingCart.items ?? [],
          });

          setCartId(existingCart.id);
        } else {
          // مستخدم جديد
          const newCart = await createCart();
          localStorage.setItem(CART_ID_KEY, newCart.id.toString());
          //setCart(newCart);
          setCart({
            ...newCart,
            items: newCart.items ?? [],
          });
          setCartId(newCart.id);
        }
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
      setCart((prev) => ({
        ...prev!,
        items: [
          ...(prev?.items ?? []),
          { product, quantity: 1, totalPrice: product.price },
        ],
        totalPrice: (prev?.totalPrice ?? 0) + product.price,
        updatedCart,
      }));
    } catch (error) {
      console.error("Failed to add item to cart", error);
    }
  };

  if (loading) return null; // لاحقًا Spinner

  const removeItem = async (productId: number): Promise<Cart> => {
    if (!cartId) throw new Error("No cart ID");
    await removeItemFromCart(cartId, productId);

    const updatedCart = await getCart(cartId.toString());
    setCart({
      ...updatedCart,
      items: updatedCart.items ?? [],
    });
    return updatedCart;
  };
  const clearallCart = async (cartId: number) => {
    if (!cartId) return;
    await clearCart(cartId);
    setCart({ id: cartId, items: [], totalPrice: 0 });
    await getCart(cartId.toString());
  };

  console.log("CartContext rendered with cart:", cart, cartId);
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
