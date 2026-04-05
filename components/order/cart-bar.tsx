'use client'

import { ShoppingBag, ChevronRight } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'
import { cn } from '@/lib/utils'

interface CartBarProps {
  onViewCart: () => void
}

export function CartBar({ onViewCart }: CartBarProps) {
  const { items, getTotal, getTotalItems } = useCartStore()
  const total = getTotal()
  const totalItems = getTotalItems()

  if (items.length === 0) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 p-4 bg-background/80 backdrop-blur-md border-t border-border safe-area-bottom">
      <button
        onClick={onViewCart}
        className={cn(
          'flex w-full items-center justify-between gap-4',
          'rounded-xl bg-primary p-4 text-primary-foreground',
          'shadow-lg shadow-primary/25',
          'active:scale-[0.98] transition-transform touch-manipulation'
        )}
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <ShoppingBag className="h-6 w-6" />
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
              {totalItems}
            </span>
          </div>
          <span className="font-semibold">
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold">&#8377;{total}</span>
          <ChevronRight className="h-5 w-5" />
        </div>
      </button>
    </div>
  )
}
