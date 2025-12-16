"use client"

import { type FormEvent, useState } from "react"
import type { Product } from "../../types/product"
import Input from "../ui/Input"
import Select from "../ui/Select"
import Toggle from "../ui/Toggle"
import Button from "../ui/Button"
import Card from "../ui/Card"

interface ProductFormProps {
  product?: Product
  onSubmit: (product: Omit<Product, "id">) => void
  title: string
}

export default function ProductForm({ product, onSubmit, title }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: product?.name || "",
    description: product?.description || "",
    price: product?.price || 0,
    stock: product?.stock || 0,
    category: product?.category || "Electronics",
    status: product?.status ?? true,
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <Card>
      <h2 className="text-(--color-text-dark) text-[22px] font-bold leading-tight tracking-[-0.015em] pb-5">{title}</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          label="Product Name"
          id="product-name"
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />

        <div>
          <label className="text-sm font-medium text-(--color-text-dark)" htmlFor="product-desc">
            Description
          </label>
          <textarea
            className="mt-1 block w-full rounded-lg border-(--color-primary)/30 bg-(--color-primary)/10 text-(--color-text-dark) focus:ring-(--color-primary) focus:border-(--color-primary) px-4 py-2"
            id="product-desc"
            rows={3}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Price"
            id="product-price"
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
            required
          />
          <Input
            label="Stock"
            id="product-stock"
            type="number"
            value={formData.stock}
            onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
            required
          />
        </div>

        <Select
          label="Category"
          id="product-category"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        >
          <option>Electronics</option>
          <option>Accessories</option>
          <option>Wearables</option>
        </Select>

        {!product && (
          <div>
            <label className="text-sm font-medium text-(--color-text-dark)">Upload Image</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-(--color-primary)/30 border-dashed rounded-lg">
              <div className="space-y-1 text-center">
                <span className="material-symbols-outlined text-4xl text-(--color-text-light)">cloud_upload</span>
                <p className="text-sm text-(--color-text-light)">
                  Drag & drop or <span className="text-(--color-primary) font-semibold">browse</span>
                </p>
              </div>
            </div>
          </div>
        )}

        <Toggle
          label="Status"
          checked={formData.status}
          onChange={(checked) => setFormData({ ...formData, status: checked })}
        />

        <Button type="submit" variant="primary" fullWidth>
          {product ? "Save Changes" : "Create Product"}
        </Button>
      </form>
    </Card>
  )
}
