'use client'

import { Plus, Minus, Leaf } from 'lucide-react'
import { MenuItem } from '@/lib/types'
import { useCartStore } from '@/lib/cart-store'
import { cn } from '@/lib/utils'

interface MenuItemCardProps {
  item: MenuItem
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const { items, addItem, updateQuantity } = useCartStore()
  const cartItem = items.find((i) => i.id === item.id)
  const quantity = cartItem?.quantity || 0

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-card p-3 shadow-sm border border-border">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          {item.isVeg && (
            <span className="flex h-4 w-4 items-center justify-center rounded border border-primary">
              <Leaf className="h-2.5 w-2.5 text-primary" />
            </span>
          )}
          {item.isBestseller && (
            <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent">
              Bestseller
            </span>
          )}
        </div>
        <h3 className="mt-1 font-semibold text-foreground leading-tight">
          {item.name}
        </h3>
        {item.description && (
          <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
            {item.description}
          </p>
        )}
        <p className="mt-1.5 text-base font-bold text-foreground">
          &#8377;{item.price}
        </p>
      </div>

      <div className="flex-shrink-0">
        {quantity === 0 ? (
          <button
            onClick={() => addItem(item)}
            className={cn(
              'flex h-11 w-20 items-center justify-center gap-1',
              'rounded-lg bg-primary font-semibold text-primary-foreground',
              'active:scale-95 transition-transform touch-manipulation'
            )}
            aria-label={`Add ${item.name} to cart`}
          >
            <Plus className="h-4 w-4" />
            <span>Add</span>
          </button>
        ) : (
          <div className="flex h-11 items-center gap-0 rounded-lg border-2 border-primary overflow-hidden">
            <button
              onClick={() => updateQuantity(item.id, quantity - 1)}
              className={cn(
                'flex h-full w-10 items-center justify-center',
                'bg-primary/10 text-primary',
                'active:bg-primary/20 transition-colors touch-manipulation'
              )}
              aria-label={`Decrease ${item.name} quantity`}
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="flex h-full w-10 items-center justify-center font-bold text-primary">
              {quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, quantity + 1)}
              className={cn(
                'flex h-full w-10 items-center justify-center',
                'bg-primary text-primary-foreground',
                'active:bg-primary/90 transition-colors touch-manipulation'
              )}
              aria-label={`Increase ${item.name} quantity`}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
