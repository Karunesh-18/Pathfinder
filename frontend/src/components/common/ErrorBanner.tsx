import { AlertTriangle } from 'lucide-react'

import { Button } from '../ui/button'

export function ErrorBanner({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-danger/30 bg-danger/10 px-4 py-3.5 text-sm font-medium text-danger">
      <span className="flex items-center gap-2">
        <AlertTriangle className="h-4 w-4 shrink-0" />
        {message}
      </span>
      {onRetry && (
        <Button type="button" variant="outline" size="sm" onClick={onRetry} className="shrink-0 border-danger/40">
          Retry
        </Button>
      )}
    </div>
  )
}

export function errorMessage(err: unknown): string {
  if (err instanceof Error) return err.message
  return 'Something went wrong. Please try again.'
}
