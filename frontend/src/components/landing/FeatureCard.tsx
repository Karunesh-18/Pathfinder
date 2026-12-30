import type { ReactNode } from 'react'

import { cn } from '../../lib/cn'
import { Card, CardContent } from '../ui/card'

const TILE_TONES = ['bg-coral text-white', 'bg-navy text-white', 'bg-lime text-fg', 'bg-fg text-bg']

export function FeatureCard({
  icon,
  title,
  description,
  index = 0,
}: {
  icon: ReactNode
  title: string
  description: string
  index?: number
}) {
  return (
    <Card className={cn('transition hover:-translate-y-1 hover:shadow-pop-lg', index % 2 === 0 ? '-rotate-1' : 'rotate-1')}>
      <CardContent className="pt-5 sm:pt-6">
        <div
          className={cn(
            'mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-fg shadow-pop',
            TILE_TONES[index % TILE_TONES.length],
          )}
        >
          {icon}
        </div>
        <h3 className="mb-1.5 font-display text-base font-bold">{title}</h3>
        <p className="text-sm leading-relaxed text-fg-muted">{description}</p>
      </CardContent>
    </Card>
  )
}
