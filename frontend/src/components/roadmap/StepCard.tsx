import type { PathStep } from '../../api/types'
import { Badge } from '../common/Badge'
import { Card, CardContent } from '../ui/card'
import { MilestoneMarker } from './MilestoneMarker'
import { RationalePanel } from './RationalePanel'

export function StepCard({ step, rationale }: { step: PathStep; rationale?: string }) {
  return (
    <div className="flex gap-3 sm:gap-4">
      <div className="flex flex-col items-center">
        {step.milestone ? (
          <MilestoneMarker />
        ) : (
          <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-fg bg-navy text-xs font-extrabold text-white">
            {step.step_index}
          </span>
        )}
        <span className="mt-1 w-0.5 flex-1 bg-border" />
      </div>

      <div className="flex-1 pb-6">
        <Card>
          <CardContent className="pt-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-sm font-bold">{step.title}</h3>
                <p className="text-xs font-semibold text-fg-muted">{step.provider}</p>
              </div>
              {step.milestone && <Badge tone="coral">Milestone</Badge>}
            </div>

            <div className="mt-2.5 flex flex-wrap gap-2">
              <Badge tone="navy">Closes: {step.skill_gap_addressed}</Badge>
              <Badge tone="neutral">{step.estimated_hours}h</Badge>
              {step.estimated_completion_week != null && (
                <Badge tone="neutral">~week {step.estimated_completion_week}</Badge>
              )}
            </div>

            <RationalePanel rationale={rationale} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
