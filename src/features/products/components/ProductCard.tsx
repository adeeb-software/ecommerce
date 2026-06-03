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
import { ProductImage } from "@/shared/components/products/product-image";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

interface ProductCardProps {
  product: ProductsResposne;
  onAddToCart: (product: ProductsResposne) => void;
  onDelete: (id: number) => void;
}

const ProductCard = ({ product, onAddToCart, onDelete }: ProductCardProps) => {
  const { t } = useTranslation();

  return (
    <li className="group">
      <Card className="flex h-full flex-col overflow-hidden shadow transition duration-300 hover:-translate-y-1 hover:shadow-xl">
        <ProductImage
          product={product}
          alt={product.name}
          className="aspect-[4/3] w-full"
        />
        <CardHeader className="pb-2">
          <CardTitle className="line-clamp-1">{product.name}</CardTitle>
          <CardDescription className="line-clamp-2">
            {product.description}
          </CardDescription>
          <CardAction />
        </CardHeader>
        <CardContent className="text-lg font-semibold">
          ${product.price}
        </CardContent>
        <CardFooter className="mt-auto gap-2">
          <Button
            className="w-full sm:w-auto"
            onClick={() => {
              onAddToCart(product);
              toast.success(`${product.name} added to cart!`, {
                description: "Check your cart to see the item.",
              });
            }}
          >
            {t("cart.add")}
          </Button>
          <Button
            variant="destructive"
            size="icon"
            onClick={() => onDelete(product.id)}
            className="opacity-0 transition-opacity group-hover:opacity-100"
          >
            🗑️
          </Button>
        </CardFooter>
      </Card>
    </li>
  );
};

export default ProductCard;
