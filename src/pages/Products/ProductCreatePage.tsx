"use client"

import { useNavigate } from "react-router-dom"
import { useAppContext } from "../../context/AppContext"
import ProductForm from "../../components/products/ProductForm"
import type { Product } from "../../types/product"

export default function ProductCreatePage() {
  const { addProduct } = useAppContext()
  const navigate = useNavigate()

  const handleSubmit = (productData: Omit<Product, "id">) => {
    addProduct(productData as Product)
    navigate("/products")
  }

  return (
    <div>
      <div className="flex flex-wrap justify-between gap-3 pb-6">
        <h1 className="text-(--color-text-dark) text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">
          Create New Product
        </h1>
      </div>
      <div className="max-w-2xl">
        <ProductForm title="Product Details" onSubmit={handleSubmit} />
      </div>
    </div>
  )
}
