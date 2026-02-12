// src/products/ProductCard.tsx

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../shared/components/ui/card";
import type { ProductsResposne } from "../api/products.ts";
import { Button } from "../../../shared/components/ui/button.tsx";
import { toast } from "sonner";
import { t } from "i18next";

interface ProductCardProps {
  product: ProductsResposne;
  onAddToCart: (product: ProductsResposne) => void;
  onDelete: (id: number) => void;
}

const ProductCard = ({ product, onAddToCart, onDelete }: ProductCardProps) => {
  return (
    <li className=" group">
      <Card
        className="flex flex-col h-full shadow
                hover:-translate-y-1 hover:shadow-xl
                transition duration-300 cursor-pointer"
      >
        <CardHeader>
          <CardTitle>{product.name}</CardTitle>
          <CardDescription>{product.description}</CardDescription>
          <CardAction></CardAction>
        </CardHeader>
        <CardContent className="text-lg font-semibold mt-auto">
          ${product.price}
        </CardContent>
        <CardFooter className="mt-auto ">
          <Button
            className="w-full sm:w-auto"
            onClick={() => {
              onAddToCart(product);
              toast.success(`${product.name} added to cart!`, {
                description: "Check your cart to see the item.",
              });
            }}
          >
            {t("Add to Cart")}
          </Button>
          <Button
            variant="destructive"
            size="icon"
            onClick={() => onDelete(product.id)}
            className="
                    top-2 right-2
                    opacity-0
                    group-hover:opacity-100
                    transition-opacity
                    cursor-pointer
                  "
          >
            🗑️
          </Button>
        </CardFooter>
      </Card>
    </li>
  );
};

export default ProductCard;
