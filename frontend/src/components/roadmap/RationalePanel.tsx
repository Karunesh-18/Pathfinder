import { Info } from 'lucide-react'
import { useState } from 'react'

import { useIsDesktop } from '../../hooks/useMediaQuery'

export function RationalePanel({ rationale }: { rationale: string | undefined }) {
  const [open, setOpen] = useState(false)
  const isDesktop = useIsDesktop()

  if (!rationale) return null

  return (
    <div className="relative mt-2.5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 text-xs font-bold text-navy hover:underline dark:text-navy-light"
      >
        <Info className="h-3.5 w-3.5" />
        Why this step?
      </button>

      {open &&
        (isDesktop ? (
          <div className="absolute left-0 top-6 z-10 w-72 rounded-2xl border-2 border-fg bg-bg-raised p-3.5 text-sm text-fg-muted shadow-pop-lg">
            {rationale}
          </div>
        ) : (
          <div className="mt-2 rounded-2xl border-2 border-border bg-bg p-3.5 text-sm text-fg-muted">{rationale}</div>
        ))}
    </div>
  )
}
