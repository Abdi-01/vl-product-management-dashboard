"use client"

import { useNavigate, useParams } from "react-router-dom"
import { useAppContext } from "../../context/AppContext"
import ProductForm from "../../components/products/ProductForm"
import type { Product } from "../../types/product"

export default function ProductEditPage() {
  const { id } = useParams<{ id: string }>()
  const { getProductById, updateProduct } = useAppContext()
  const navigate = useNavigate()

  const product = id ? getProductById(id) : undefined

  const handleSubmit = (productData: Omit<Product, "id">) => {
    if (id) {
      updateProduct(id, { ...productData, id })
      navigate("/products")
    }
  }

  if (!product) {
    return (
      <div>
        <h1 className="text-(--color-text-dark) text-2xl font-bold">Product not found</h1>
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-wrap justify-between gap-3 pb-6">
        <h1 className="text-(--color-text-dark) text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">
          Edit Product
        </h1>
      </div>
      <div className="max-w-2xl">
        <ProductForm title="Edit Product Details" product={product} onSubmit={handleSubmit} />
      </div>
    </div>
  )
}
