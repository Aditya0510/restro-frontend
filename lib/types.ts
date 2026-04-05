export interface MenuItem {
  id: string
  name: string
  price: number
  category: string
  description?: string
  image?: string
  isVeg?: boolean
  isBestseller?: boolean
}

export interface CartItem extends MenuItem {
  quantity: number
}

export interface Order {
  id: string
  orderNumber: number
  items: CartItem[]
  total: number
  status: 'pending' | 'preparing' | 'ready'
  createdAt: Date
}

export type OrderStatus = 'pending' | 'preparing' | 'ready'

export interface Restaurant {
  id: string
  name: string
  tagline?: string
}
