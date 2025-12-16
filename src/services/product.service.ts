import type { Product } from "../types/product"

// Simulate API calls for future backend integration
export const productService = {
  async getAll(): Promise<Product[]> {
    // Placeholder for future API integration
    return []
  },

  async getById(id: string): Promise<Product | null> {
    // Placeholder for future API integration
    return null
  },

  async create(product: Omit<Product, "id">): Promise<Product> {
    // Placeholder for future API integration
    return { ...product, id: Date.now().toString() }
  },

  async update(id: string, product: Product): Promise<Product> {
    // Placeholder for future API integration
    return product
  },

  async delete(id: string): Promise<void> {
    // Placeholder for future API integration
  },
}
