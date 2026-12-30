import { useState } from 'react'
import type { FormEvent } from 'react'

import { useSubmitProgress } from '../../api/progressApi'
import type { ReplanResult } from '../../api/types'
import { useAuth } from '../../context/AuthContext'
import { errorMessage } from '../common/ErrorBanner'
import { Button } from '../ui/button'
import { Card, CardContent } from '../ui/card'
import { Label } from '../ui/label'
import { Textarea } from '../ui/input'

export function ProgressUpdateForm({
  onResult,
  targetRole,
}: {
  onResult: (result: ReplanResult) => void
  targetRole?: string
}) {
  const { learnerId } = useAuth()
  const [text, setText] = useState('')
  const [error, setError] = useState<string | null>(null)
  const submitProgress = useSubmitProgress(learnerId, targetRole)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    setError(null)
    submitProgress.mutate(value, {
      onSuccess: (result) => {
        onResult(result)
        setText('')
      },
      onError: (err) => setError(errorMessage(err)),
    })
  }

  return (
    <Card>
      <CardContent className="pt-5">
        <form onSubmit={handleSubmit}>
          <Label htmlFor="progress-text">Log your progress</Label>
          <Textarea
            id="progress-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="e.g. I finished The Complete SQL Bootcamp and feel comfortable with SQL now."
          />
          {error && <p className="mt-2 text-xs font-medium text-danger">{error}</p>}
          <Button type="submit" variant="secondary" size="sm" disabled={submitProgress.isPending || !text.trim()} className="mt-3">
            {submitProgress.isPending ? 'Submitting…' : 'Submit update'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
