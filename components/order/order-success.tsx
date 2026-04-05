'use client'

import { CheckCircle2, Clock, ChefHat, PartyPopper } from 'lucide-react'
import { Order, OrderStatus } from '@/lib/types'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'

interface OrderSuccessProps {
  order: Order
  onStatusUpdate: (status: OrderStatus) => void
  onNewOrder: () => void
}

const statusConfig = {
  pending: {
    icon: Clock,
    label: 'Order Received',
    description: 'Your order is being confirmed',
    color: 'text-muted-foreground',
    bgColor: 'bg-muted',
  },
  preparing: {
    icon: ChefHat,
    label: 'Preparing',
    description: 'Your food is being prepared',
    color: 'text-amber-600',
    bgColor: 'bg-amber-100',
  },
  ready: {
    icon: PartyPopper,
    label: 'Ready!',
    description: 'Your order is ready for pickup',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
}

export function OrderSuccess({ order, onStatusUpdate, onNewOrder }: OrderSuccessProps) {
  const [confetti, setConfetti] = useState(false)
  const status = statusConfig[order.status]
  const StatusIcon = status.icon

  // Simulate order status updates
  useEffect(() => {
    if (order.status === 'pending') {
      const timer = setTimeout(() => {
        onStatusUpdate('preparing')
      }, 3000)
      return () => clearTimeout(timer)
    }

    if (order.status === 'preparing') {
      const timer = setTimeout(() => {
        onStatusUpdate('ready')
        setConfetti(true)
      }, 8000)
      return () => clearTimeout(timer)
    }
  }, [order.status, onStatusUpdate])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Success Animation */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        {/* Checkmark */}
        <div className="mb-6 animate-in zoom-in duration-500">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
            <div className="relative rounded-full bg-primary/10 p-4">
              <CheckCircle2 className="h-16 w-16 text-primary" />
            </div>
          </div>
        </div>

        {/* Order Number */}
        <div className="mb-8 text-center animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
          <p className="mb-2 text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Your Order Number
          </p>
          <div className="relative">
            <h1 className="text-7xl font-black text-foreground tracking-tight">
              #{order.orderNumber}
            </h1>
            {confetti && (
              <div className="absolute -inset-4 animate-pulse">
                <div className="absolute top-0 left-1/4 h-2 w-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="absolute top-2 right-1/4 h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '100ms' }} />
                <div className="absolute bottom-0 left-1/3 h-2 w-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: '200ms' }} />
                <div className="absolute bottom-2 right-1/3 h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            )}
          </div>
        </div>

        {/* Status Card */}
        <div className={cn(
          'mb-8 w-full max-w-sm rounded-2xl border border-border p-6 text-center',
          'animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300',
          status.bgColor
        )}>
          <div className={cn('mb-3 inline-flex rounded-full p-3', status.bgColor)}>
            <StatusIcon className={cn('h-8 w-8', status.color)} />
          </div>
          <h2 className={cn('text-xl font-bold', status.color)}>
            {status.label}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {status.description}
          </p>
        </div>

        {/* Instructions */}
        <div className="mb-8 rounded-xl bg-muted/50 px-6 py-4 text-center animate-in fade-in duration-500 delay-500">
          <p className="text-sm text-muted-foreground">
            Show this number at the counter when your order is ready
          </p>
        </div>

        {/* Status Progress */}
        <div className="w-full max-w-sm animate-in fade-in duration-500 delay-700">
          <div className="flex items-center justify-between">
            {(['pending', 'preparing', 'ready'] as const).map((s, index) => {
              const config = statusConfig[s]
              const Icon = config.icon
              const isActive = s === order.status
              const isPast = ['pending', 'preparing', 'ready'].indexOf(order.status) > index

              return (
                <div key={s} className="flex flex-col items-center">
                  <div
                    className={cn(
                      'flex h-12 w-12 items-center justify-center rounded-full transition-all',
                      isActive ? 'bg-primary text-primary-foreground scale-110' :
                      isPast ? 'bg-primary/20 text-primary' :
                      'bg-muted text-muted-foreground'
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={cn(
                    'mt-2 text-xs font-medium',
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  )}>
                    {config.label}
                  </span>
                </div>
              )
            })}
          </div>
          <div className="relative mt-2 h-1 w-full rounded-full bg-muted">
            <div
              className="absolute left-0 top-0 h-full rounded-full bg-primary transition-all duration-500"
              style={{
                width: order.status === 'pending' ? '0%' :
                       order.status === 'preparing' ? '50%' : '100%'
              }}
            />
          </div>
        </div>
      </div>

      {/* New Order Button */}
      <div className="p-4 safe-area-bottom">
        <button
          onClick={onNewOrder}
          className={cn(
            'flex w-full items-center justify-center',
            'h-14 rounded-xl border-2 border-border text-lg font-semibold text-foreground',
            'active:bg-muted transition-colors touch-manipulation'
          )}
        >
          Place Another Order
        </button>
      </div>
    </div>
  )
}
