import { defineStore } from 'pinia'
import { products } from '../mock/products'

export const useAppStore = defineStore('app', {
  state: () => ({
    cart: [],
    favorites: [],
    user: {
      name: '绿淘达人',
      avatar: 'https://picsum.photos/seed/user/200/200',
      level: '黄金会员',
      points: 1250,
      balance: 88.50
    },
    orders: [
      {
        id: 'ORD20260301',
        status: 'shipping', // pending, shipping, completed, canceled
        items: [
          { ...products[0], quantity: 1 }
        ],
        total: products[0].price,
        time: '2026-03-01 14:20:00',
        trackingNum: 'SF1234567890'
      }
    ]
  }),
  getters: {
    cartCount: (state) => state.cart.reduce((acc, item) => acc + item.quantity, 0),
    isFavorite: (state) => (productId) => state.favorites.some(id => id === productId)
  },
  actions: {
    addToCart(product, quantity = 1) {
      const existing = this.cart.find(item => item.id === product.id)
      if (existing) {
        existing.quantity += quantity
      } else {
        this.cart.push({ ...product, quantity })
      }
    },
    removeFromCart(productId) {
      this.cart = this.cart.filter(item => item.id !== productId)
    },
    toggleFavorite(productId) {
      const index = this.favorites.indexOf(productId)
      if (index > -1) {
        this.favorites.splice(index, 1)
      } else {
        this.favorites.push(productId)
      }
    },
    createOrder(items) {
      const newOrder = {
        id: 'ORD' + Date.now(),
        status: 'pending',
        items: [...items],
        total: items.reduce((acc, item) => acc + item.price * item.quantity, 0),
        time: new Date().toLocaleString()
      }
      this.orders.unshift(newOrder)
      // Clear cart items that are now in order
      const itemIds = items.map(i => i.id)
      this.cart = this.cart.filter(i => !itemIds.includes(i.id))
      return newOrder
    }
  }
})
