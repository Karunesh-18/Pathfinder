import { Flag } from 'lucide-react'

export function MilestoneMarker() {
  return (
    <span
      title="Milestone"
      className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-fg bg-coral text-white shadow-pop"
    >
      <Flag className="h-4 w-4" strokeWidth={2.5} />
    </span>
  )
}
