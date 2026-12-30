import { ArrowLeft, ArrowUpRight, Clock } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import { useCourse } from '../api/coursesApi'
import { Badge } from '../components/common/Badge'
import { ErrorBanner, errorMessage } from '../components/common/ErrorBanner'
import { LoadingSkeleton } from '../components/common/LoadingSkeleton'
import { Card, CardContent } from '../components/ui/card'

export function CourseDetailPage() {
  const { courseId } = useParams<{ courseId: string }>()
  const courseQuery = useCourse(courseId ?? null)

  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/courses" className="mb-4 inline-flex items-center gap-1.5 text-sm font-bold text-fg-muted hover:text-fg">
        <ArrowLeft className="h-4 w-4" /> Back to courses
      </Link>

      {courseQuery.isLoading && <LoadingSkeleton lines={6} />}
      {courseQuery.isError && (
        <ErrorBanner message={errorMessage(courseQuery.error)} onRetry={() => courseQuery.refetch()} />
      )}

      {courseQuery.data && (
        <Card>
          <CardContent className="pt-6">
            <div className="mb-1 flex flex-wrap items-start justify-between gap-2">
              <h1 className="font-display text-xl font-extrabold">{courseQuery.data.title}</h1>
              {courseQuery.data.level && <Badge tone="neutral">{courseQuery.data.level}</Badge>}
            </div>
            <p className="mb-4 flex items-center gap-1 text-sm font-semibold text-fg-muted">
              {courseQuery.data.provider}
              {courseQuery.data.format ? ` · ${courseQuery.data.format}` : ''}
              {courseQuery.data.estimated_hours != null && (
                <span className="inline-flex items-center gap-0.5">
                  <Clock className="h-3.5 w-3.5" /> {courseQuery.data.estimated_hours}h
                </span>
              )}
            </p>

            <p className="mb-5 text-sm leading-relaxed">{courseQuery.data.description}</p>

            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <dt className="mb-1.5 text-xs font-bold uppercase tracking-wide text-fg-muted">Skills taught</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {courseQuery.data.skills_taught.map((s) => (
                    <Badge key={s} tone="navy">
                      {s}
                    </Badge>
                  ))}
                </dd>
              </div>

              <div>
                <dt className="mb-1.5 text-xs font-bold uppercase tracking-wide text-fg-muted">Target roles</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {courseQuery.data.target_roles.map((r) => (
                    <Badge key={r} tone="coral">
                      {r}
                    </Badge>
                  ))}
                </dd>
              </div>

              <div>
                <dt className="mb-1.5 text-xs font-bold uppercase tracking-wide text-fg-muted">Prerequisites</dt>
                <dd className="text-sm">
                  {courseQuery.data.prerequisites.length > 0 ? courseQuery.data.prerequisites.join(', ') : 'None'}
                </dd>
              </div>
            </dl>

            {courseQuery.data.url && (
              <a
                href={courseQuery.data.url}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-coral-dark hover:underline"
              >
                View course on {courseQuery.data.provider} <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
