import { X } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'

import type { ProfileUpdate } from '../../api/learnerApi'
import type { Profile, Role, SkillEntry } from '../../api/types'
import { Badge } from '../common/Badge'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Select } from '../ui/select'

const FORMAT_OPTIONS = ['self-paced', 'video', 'live']
const LEVEL_OPTIONS = ['beginner', 'intermediate', 'advanced']

interface ProfileEditFormProps {
  profile: Profile
  roles: Role[]
  onSave: (updates: ProfileUpdate) => void
  isPending: boolean
}

export function ProfileEditForm({ profile, roles, onSave, isPending }: ProfileEditFormProps) {
  const [targetRole, setTargetRole] = useState(profile.target_role ?? '')
  const [timeBudget, setTimeBudget] = useState(profile.time_budget_hours_per_week?.toString() ?? '')
  const [formatPreference, setFormatPreference] = useState(profile.format_preference ?? '')
  const [skills, setSkills] = useState<SkillEntry[]>(profile.current_skills)
  const [newSkill, setNewSkill] = useState('')
  const [newLevel, setNewLevel] = useState('beginner')

  function handleAddSkill() {
    const skill = newSkill.trim()
    if (!skill) return
    setSkills((prev) => [
      ...prev.filter((s) => s.skill.toLowerCase() !== skill.toLowerCase()),
      { skill, level: newLevel },
    ])
    setNewSkill('')
  }

  function handleRemoveSkill(skill: string) {
    setSkills((prev) => prev.filter((s) => s.skill !== skill))
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    onSave({
      target_role: targetRole || null,
      time_budget_hours_per_week: timeBudget ? Number(timeBudget) : null,
      format_preference: formatPreference || null,
      current_skills: skills,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <Label htmlFor="targetRole">Target role</Label>
        <Select id="targetRole" value={targetRole} onChange={(e) => setTargetRole(e.target.value)}>
          <option value="">Not set</option>
          {roles.map((r) => (
            <option key={r.role} value={r.role}>
              {r.role}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label htmlFor="timeBudget">Time budget (hours/week)</Label>
        <Input
          id="timeBudget"
          type="number"
          min={1}
          max={80}
          value={timeBudget}
          onChange={(e) => setTimeBudget(e.target.value)}
        />
      </div>

      <div>
        <Label htmlFor="formatPreference">Format preference</Label>
        <Select id="formatPreference" value={formatPreference} onChange={(e) => setFormatPreference(e.target.value)}>
          <option value="">Not set</option>
          {FORMAT_OPTIONS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-fg-muted">Current skills</span>
        <div className="mb-2 flex flex-wrap gap-2">
          {skills.length === 0 && <p className="text-sm text-fg-muted">No skills added yet.</p>}
          {skills.map((s) => (
            <button key={s.skill} type="button" onClick={() => handleRemoveSkill(s.skill)} title="Remove" className="transition hover:opacity-70">
              <Badge tone="navy">
                {s.skill} · {s.level}
                <X className="h-3 w-3" />
              </Badge>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <Input value={newSkill} onChange={(e) => setNewSkill(e.target.value)} placeholder="Add a skill (e.g. SQL)" className="flex-1" />
          <Select value={newLevel} onChange={(e) => setNewLevel(e.target.value)} className="w-auto">
            {LEVEL_OPTIONS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </Select>
          <Button type="button" variant="outline" onClick={handleAddSkill} className="shrink-0">
            Add
          </Button>
        </div>
      </div>

      <Button type="submit" variant="lime" disabled={isPending}>
        {isPending ? 'Saving…' : 'Save changes'}
      </Button>
    </form>
  )
}
