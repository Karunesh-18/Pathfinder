import type { ReactNode } from 'react'

type BadgeTone = 'neutral' | 'navy' | 'coral' | 'success' | 'warning' | 'danger'

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'border-border bg-border/40 text-fg-muted',
  navy: 'border-navy/30 bg-navy/10 text-navy dark:text-navy-light',
  coral: 'border-coral/40 bg-coral/15 text-coral-dark dark:text-coral-light',
  success: 'border-success/30 bg-success/15 text-success',
  warning: 'border-warning/30 bg-warning/15 text-warning',
  danger: 'border-danger/30 bg-danger/15 text-danger',
}

export function Badge({ tone = 'neutral', children }: { tone?: BadgeTone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold ${TONE_CLASSES[tone]}`}
    >
      {children}
    </span>
  )
}
