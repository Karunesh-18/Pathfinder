import { ArrowUpRight, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'

import type { Course } from '../../api/types'
import { Badge } from '../common/Badge'
import { Card, CardContent } from '../ui/card'

export function CourseCard({ course }: { course: Course }) {
  return (
    <Card className="flex h-full flex-col transition hover:-translate-y-1 hover:shadow-pop">
      <CardContent className="flex h-full flex-col pt-5">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/courses/${course.id}`} className="font-display text-sm font-bold hover:text-coral-dark">
            {course.title}
          </Link>
          {course.level && <Badge tone="neutral">{course.level}</Badge>}
        </div>
        <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-fg-muted">
          {course.provider}
          {course.format ? ` · ${course.format}` : ''}
          {course.estimated_hours != null && (
            <span className="inline-flex items-center gap-0.5">
              <Clock className="h-3 w-3" /> {course.estimated_hours}h
            </span>
          )}
        </p>
        <p className="mt-2.5 flex-1 text-sm text-fg-muted line-clamp-3">{course.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {course.skills_taught.slice(0, 5).map((skill) => (
            <Badge key={skill} tone="navy">
              {skill}
            </Badge>
          ))}
        </div>
        {course.url && (
          <a
            href={course.url}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-coral-dark hover:underline"
          >
            View course <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </CardContent>
    </Card>
  )
}
