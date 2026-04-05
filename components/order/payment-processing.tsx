'use client'

import { Loader2, CreditCard, Smartphone } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PaymentProcessingProps {
  total: number
  onPaymentComplete: () => void
  onPaymentFailed: () => void
}

export function PaymentProcessing({ total, onPaymentComplete, onPaymentFailed }: PaymentProcessingProps) {
  // Simulate payment processing
  // In production, this would integrate with Razorpay/UPI

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background">
      <div className="flex flex-1 flex-col items-center justify-center px-6">
        {/* Amount */}
        <div className="mb-8 text-center">
          <p className="text-sm text-muted-foreground mb-2">Total Amount</p>
          <p className="text-4xl font-bold text-foreground">&#8377;{total}</p>
        </div>

        {/* Loading Animation */}
        <div className="mb-8">
          <div className="relative">
            <div className="h-24 w-24 rounded-full border-4 border-muted">
              <div className="h-full w-full rounded-full border-4 border-t-primary border-r-transparent border-b-transparent border-l-transparent animate-spin" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <CreditCard className="h-8 w-8 text-primary" />
            </div>
          </div>
        </div>

        {/* Status Text */}
        <div className="text-center mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-2">
            Processing Payment
          </h2>
          <p className="text-sm text-muted-foreground">
            Please wait while we confirm your payment
          </p>
        </div>

        {/* Payment Methods */}
        <div className="flex items-center gap-4 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Smartphone className="h-5 w-5" />
            <span className="text-sm">UPI</span>
          </div>
          <span className="text-muted">|</span>
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            <span className="text-sm">Card</span>
          </div>
        </div>
      </div>

      {/* Demo Buttons - Remove in production */}
      <div className="p-4 space-y-3 safe-area-bottom">
        <button
          onClick={onPaymentComplete}
          className={cn(
            'flex w-full items-center justify-center gap-2',
            'h-14 rounded-xl bg-primary text-lg font-bold text-primary-foreground',
            'active:scale-[0.98] transition-transform touch-manipulation'
          )}
        >
          Simulate Payment Success
        </button>
        <button
          onClick={onPaymentFailed}
          className={cn(
            'flex w-full items-center justify-center',
            'h-12 rounded-xl border border-destructive text-destructive',
            'active:bg-destructive/10 transition-colors touch-manipulation'
          )}
        >
          Simulate Payment Failed
        </button>
      </div>
    </div>
  )
}
