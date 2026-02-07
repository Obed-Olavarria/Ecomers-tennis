import { create } from "zustand"
import type { Product } from "../types/product"

interface CartItem extends Product {
  qty: number
}

interface CartState {
  cart: CartItem[]
  add: (product: Product) => void
  remove: (id: number) => void
  clear: () => void
}

export const useCartStore = create<CartState>((set) => ({
  cart: [],

  add: (product) =>
    set((state) => {
      const exists = state.cart.find((i) => i.id === product.id)
      if (exists) {
        return {
          cart: state.cart.map((i) =>
            i.id === product.id ? { ...i, qty: i.qty + 1 } : i
          ),
        }
      }
      return { cart: [...state.cart, { ...product, qty: 1 }] }
    }),

  remove: (id) =>
    set((state) => ({ cart: state.cart.filter((i) => i.id !== id) })),

  clear: () => set({ cart: [] }),
}))
