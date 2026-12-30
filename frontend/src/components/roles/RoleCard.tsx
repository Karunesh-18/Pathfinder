import { Target } from 'lucide-react'

import type { Role } from '../../api/types'
import { cn } from '../../lib/cn'
import { Badge } from '../common/Badge'
import { Button } from '../ui/button'
import { Card, CardContent } from '../ui/card'

interface RoleCardProps {
  role: Role
  isCurrent: boolean
  onSelect: () => void
  isPending: boolean
  canSelect: boolean
}

export function RoleCard({ role, isCurrent, onSelect, isPending, canSelect }: RoleCardProps) {
  return (
    <Card className={cn('flex flex-col transition', isCurrent && 'border-coral bg-coral/5')}>
      <CardContent className="flex flex-1 flex-col pt-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold">{role.role}</h3>
          {isCurrent && (
            <Badge tone="coral">
              <Target className="h-3 w-3" /> Your goal
            </Badge>
          )}
        </div>
        <p className="flex-1 text-sm text-fg-muted">{role.blurb || 'A tech career track with courses in the catalog.'}</p>
        <Button
          type="button"
          variant={isCurrent ? 'outline' : 'lime'}
          size="sm"
          onClick={onSelect}
          disabled={isCurrent || isPending || !canSelect}
          className="mt-4 self-start"
        >
          {isCurrent ? 'Current goal' : isPending ? 'Setting…' : 'Set as my goal'}
        </Button>
      </CardContent>
    </Card>
  )
}
