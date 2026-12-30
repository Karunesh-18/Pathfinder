import { Compass } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

import { ApiError } from '../api/client'
import { useDashboard } from '../api/dashboardApi'
import { useProfile } from '../api/learnerApi'
import type { ReplanResult } from '../api/types'
import { ErrorBanner, errorMessage } from '../components/common/ErrorBanner'
import { LoadingSkeleton } from '../components/common/LoadingSkeleton'
import { CompletedHistoryList, RemainingTimelineList } from '../components/dashboard/TimelineList'
import { NextActionCallout } from '../components/dashboard/NextActionCallout'
import { ProgressUpdateForm } from '../components/dashboard/ProgressUpdateForm'
import { ReplanResultBanner } from '../components/dashboard/ReplanResultBanner'
import { SkillRadarChart } from '../components/dashboard/SkillRadarChart'
import { SummaryStatTiles } from '../components/dashboard/SummaryStatTiles'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { buttonVariants } from '../components/ui/button'
import { useAuth } from '../context/AuthContext'

export function DashboardPage() {
  const { learnerId } = useAuth()
  const profileQuery = useProfile(learnerId)
  const targetRole = profileQuery.data?.target_role ?? undefined
  const dashboardQuery = useDashboard(learnerId, targetRole, !!profileQuery.data)
  const [replanResult, setReplanResult] = useState<ReplanResult | null>(null)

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
    <div className="mx-auto max-w-5xl space-y-6">
      <h1 className="font-display text-2xl font-extrabold">Dashboard</h1>

      {dashboardQuery.isLoading && <LoadingSkeleton lines={6} />}
      {dashboardQuery.isError && (
        <ErrorBanner message={errorMessage(dashboardQuery.error)} onRetry={() => dashboardQuery.refetch()} />
      )}

      {dashboardQuery.data && (
        <>
          <SummaryStatTiles summary={dashboardQuery.data.summary} />

          {replanResult && <ReplanResultBanner result={replanResult} onDismiss={() => setReplanResult(null)} />}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Skill development</CardTitle>
              </CardHeader>
              <CardContent>
                <SkillRadarChart points={dashboardQuery.data.skill_radar} />
              </CardContent>
            </Card>

            <div className="space-y-6">
              <NextActionCallout action={dashboardQuery.data.next_action} />
              <ProgressUpdateForm onResult={setReplanResult} targetRole={targetRole} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Completed</CardTitle>
              </CardHeader>
              <CardContent>
                <CompletedHistoryList items={dashboardQuery.data.completed_history} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Remaining</CardTitle>
              </CardHeader>
              <CardContent>
                <RemainingTimelineList items={dashboardQuery.data.remaining_timeline} />
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}
