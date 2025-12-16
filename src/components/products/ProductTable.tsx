import { useNavigate } from "react-router-dom"
import type { Product } from "../../types/product"
import ProductRow from "./ProductRow"

interface ProductTableProps {
  products: Product[]
  onDelete: (id: string) => void
}

export default function ProductTable({ products, onDelete }: ProductTableProps) {
  const navigate = useNavigate()

  return (
    <div className="w-full bg-white rounded-lg p-4 shadow-sm">
      <div className="px-4 py-3">
        <div className="flex overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-b-(--color-primary)/20">
                <th className="px-4 py-3 text-left text-(--color-text-dark) text-sm font-medium leading-normal">
                  Product Name
                </th>
                <th className="px-4 py-3 text-left text-(--color-text-dark) text-sm font-medium leading-normal">
                  Price
                </th>
                <th className="px-4 py-3 text-left text-(--color-text-dark) text-sm font-medium leading-normal">
                  Category
                </th>
                <th className="px-4 py-3 text-left text-(--color-text-dark) text-sm font-medium leading-normal">
                  Stock
                </th>
                <th className="px-4 py-3 text-left text-(--color-text-dark) text-sm font-medium leading-normal">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-(--color-text-light) text-sm font-medium leading-normal">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <ProductRow
                  key={product.id}
                  product={product}
                  onEdit={() => navigate(`/products/${product.id}`)}
                  onDelete={() => onDelete(product.id)}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
