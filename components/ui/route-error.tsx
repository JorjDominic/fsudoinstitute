'use client'

import { AlertTriangle, RotateCcw } from 'lucide-react'
import { Button } from './button'

export function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className="grid min-h-[70dvh] place-content-center justify-items-center gap-5 px-6 text-center">
      <div className="grid size-14 place-items-center rounded-2xl bg-red-50 text-error">
        <AlertTriangle size={26} aria-hidden />
      </div>
      <div className="space-y-2">
        <h1>Something went wrong</h1>
        <p className="max-w-md text-sm text-muted">
          {error.message || 'An unexpected error occurred while rendering this view.'}
        </p>
      </div>
      <Button onClick={() => reset()}>
        <RotateCcw size={16} aria-hidden /> Try again
      </Button>
    </main>
  )
}
