import type { Profile } from '../../api/types'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { ExtractionMethodBadge } from './ExtractionMethodBadge'
import { SkillList } from './SkillList'

export function ProfileSummaryCard({ profile }: { profile: Profile }) {
  return (
    <Card>
      <CardHeader className="flex-row flex-wrap items-center justify-between gap-2 space-y-0">
        <CardTitle>Your profile</CardTitle>
        <ExtractionMethodBadge method={profile.extraction_method} />
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-bold uppercase tracking-wide text-fg-muted">Target role</dt>
            <dd className="mt-1 text-sm font-medium">{profile.target_role ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wide text-fg-muted">Time budget</dt>
            <dd className="mt-1 text-sm font-medium">
              {profile.time_budget_hours_per_week != null ? `${profile.time_budget_hours_per_week} hrs/week` : '—'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wide text-fg-muted">Format preference</dt>
            <dd className="mt-1 text-sm font-medium capitalize">{profile.format_preference ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wide text-fg-muted">Completed courses</dt>
            <dd className="mt-1 text-sm font-medium">{profile.completed_courses.length}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="mb-1.5 text-xs font-bold uppercase tracking-wide text-fg-muted">Current skills</dt>
            <dd>
              <SkillList skills={profile.current_skills} />
            </dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  )
}
