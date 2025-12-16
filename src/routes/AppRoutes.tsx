import { Routes, Route } from "react-router-dom"
import Layout from "../components/layout/Layout"
import DashboardPage from "../pages/Dashboard/DashboardPage"
import ProductListPage from "../pages/Products/ProductListPage"
import ProductCreatePage from "../pages/Products/ProductCreatePage"
import ProductEditPage from "../pages/Products/ProductEditPage"
import NotFound from "../pages/NotFound"

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/products/create" element={<ProductCreatePage />} />
        <Route path="/products/:id" element={<ProductEditPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
