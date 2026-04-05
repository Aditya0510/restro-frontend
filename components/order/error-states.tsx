'use client'

import { WifiOff, CreditCard, RefreshCw, ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PaymentFailedProps {
  onRetry: () => void
  onBackToMenu: () => void
}

export function PaymentFailed({ onRetry, onBackToMenu }: PaymentFailedProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background">
      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="mb-6 rounded-full bg-destructive/10 p-6">
          <CreditCard className="h-12 w-12 text-destructive" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Payment Failed
        </h2>
        <p className="text-center text-muted-foreground mb-8 max-w-xs">
          We couldn&apos;t process your payment. Please try again or use a different payment method.
        </p>
      </div>

      <div className="p-4 space-y-3 safe-area-bottom">
        <button
          onClick={onRetry}
          className={cn(
            'flex w-full items-center justify-center gap-2',
            'h-14 rounded-xl bg-primary text-lg font-bold text-primary-foreground',
            'active:scale-[0.98] transition-transform touch-manipulation'
          )}
        >
          <RefreshCw className="h-5 w-5" />
          Try Again
        </button>
        <button
          onClick={onBackToMenu}
          className={cn(
            'flex w-full items-center justify-center gap-2',
            'h-12 rounded-xl border border-border text-foreground',
            'active:bg-muted transition-colors touch-manipulation'
          )}
        >
          <ShoppingBag className="h-5 w-5" />
          Back to Menu
        </button>
      </div>
    </div>
  )
}

interface NetworkErrorProps {
  onRetry: () => void
}

export function NetworkError({ onRetry }: NetworkErrorProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background">
      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="mb-6 rounded-full bg-muted p-6">
          <WifiOff className="h-12 w-12 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          No Connection
        </h2>
        <p className="text-center text-muted-foreground mb-8 max-w-xs">
          Please check your internet connection and try again.
        </p>
      </div>

      <div className="p-4 safe-area-bottom">
        <button
          onClick={onRetry}
          className={cn(
            'flex w-full items-center justify-center gap-2',
            'h-14 rounded-xl bg-primary text-lg font-bold text-primary-foreground',
            'active:scale-[0.98] transition-transform touch-manipulation'
          )}
        >
          <RefreshCw className="h-5 w-5" />
          Try Again
        </button>
      </div>
    </div>
  )
}
