import { defineStore } from 'pinia'

export interface CartItem {
  name: string
  description: string
  price: number
  imageSrc: string
  quantity: number
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[]
  }),
     getters: {
    totalPrice: (state) =>
      state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    totalItems: (state) =>
      state.items.reduce((sum, item) => sum + item.quantity, 0)
  },
  actions: {
    addToCart(item: Omit<CartItem, 'quantity'>, quantity = 1) {
      console.log("cart")
      const existing = this.items.find(i => i.name === item.name)
      console.log("existing", existing)
      if (existing) {
        existing.quantity += quantity
      } else {
        this.items.push({ ...item, quantity })
      }
    },
    updateQuantity(name: string, quantity: number) {
      const item = this.items.find(i => i.name === name)
      if (item) {
        item.quantity = quantity
      }
    },
    clearCart() {
      this.items = []
  }
  },
    persist: true
})
