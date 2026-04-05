'use client'

import { MapPin, Utensils } from 'lucide-react'
import { Restaurant } from '@/lib/types'

interface RestaurantHeaderProps {
  restaurant: Restaurant
}

export function RestaurantHeader({ restaurant }: RestaurantHeaderProps) {
  return (
    <header className="bg-primary px-4 py-6 text-primary-foreground">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/20">
          <Utensils className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold">{restaurant.name}</h1>
          {restaurant.tagline && (
            <p className="text-sm text-primary-foreground/80">{restaurant.tagline}</p>
          )}
        </div>
      </div>
    </header>
  )
}
