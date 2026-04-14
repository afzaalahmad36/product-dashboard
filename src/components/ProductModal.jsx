"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function ProductModal({ open, setOpen, product, onSave }) {
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    oldPrice: "",
    image: "",
    discount: "",
  });

  // Prefill when product changes
  useEffect(() => {
    if (product) {
      const timer = setTimeout(() => {
        setFormData({
          title: product.title || "",
          price: product.price || "",
          oldPrice: product.oldPrice || "",
          image: product.image || "",
          discount: product.discount || "",
        });
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [product]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = () => {
    onSave({
      ...product,
      ...formData,
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md p-10!">
        <DialogHeader>
          <DialogTitle className="text-gray-800!">Edit Product</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-2">
          {/* Title */}
          <div className="pb-2!">
            <Label>Title</Label>
            <Input
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="bg-gray-100! rounded-xl! p-4! mt-1!"
            />
          </div>

          {/* Price */}
          <div className="pb-2!">
            <Label>Price</Label>
            <Input
              name="price"
              type="number"
              value={formData.price}
              onChange={handleChange}
              className="bg-gray-100! rounded-xl! p-4! mt-1!"
            />
          </div>

          {/* Old Price */}
          <div className="pb-2!">
            <Label>Old Price</Label>
            <Input
              name="oldPrice"
              type="number"
              value={formData.oldPrice}
              onChange={handleChange}
              className="bg-gray-100! rounded-xl! p-4! mt-1!"
            />
          </div>

          {/* Discount */}
          <div className="pb-2!">
            <Label>Discount (%)</Label>
            <Input
              name="discount"
              type="number"
              value={formData.discount}
              onChange={handleChange}
              className="bg-gray-100! rounded-xl! p-4! mt-1!"
            />
          </div>

          {/* Image URL */}
          <div>
            <Label>Image URL</Label>
            <Input
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="bg-gray-100! rounded-xl! p-4! mt-1!"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              className="p-4! rounded-xl! text-white! h-10! bg-red-500!"
            >
              Cancel
            </Button>

            <Button
              onClick={handleSubmit}
              className="bg-orange-500! p-4! h-10! rounded-xl! hover:bg-orange-600 text-white!"
            >
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
