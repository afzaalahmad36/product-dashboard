"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "./ui/button";
import { Pencil, Trash2 } from "lucide-react";
import ProductModal from "./ProductModal";

export default function ProductCard({ product, onDelete, onSave }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card className="group relative overflow-hidden p-3! justify-between transition-all duration-300 hover:shadow-lg">
        {/* Discount badge */}
        {product.discount && (
          <span className="absolute left-3 top-3 z-10 rounded bg-red-500 px-2 py-1 text-xs font-bold text-white">
            -{product.discount}%
          </span>
        )}

        {/* Image */}
        <div className="flex h-44 items-center justify-center overflow-hidden rounded-md bg-gray-50 p-4">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <CardContent className="space-y-2 p-2">
          {/* Title */}
          <h2 className="line-clamp-2 text-sm font-medium text-gray-800!">
            {product.title}
          </h2>

          {/* Price */}
          <div className="flex items-center gap-2">
            <p className="text-lg font-bold text-orange-600">
              ${product.price}
            </p>

            {product.oldPrice && (
              <p className="text-xs text-gray-400 line-through">
                ${product.oldPrice}
              </p>
            )}
          </div>

          {/* Admin Actions */}
          <div className="mt-3 flex gap-2">
            <Button
              onClick={() => setOpen(true)}
              className="flex-1 items-center justify-center rounded-xl! h-10! text-white! gap-1 bg-orange-500! hover:bg-orange-600!"
            >
              <Pencil className="h-4 w-4 text-white" />
              Edit
            </Button>

            <Button
              onClick={() => onDelete(product.id)}
              className="flex-1 items-center justify-center rounded-xl! h-10! text-white! gap-1 bg-red-500! hover:bg-red-600!"
            >
              <Trash2 className="h-4 w-4 text-white" />
              Delete
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Modal */}
      <ProductModal
        open={open}
        setOpen={setOpen}
        product={product}
        onSave={onSave}
      />
    </>
  );
}
