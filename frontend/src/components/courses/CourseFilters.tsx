import { Search } from 'lucide-react'

import { Input } from '../ui/input'
import { Select } from '../ui/select'

export interface CourseFilterValues {
  role: string
  provider: string
  level: string
  search: string
}

interface CourseFiltersProps {
  roles: string[]
  providers: string[]
  levels: string[]
  values: CourseFilterValues
  onChange: (values: CourseFilterValues) => void
}

export function CourseFilters({ roles, providers, levels, values, onChange }: CourseFiltersProps) {
  return (
    <div className="mb-6 flex flex-wrap gap-2.5">
      <div className="relative min-w-48 flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" />
        <Input
          value={values.search}
          onChange={(e) => onChange({ ...values, search: e.target.value })}
          placeholder="Search courses or skills…"
          className="pl-10"
        />
      </div>
      <Select value={values.role} onChange={(e) => onChange({ ...values, role: e.target.value })} className="w-auto">
        <option value="">All roles</option>
        {roles.map((r) => (
          <option key={r} value={r}>
            {r}
          </option>
        ))}
      </Select>
      <Select
        value={values.provider}
        onChange={(e) => onChange({ ...values, provider: e.target.value })}
        className="w-auto"
      >
        <option value="">All providers</option>
        {providers.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </Select>
      <Select value={values.level} onChange={(e) => onChange({ ...values, level: e.target.value })} className="w-auto">
        <option value="">All levels</option>
        {levels.map((l) => (
          <option key={l} value={l}>
            {l}
          </option>
        ))}
      </Select>
    </div>
  )
}
