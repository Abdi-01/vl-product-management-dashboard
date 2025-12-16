"use client"

import type { Product } from "../../types/product"
import { formatCurrency } from "../../utils/formatCurrency"
import Button from "../ui/Button"

interface ProductRowProps {
  product: Product
  onEdit: () => void
  onDelete: () => void
}

export default function ProductRow({ product, onEdit, onDelete }: ProductRowProps) {
  return (
    <tr className="border-t border-t-(--color-primary)/20 hover:bg-(--color-primary)/5 transition-colors">
      <td className="h-[72px] px-4 py-2 text-(--color-text-dark) text-sm font-normal leading-normal">{product.name}</td>
      <td className="h-[72px] px-4 py-2 text-(--color-text-light) text-sm font-normal leading-normal">
        {formatCurrency(product.price)}
      </td>
      <td className="h-[72px] px-4 py-2 text-(--color-text-light) text-sm font-normal leading-normal">
        {product.category}
      </td>
      <td className="h-[72px] px-4 py-2 text-(--color-text-light) text-sm font-normal leading-normal">
        {product.stock}
      </td>
      <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal">
        <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-8 px-4 bg-(--color-primary)/20 text-(--color-text-dark) text-sm font-medium leading-normal w-full max-w-[120px]">
          <span className="truncate">{product.status ? "In Stock" : "Out of Stock"}</span>
        </button>
      </td>
      <td className="h-[72px] px-4 py-2 text-sm font-bold leading-normal tracking-[0.015em]">
        <div className="flex items-center gap-2">
          <Button variant="icon" onClick={onEdit}>
            <span className="material-symbols-outlined text-base">edit</span>
          </Button>
          <Button variant="icon" onClick={onDelete}>
            <span className="material-symbols-outlined text-base">delete</span>
          </Button>
        </div>
      </td>
    </tr>
  )
}
