import { mockProductos } from "./mockProductos"
import { mockPerfil } from "./mockPerfil"
import { mockLogin } from "./mockLogin"
import type { Product } from "../types/product"

export const APIs = {
  getProducts: async (): Promise<Product[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockProductos), 500)
    })
  },

  getProfile: async () => {
    return new Promise((res) => setTimeout(() => res(mockPerfil), 500))
  },

  login: async (email: string, password: string) => {
    return new Promise((res) =>
      setTimeout(() => res(mockLogin(email, password)), 500)
    )
  },
}