import { ArrowRight, Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'

import { useAskQuestion } from '../../api/explainApi'
import { useProfile } from '../../api/learnerApi'
import { errorMessage } from '../../components/common/ErrorBanner'
import { useAuth } from '../../context/AuthContext'
import { useIsDesktop } from '../../hooks/useMediaQuery'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Sheet, SheetTitle } from '../ui/sheet'

interface QaTurn {
  question: string
  answer: string
}

function AssistantBody({
  turns,
  question,
  setQuestion,
  onSubmit,
  isPending,
  error,
}: {
  turns: QaTurn[]
  question: string
  setQuestion: (v: string) => void
  onSubmit: (e: FormEvent) => void
  isPending: boolean
  error: string | null
}) {
  return (
    <>
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
        {turns.length === 0 && (
          <p className="text-sm text-fg-muted">
            Ask why a step is in your roadmap, what a skill gap means, or anything else about your plan.
          </p>
        )}
        {turns.map((turn, i) => (
          <div key={i} className="space-y-1.5">
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md border-2 border-fg bg-navy px-3 py-2 text-sm text-white shadow-pop">
              {turn.question}
            </div>
            <div className="mr-auto max-w-[85%] rounded-2xl rounded-bl-md border-2 border-border bg-bg px-3 py-2 text-sm">
              {turn.answer}
            </div>
          </div>
        ))}
        {isPending && <p className="text-sm text-fg-muted">Thinking…</p>}
        {error && <p className="text-sm font-medium text-danger">{error}</p>}
      </div>

      <form onSubmit={onSubmit} className="flex items-center gap-2 border-t-2 border-border p-3">
        <Input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question…"
          className="rounded-full"
        />
        <Button type="submit" size="icon" disabled={isPending || !question.trim()} className="rounded-full">
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </>
  )
}

export function AssistantDrawer() {
  const { learnerId } = useAuth()
  const { data: profile } = useProfile(learnerId)
  const [open, setOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const [turns, setTurns] = useState<QaTurn[]>([])
  const [error, setError] = useState<string | null>(null)
  const isDesktop = useIsDesktop()
  const askQuestion = useAskQuestion(learnerId, profile?.target_role ?? undefined)

  if (!learnerId) return null

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const q = question.trim()
    if (!q) return
    setError(null)
    askQuestion.mutate(q, {
      onSuccess: (data) => {
        setTurns((prev) => [...prev, { question: q, answer: data.answer }])
        setQuestion('')
      },
      onError: (err) => setError(errorMessage(err)),
    })
  }

  return (
    <>
      {!open && (
        <Button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-40 rounded-full"
        >
          <Sparkles className="h-4 w-4" />
          Ask AI mentor
        </Button>
      )}

      {isDesktop ? (
        open && (
          <div className="fixed bottom-5 right-5 z-40 flex h-[32rem] w-96 flex-col overflow-hidden rounded-3xl border-2 border-fg bg-bg-raised shadow-pop-lg">
            <div className="flex items-center justify-between border-b-2 border-border px-4 py-3">
              <span className="font-display text-sm font-extrabold">Ask about your plan</span>
              <Button type="button" variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close assistant" className="h-8 w-8">
                <X className="h-4 w-4" />
              </Button>
            </div>
            <AssistantBody
              turns={turns}
              question={question}
              setQuestion={setQuestion}
              onSubmit={handleSubmit}
              isPending={askQuestion.isPending}
              error={error}
            />
          </div>
        )
      ) : (
        <Sheet open={open} onOpenChange={setOpen} side="bottom" className="flex h-[85vh]">
          <div className="flex items-center justify-between border-b-2 border-border p-4">
            <SheetTitle asChild>
              <span className="font-display text-sm font-extrabold">Ask about your plan</span>
            </SheetTitle>
            <Button type="button" variant="outline" size="icon" onClick={() => setOpen(false)} aria-label="Close assistant">
              <X className="h-4 w-4" />
            </Button>
          </div>
          <AssistantBody
            turns={turns}
            question={question}
            setQuestion={setQuestion}
            onSubmit={handleSubmit}
            isPending={askQuestion.isPending}
            error={error}
          />
        </Sheet>
      )}
    </>
  )
}
