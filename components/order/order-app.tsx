'use client'

import { useState, useMemo } from 'react'
import { useCartStore } from '@/lib/cart-store'
import { restaurant, categories, menuItems } from '@/lib/menu-data'
import { OrderStatus } from '@/lib/types'
import { RestaurantHeader } from './restaurant-header'
import { CategoryTabs } from './category-tabs'
import { MenuItemCard } from './menu-item-card'
import { CartBar } from './cart-bar'
import { CartSheet } from './cart-sheet'
import { PaymentProcessing } from './payment-processing'
import { PaymentFailed } from './error-states'
import { OrderSuccess } from './order-success'

type AppState = 'menu' | 'payment' | 'payment-failed' | 'success'

export function OrderApp() {
  const [appState, setAppState] = useState<AppState>('menu')
  const [activeCategory, setActiveCategory] = useState('All')
  const [isCartOpen, setIsCartOpen] = useState(false)

  const { currentOrder, placeOrder, updateOrderStatus, clearOrder, getTotal } = useCartStore()

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return menuItems
    if (activeCategory === 'Bestsellers') {
      return menuItems.filter((item) => item.isBestseller)
    }
    return menuItems.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const handleCheckout = () => {
    setIsCartOpen(false)
    setAppState('payment')
  }

  const handlePaymentComplete = () => {
    placeOrder()
    setAppState('success')
  }

  const handlePaymentFailed = () => {
    setAppState('payment-failed')
  }

  const handleRetryPayment = () => {
    setAppState('payment')
  }

  const handleBackToMenu = () => {
    setAppState('menu')
  }

  const handleStatusUpdate = (status: OrderStatus) => {
    updateOrderStatus(status)
  }

  const handleNewOrder = () => {
    clearOrder()
    setActiveCategory('All')
    setAppState('menu')
  }

  // Payment Processing State
  if (appState === 'payment') {
    return (
      <PaymentProcessing
        total={getTotal()}
        onPaymentComplete={handlePaymentComplete}
        onPaymentFailed={handlePaymentFailed}
      />
    )
  }

  // Payment Failed State
  if (appState === 'payment-failed') {
    return (
      <PaymentFailed
        onRetry={handleRetryPayment}
        onBackToMenu={handleBackToMenu}
      />
    )
  }

  // Order Success State
  if (appState === 'success' && currentOrder) {
    return (
      <OrderSuccess
        order={currentOrder}
        onStatusUpdate={handleStatusUpdate}
        onNewOrder={handleNewOrder}
      />
    )
  }

  // Menu State (default)
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Restaurant Header */}
      <RestaurantHeader restaurant={restaurant} />

      {/* Category Tabs */}
      <CategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* Menu Items */}
      <main className="px-4 py-4">
        <div className="space-y-3">
          {filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-muted-foreground">No items in this category</p>
          </div>
        )}
      </main>

      {/* Sticky Cart Bar */}
      <CartBar onViewCart={() => setIsCartOpen(true)} />

      {/* Cart Sheet */}
      <CartSheet
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />
    </div>
  )
}
