import { defineStore } from 'pinia'

export interface CartItem {
  titre: string
  description: string
  prix: number
  imageSrc: string
  quantite: number
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[]
  }),
     getters: {
    totalPrice: (state) =>
      state.items.reduce((sum, item) => sum + item.prix * item.quantite, 0),
    totalItems: (state) =>
      state.items.reduce((sum, item) => sum + item.quantite, 0)
  },
  actions: {
    addToCart(item: Omit<CartItem, 'quantite'>) {
      const existing = this.items.find(i => i.titre === item.titre)
      if (existing) {
        existing.quantite++
      } else {
        this.items.push({ ...item, quantite: 1 })
      }
    },
    clearCart() {
      this.items = []
  }
  },
    persist: true
})
