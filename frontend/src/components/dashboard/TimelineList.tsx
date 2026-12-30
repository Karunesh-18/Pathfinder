import { CheckCircle2 } from 'lucide-react'

import type { HistoryItem, TimelineStep } from '../../api/types'
import { Badge } from '../common/Badge'

export function CompletedHistoryList({ items }: { items: HistoryItem[] }) {
  if (items.length === 0) {
    return <p className="text-sm text-fg-muted">Nothing completed yet — your progress will show up here.</p>
  }
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li
          key={item.course_id}
          className="flex items-center justify-between gap-3 rounded-xl border-2 border-success/30 bg-success/5 px-3.5 py-2.5 text-sm font-medium"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
            {item.title}
          </span>
          <span className="text-xs font-semibold text-fg-muted">{item.provider}</span>
        </li>
      ))}
    </ul>
  )
}

export function RemainingTimelineList({ items }: { items: TimelineStep[] }) {
  if (items.length === 0) {
    return <p className="text-sm text-fg-muted">Path complete — nothing remaining.</p>
  }
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li
          key={item.step_index}
          className="flex items-center justify-between gap-3 rounded-xl border-2 border-border bg-bg px-3.5 py-2.5 text-sm font-medium"
        >
          <span>{item.title}</span>
          <span className="flex items-center gap-2 text-xs text-fg-muted">
            {item.milestone && <Badge tone="coral">Milestone</Badge>}
            {item.estimated_completion_week != null && <span>~week {item.estimated_completion_week}</span>}
          </span>
        </li>
      ))}
    </ul>
  )
}
