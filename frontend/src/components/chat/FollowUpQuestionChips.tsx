import { HelpCircle } from 'lucide-react'

export function FollowUpQuestionChips({ questions }: { questions: string[] }) {
  if (questions.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2 pl-1">
      {questions.map((q) => (
        <span
          key={q}
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-coral/50 bg-coral/10 px-3 py-1 text-xs font-bold text-coral-dark dark:text-coral-light"
        >
          <HelpCircle className="h-3.5 w-3.5" />
          {q}
        </span>
      ))}
    </div>
  )
}
