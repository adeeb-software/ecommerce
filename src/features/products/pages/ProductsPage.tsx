// src/products/ProductsPage.tsx
import { useEffect, useState } from "react";
import { deleteProduct, getProducts } from "../api/products.ts";
import type { ProductsResposne } from "../api/products.ts";
import ProductCard from "../components/ProductCard.tsx";
import { useCart } from "../../cart/context/CartContext.tsx";
import CreateProductModal from "../components/CreateProduct.tsx";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

const ProductsPage = () => {
  const { t } = useTranslation();
  const { addToCart } = useCart();
  // const handleAddToCart = (product: ProductsResposne) => {
  //   addToCart(product);
  // };
  const [products, setProducts] = useState<ProductsResposne[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return <p>{t("products.loading")}</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }
  const handleDelete = async (id: number): Promise<void> => {
    try {
      await deleteProduct(id);

      setProducts((prev) => prev.filter((product) => product.id !== id));

      toast.success("Product deleted 🗑️");
    } catch {
      toast.error("Failed to delete product ❌");
    }
  };

  return (
    <div>
      <h1>{t("products.title")}</h1>

      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
            onDelete={handleDelete}
          />
        ))}
      </ul>
      <CreateProductModal onProductCreated={fetchProducts} />
    </div>
  );
};

export default ProductsPage;
