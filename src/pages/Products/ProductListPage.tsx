"use client"

import { useNavigate } from "react-router-dom"
import { useAppContext } from "../../context/AppContext"
import ProductTable from "../../components/products/ProductTable"
import ProductForm from "../../components/products/ProductForm"
import type { Product } from "../../types/product"

export default function ProductListPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useAppContext()
  const navigate = useNavigate()

  const handleCreateProduct = (productData: Omit<Product, "id">) => {
    addProduct(productData as Product)
  }

  const handleEditProduct = (productData: Omit<Product, "id">) => {
    if (products.length > 0) {
      updateProduct(products[0].id, { ...productData, id: products[0].id })
    }
  }

  return (
    <div>
      <div className="flex flex-wrap justify-between gap-3 pb-6">
        <h1 className="text-(--color-text-dark) text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">
          Product Management
        </h1>
      </div>

      <ProductTable products={products} onDelete={deleteProduct} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <ProductForm title="Create New Product" onSubmit={handleCreateProduct} />
        <ProductForm title="Edit Product" product={products[0]} onSubmit={handleEditProduct} />
      </div>
    </div>
  )
}
