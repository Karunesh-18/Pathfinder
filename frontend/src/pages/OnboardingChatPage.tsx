import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useCreateOrUpdateProfile } from '../api/learnerApi'
import { useBuildPath } from '../api/pathApi'
import type { Profile } from '../api/types'
import type { ChatMessage } from '../components/chat/ChatWindow'
import { ChatWindow } from '../components/chat/ChatWindow'
import { FollowUpQuestionChips } from '../components/chat/FollowUpQuestionChips'
import { errorMessage } from '../components/common/ErrorBanner'
import { Button } from '../components/ui/button'
import { useAuth } from '../context/AuthContext'

const GREETING =
  "Hi! I'm PathFinder. Tell me what role or career you're aiming for, what interests you about it, the skills " +
  "you already have, how many hours a week you can study, and whether you prefer video, self-paced, or " +
  'live/cohort-based courses. For example: "I want to become a data scientist — I love working with numbers and ' +
  'finding patterns in messy data. I already know some Python and SQL, I can study about 6 hours a week, and I ' +
  'prefer self-paced material."'

export function OnboardingChatPage() {
  const { learnerId } = useAuth()
  const navigate = useNavigate()
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: 'assistant', text: GREETING }])
  const [transcript, setTranscript] = useState('')
  const [profile, setProfile] = useState<Profile | null>(null)
  const [error, setError] = useState<string | null>(null)

  const createOrUpdateProfile = useCreateOrUpdateProfile()
  const buildPath = useBuildPath()

  function handleSend(text: string) {
    setMessages((prev) => [...prev, { role: 'user', text }])
    setError(null)
    const nextTranscript = transcript ? `${transcript}\n${text}` : text

    createOrUpdateProfile.mutate(nextTranscript, {
      onSuccess: (p) => {
        setTranscript(nextTranscript)
        setProfile(p)

        if (p.missing_fields.length > 0) {
          setMessages((prev) => [
            ...prev,
            { role: 'assistant', text: 'Thanks — a couple more things would help:' },
          ])
        } else {
          setMessages((prev) => [
            ...prev,
            {
              role: 'assistant',
              text: "Great, I have everything I need. Click \"Build my roadmap\" below when you're ready.",
            },
          ])
        }
      },
      onError: (err) => setError(errorMessage(err)),
    })
  }

  function handleBuildPath() {
    if (!learnerId || !profile?.target_role) return
    buildPath.mutate(
      { learnerId, targetRole: profile.target_role },
      {
        onSuccess: () => navigate('/roadmap'),
        onError: (err) => setError(errorMessage(err)),
      },
    )
  }

  const ready = profile !== null && profile.missing_fields.length === 0 && !!profile.target_role

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-1 font-display text-2xl font-extrabold">Let's find your path</h1>
      <p className="mb-5 text-sm text-fg-muted">
        Describe your goals and interests in natural language — I'll turn it into a structured plan.
      </p>

      <ChatWindow
        messages={messages}
        onSend={handleSend}
        disabled={createOrUpdateProfile.isPending}
        placeholder="Describe your learning goal…"
        extraContent={
          profile && profile.follow_up_questions.length > 0 ? (
            <FollowUpQuestionChips questions={profile.follow_up_questions} />
          ) : undefined
        }
      />

      {error && <p className="mt-3 text-sm font-medium text-danger">{error}</p>}

      {ready && (
        <Button onClick={handleBuildPath} disabled={buildPath.isPending} size="lg" className="mt-4 w-full sm:w-auto">
          {buildPath.isPending ? 'Building your roadmap…' : 'Build my roadmap'}
        </Button>
      )}
    </div>
  )
}
