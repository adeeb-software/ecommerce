import { useState } from "react";
import { Button } from "../../../shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../shared/components/ui/dialog";
import { Input } from "../../../shared/components/ui/input";
import { Textarea } from "../../../shared/components/ui/textarea";
import { createProduct } from "../api/products";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

interface Props {
  onProductCreated: () => void;
}

const CreateProductModal = ({ onProductCreated }: Props) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    categoryId: "1",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await createProduct({
        name: form.name,
        price: Number(form.price),
        description: form.description,
        categoryId: Number(form.categoryId),
      });

      toast.success("Product created successfully 🎉");
      setOpen(false);
      onProductCreated();
    } catch {
      toast.error("Failed to create product ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="fixed bottom-6 right-6 rounded-full  h-14 text-xl ">
          {t("products.createNew")}
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("products.addNew")}</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <Input
            name="name"
            placeholder="Product name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <Input
            name="price"
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            required
          />

          <Textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <Input
            name="categoryId"
            placeholder="Category ID"
            value={form.categoryId}
            onChange={handleChange}
          />

          <Button onClick={handleSubmit} disabled={loading} className="w-full">
            {loading ? t("products.saving") : t("products.create")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateProductModal;
