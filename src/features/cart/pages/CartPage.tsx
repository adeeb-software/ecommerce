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
import { useTranslation } from "react-i18next";
import { ProductImage } from "@/shared/components/products/product-image";
//import { clearCart } from "@/api/cart"; // تأكد من استيراد الدالة

export const CartPage = () => {
  const { t } = useTranslation();
  const { cart, loading, removeItem, clearallCart } = useCart();
  useEffect(() => {
    console.log("Cart data:", cart);
  }, [cart]);

  if (loading) {
    return <p>{t("cart.loading")}</p>;
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return <h2>{t("cart.empty")}</h2>;
  }

  return (
    <Card className="flex flex-col h-full transition">
      <CardHeader>
        <CardTitle>{t("cart.title")}</CardTitle>

        <CardDescription>
          {cart.items.map((items) => (
            <li key={items.product.id} className="flex gap-4 py-3">
              <ProductImage
                product={items.product}
                alt={items.product.name}
                className="h-20 w-20 shrink-0 rounded-lg"
              />
              <div>
              <strong>{items.product.name}</strong>
              <br />
              {t("cart.price")} : ${items.product.price}
              <br />
              {t("cart.quantity")} : {items.quantity}
              <br />
              <br />
              <Button onClick={() => removeItem(items.product.id)}>
                {t("cart.remove")}
              </Button>
              </div>
            </li>
          ))}
        </CardDescription>

        <CardAction />
      </CardHeader>

      <CardContent className="text-lg font-semibold mt-auto">
        {t("cart.total")}: ${cart.totalPrice}
      </CardContent>
      <Button onClick={() => clearallCart(cart.id)} className="mt-4">
        {t("cart.clear")}
      </Button>
    </Card>
  );
};

export default CartPage;
