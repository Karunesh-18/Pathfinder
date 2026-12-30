import type { SummaryStats } from '../../api/types'
import { Card, CardContent } from '../ui/card'

export function ProgressSummaryBar({ summary }: { summary: SummaryStats }) {
  const pct = Math.max(0, Math.min(100, summary.overall_progress_pct))

  return (
    <Card>
      <CardContent className="pt-4">
        <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-display text-sm font-extrabold">{pct.toFixed(0)}% complete</span>
          <span className="text-xs font-semibold text-fg-muted">
            {summary.completed_courses} done · {summary.remaining_steps} remaining
            {summary.weeks_remaining != null ? ` · ~${summary.weeks_remaining} weeks left` : ''}
          </span>
        </div>
        <div className="h-3.5 overflow-hidden rounded-full border-2 border-fg bg-bg">
          <div className="h-full rounded-full bg-coral transition-all" style={{ width: `${pct}%` }} />
        </div>
      </CardContent>
    </Card>
  )
}
