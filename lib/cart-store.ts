'use client'

import { create } from 'zustand'
import { CartItem, MenuItem, Order, OrderStatus } from './types'

interface CartStore {
  items: CartItem[]
  currentOrder: Order | null
  addItem: (item: MenuItem) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  getTotal: () => number
  getTotalItems: () => number
  placeOrder: () => Order
  updateOrderStatus: (status: OrderStatus) => void
  clearOrder: () => void
}

// Generate order number based on time (100-999 range, resets daily)
const generateOrderNumber = (): number => {
  const now = new Date()
  const base = (now.getHours() * 60 + now.getMinutes()) % 900
  return 100 + base + Math.floor(Math.random() * 10)
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  currentOrder: null,

  addItem: (item: MenuItem) => {
    set((state) => {
      const existingItem = state.items.find((i) => i.id === item.id)
      if (existingItem) {
        return {
          items: state.items.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        }
      }
      return {
        items: [...state.items, { ...item, quantity: 1 }],
      }
    })
  },

  removeItem: (itemId: string) => {
    set((state) => ({
      items: state.items.filter((i) => i.id !== itemId),
    }))
  },

  updateQuantity: (itemId: string, quantity: number) => {
    set((state) => {
      if (quantity <= 0) {
        return { items: state.items.filter((i) => i.id !== itemId) }
      }
      return {
        items: state.items.map((i) =>
          i.id === itemId ? { ...i, quantity } : i
        ),
      }
    })
  },

  clearCart: () => set({ items: [] }),

  getTotal: () => {
    return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  },

  getTotalItems: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0)
  },

  placeOrder: () => {
    const state = get()
    const order: Order = {
      id: crypto.randomUUID(),
      orderNumber: generateOrderNumber(),
      items: [...state.items],
      total: state.getTotal(),
      status: 'pending',
      createdAt: new Date(),
    }
    set({ currentOrder: order, items: [] })
    return order
  },

  updateOrderStatus: (status: OrderStatus) => {
    set((state) => ({
      currentOrder: state.currentOrder
        ? { ...state.currentOrder, status }
        : null,
    }))
  },

  clearOrder: () => set({ currentOrder: null }),
}))
