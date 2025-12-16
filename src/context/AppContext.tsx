"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "../types/product";
import axios from "axios";

interface AppContextType {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Product) => void;
  deleteProduct: (id: string) => void;
  getProductById: (id: string) => Product | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// const initialProducts: Product[] = [
//   {
//     id: "1",
//     name: "Laptop Pro",
//     description: "High-performance laptop for professionals.",
//     price: 1200,
//     category: "Electronics",
//     stock: 50,
//     status: true,
//   },
//   {
//     id: "2",
//     name: "Smartphone X",
//     description: "Latest smartphone with advanced features.",
//     price: 800,
//     category: "Electronics",
//     stock: 120,
//     status: true,
//   },
//   {
//     id: "3",
//     name: "Wireless Headphones",
//     description: "Premium wireless headphones with noise cancellation.",
//     price: 150,
//     category: "Accessories",
//     stock: 300,
//     status: true,
//   },
// ];

export function AppProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    getAllProducts();
  }, []);

  const getAllProducts = async () => {
    try {
      // call data from api
      const result = await axios.get("http://localhost:8181/api/products");
      console.log(result.data);

      // store data to state products
      setProducts(result.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addProduct = async (product: Product) => {
    try {
      // - prepare data for create new product
      const newProduct = product;
      // - request.post to api
      const result = await axios.post(
        "http://localhost:8181/api/products/create",
        newProduct
      );
      // - if response success show alert
      if (result.data.status === "success") {
        alert(result.data.message);
        getAllProducts();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const updateProduct = (id: string, updatedProduct: Product) => {
    setProducts(products.map((p) => (p.id === id ? updatedProduct : p)));
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const getProductById = (id: string) => {
    return products.find((p) => p.id === id);
  };

  return (
    <AppContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        getProductById,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
}
