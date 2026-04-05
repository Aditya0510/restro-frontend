'use client'

import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'
import { cn } from '@/lib/utils'

interface CartSheetProps {
  isOpen: boolean
  onClose: () => void
  onCheckout: () => void
}

export function CartSheet({ isOpen, onClose, onCheckout }: CartSheetProps) {
  const { items, updateQuantity, removeItem, getTotal, clearCart } = useCartStore()
  const total = getTotal()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/50"
        onClick={onClose}
      />

      {/* Sheet */}
      <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] rounded-t-3xl bg-background shadow-xl animate-in slide-in-from-bottom duration-300">
        {/* Handle */}
        <div className="flex justify-center py-3">
          <div className="h-1 w-12 rounded-full bg-muted-foreground/30" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-4 pb-4">
          <h2 className="text-xl font-bold text-foreground">Your Order</h2>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                onClick={clearCart}
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
                Clear
              </button>
            )}
            <button
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-muted"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 py-4" style={{ maxHeight: 'calc(85vh - 220px)' }}>
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 rounded-full bg-muted p-4">
                <ShoppingBag className="h-10 w-10 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Your cart is empty</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Add items from the menu to get started
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl bg-card p-3 border border-border"
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-foreground truncate">
                      {item.name}
                    </h3>
                    <p className="text-sm font-semibold text-muted-foreground">
                      &#8377;{item.price} each
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-0 rounded-lg border border-border overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="flex h-9 w-9 items-center justify-center bg-muted text-foreground active:bg-muted/80 touch-manipulation"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="flex h-9 w-9 items-center justify-center font-semibold text-foreground">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="flex h-9 w-9 items-center justify-center bg-muted text-foreground active:bg-muted/80 touch-manipulation"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="w-16 text-right font-bold text-foreground">
                      &#8377;{item.price * item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-4 safe-area-bottom">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-lg font-medium text-muted-foreground">Total</span>
              <span className="text-2xl font-bold text-foreground">&#8377;{total}</span>
            </div>
            <button
              onClick={onCheckout}
              className={cn(
                'flex w-full items-center justify-center gap-2',
                'h-14 rounded-xl bg-primary text-lg font-bold text-primary-foreground',
                'shadow-lg shadow-primary/25',
                'active:scale-[0.98] transition-transform touch-manipulation'
              )}
            >
              Pay Now
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
