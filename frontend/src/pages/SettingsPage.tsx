import { useState } from 'react'
import { Link } from 'react-router-dom'

import { useRoles } from '../api/coursesApi'
import { useGaps, useProfile, useUpdateProfile } from '../api/learnerApi'
import { Badge } from '../components/common/Badge'
import { ErrorBanner, errorMessage } from '../components/common/ErrorBanner'
import { LoadingSkeleton } from '../components/common/LoadingSkeleton'
import { ProfileEditForm } from '../components/profile/ProfileEditForm'
import { ProfileSummaryCard } from '../components/profile/ProfileSummaryCard'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { useAuth } from '../context/AuthContext'

export function SettingsPage() {
  const { learnerId } = useAuth()
  const profileQuery = useProfile(learnerId)
  const gapsQuery = useGaps(learnerId, profileQuery.data?.target_role ?? undefined)
  const rolesQuery = useRoles()
  const updateProfile = useUpdateProfile(learnerId)
  const [saveMessage, setSaveMessage] = useState<string | null>(null)
  const [saveError, setSaveError] = useState<string | null>(null)

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-display text-2xl font-extrabold">Settings</h1>
        <Link to="/onboarding" className="text-sm font-bold text-coral-dark hover:underline">
          Redo intake chat →
        </Link>
      </div>

      {profileQuery.isLoading && <LoadingSkeleton lines={5} />}
      {profileQuery.isError && (
        <ErrorBanner message={errorMessage(profileQuery.error)} onRetry={() => profileQuery.refetch()} />
      )}
      {profileQuery.data && <ProfileSummaryCard profile={profileQuery.data} />}

      {profileQuery.data && (
        <Card>
          <CardHeader>
            <CardTitle>Edit profile</CardTitle>
          </CardHeader>
          <CardContent>
            {saveMessage && <p className="mb-3 text-sm font-bold text-success">{saveMessage}</p>}
            {saveError && <p className="mb-3 text-sm font-bold text-danger">{saveError}</p>}
            <ProfileEditForm
              profile={profileQuery.data}
              roles={rolesQuery.data?.roles ?? []}
              isPending={updateProfile.isPending}
              onSave={(updates) => {
                setSaveMessage(null)
                setSaveError(null)
                updateProfile.mutate(updates, {
                  onSuccess: () => setSaveMessage('Saved.'),
                  onError: (err) => setSaveError(errorMessage(err)),
                })
              }}
            />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Skill gaps toward {profileQuery.data?.target_role ?? 'your goal'}</CardTitle>
        </CardHeader>
        <CardContent>
          {gapsQuery.isLoading && <LoadingSkeleton lines={4} />}
          {gapsQuery.isError && <ErrorBanner message={errorMessage(gapsQuery.error)} onRetry={() => gapsQuery.refetch()} />}
          {gapsQuery.data && gapsQuery.data.gaps.length === 0 && (
            <p className="text-sm text-fg-muted">No gaps left — you meet every tracked requirement.</p>
          )}
          {gapsQuery.data && gapsQuery.data.gaps.length > 0 && (
            <ul className="space-y-2">
              {gapsQuery.data.gaps.map((gap) => (
                <li
                  key={gap.skill}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-border px-3.5 py-2.5 text-sm"
                >
                  <span className="font-bold">
                    #{gap.priority_rank} {gap.skill}
                  </span>
                  <span className="flex items-center gap-2 text-xs text-fg-muted">
                    <Badge tone="neutral">have: {gap.current_level}</Badge>
                    <Badge tone="navy">need: {gap.required_level}</Badge>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
