import { PartyPopper, Sparkles } from 'lucide-react'

import type { NextAction } from '../../api/types'

export function NextActionCallout({ action }: { action: NextAction | null }) {
  if (!action) {
    return (
      <div className="flex items-center gap-2.5 rounded-2xl border-2 border-success/40 bg-success/10 p-4 text-sm font-semibold text-success">
        <PartyPopper className="h-5 w-5 shrink-0" />
        You've completed every step in your current roadmap. Nice work!
      </div>
    )
  }

  return (
    <div className="rounded-2xl border-2 border-fg bg-coral p-4 text-white shadow-pop">
      <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide">
        <Sparkles className="h-3.5 w-3.5" /> Next recommended action
      </p>
      <p className="mt-1.5 font-display text-base font-bold">{action.title}</p>
      <p className="text-xs font-medium opacity-90">
        {action.provider} · closes your {action.skill_gap_addressed} gap
      </p>
    </div>
  )
}
