import type { SummaryStats } from '../../api/types'
import { cn } from '../../lib/cn'

const TILE_TONES = ['bg-coral text-white', 'bg-navy text-white', 'bg-lime text-fg', 'bg-fg text-bg']

function Tile({ label, value, index }: { label: string; value: string; index: number }) {
  return (
    <div className={cn('rounded-2xl border-2 border-fg p-4 shadow-pop', TILE_TONES[index % TILE_TONES.length])}>
      <p className="text-xs font-bold uppercase tracking-wide opacity-80">{label}</p>
      <p className="mt-1 font-display text-2xl font-extrabold">{value}</p>
    </div>
  )
}

export function SummaryStatTiles({ summary }: { summary: SummaryStats }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Tile index={0} label="Progress" value={`${summary.overall_progress_pct.toFixed(0)}%`} />
      <Tile index={1} label="Completed" value={`${summary.completed_courses}`} />
      <Tile index={2} label="Remaining steps" value={`${summary.remaining_steps}`} />
      <Tile index={3} label="Weeks left" value={summary.weeks_remaining != null ? `${summary.weeks_remaining}` : '—'} />
    </div>
  )
}
