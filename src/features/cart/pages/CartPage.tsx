// src/cart/CartPage.tsx
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../shared/components/ui/card";

import { Button } from "../../../shared/components/ui/button";
import { useCart } from "../context/CartContext";
import { useEffect } from "react";
import { t } from "i18next";
//import { clearCart } from "@/api/cart"; // تأكد من استيراد الدالة

export const CartPage = () => {
  const { cart, loading, removeItem, clearallCart } = useCart();
  useEffect(() => {
    console.log("Cart data:", cart);
  }, [cart]);

  if (loading) {
    return <p>Loading cart...</p>;
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return <h2>{t("Your cart is empty")}</h2>;
  }

  return (
    <Card className="flex flex-col h-full transition">
      <CardHeader>
        <CardTitle>{t("Your Cart")}</CardTitle>

        <CardDescription>
          {cart.items.map((items) => (
            <li key={items.product.id}>
              <strong>{items.product.name}</strong>
              <br />
              {t("Price")} : ${items.product.price}
              <br />
              {t("Quantity")} : {items.quantity}
              <br />
              <br />
              <Button onClick={() => removeItem(items.product.id)}>
                {t("Remove")}
              </Button>
              <p>................</p>
            </li>
          ))}
        </CardDescription>

        <CardAction />
      </CardHeader>

      <CardContent className="text-lg font-semibold mt-auto">
        {t("Total")}: ${cart.totalPrice}
      </CardContent>
      <Button onClick={() => clearallCart(cart.id)} className="mt-4">
        {t("Clear Cart")}
      </Button>
    </Card>
  );
};

export default CartPage;
