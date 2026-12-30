import { Compass } from 'lucide-react'
import { Link } from 'react-router-dom'

import { ApiError } from '../api/client'
import { useDashboard } from '../api/dashboardApi'
import { useExplanations } from '../api/explainApi'
import { useProfile } from '../api/learnerApi'
import { usePath } from '../api/pathApi'
import { ErrorBanner, errorMessage } from '../components/common/ErrorBanner'
import { LoadingSkeleton } from '../components/common/LoadingSkeleton'
import { ProgressSummaryBar } from '../components/roadmap/ProgressSummaryBar'
import { RoadmapTimeline } from '../components/roadmap/RoadmapTimeline'
import { buttonVariants } from '../components/ui/button'
import { useAuth } from '../context/AuthContext'

export function RoadmapPage() {
  const { learnerId } = useAuth()
  const profileQuery = useProfile(learnerId)
  const targetRole = profileQuery.data?.target_role ?? undefined
  const hasProfile = !!profileQuery.data
  const pathQuery = usePath(learnerId, hasProfile)
  const explainQuery = useExplanations(learnerId, targetRole, hasProfile)
  const dashboardQuery = useDashboard(learnerId, targetRole, hasProfile)

  const rationaleByCourseId: Record<string, string> = {}
  explainQuery.data?.explained_steps.forEach((item) => {
    rationaleByCourseId[item.step.course_id] = item.rationale
  })

  const noProfileYet =
    profileQuery.isError && profileQuery.error instanceof ApiError && profileQuery.error.status === 404

  if (noProfileYet) {
    return (
      <div className="mx-auto max-w-lg py-10 text-center">
        <span className="mx-auto flex h-14 w-14 rotate-[-6deg] items-center justify-center rounded-2xl border-2 border-fg bg-lime text-fg shadow-pop">
          <Compass className="h-7 w-7" strokeWidth={2.5} />
        </span>
        <h1 className="mb-2 mt-5 font-display text-xl font-extrabold">Let's get you set up</h1>
        <p className="mb-5 text-sm text-fg-muted">
          You haven't described your learning goal yet — onboarding only takes a minute.
        </p>
        <Link to="/onboarding" className={buttonVariants({ size: 'lg' })}>
          Start onboarding
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-1 font-display text-2xl font-extrabold">Your learning roadmap</h1>
      <p className="mb-4 text-sm text-fg-muted">
        Ordered by prerequisites, with milestones marking every quarter of the journey.
      </p>

      {pathQuery.data && pathQuery.data.steps.length > 0 && dashboardQuery.data && (
        <div className="mb-6">
          <ProgressSummaryBar summary={dashboardQuery.data.summary} />
        </div>
      )}

      {pathQuery.isLoading && <LoadingSkeleton lines={6} />}
      {pathQuery.isError && <ErrorBanner message={errorMessage(pathQuery.error)} onRetry={() => pathQuery.refetch()} />}
      {pathQuery.data && pathQuery.data.steps.length === 0 && (
        <p className="text-sm text-fg-muted">
          No roadmap built yet — head back to onboarding and click "Build my roadmap".
        </p>
      )}
      {pathQuery.data && pathQuery.data.steps.length > 0 && (
        <RoadmapTimeline steps={pathQuery.data.steps} rationaleByCourseId={rationaleByCourseId} />
      )}
    </div>
  )
}
