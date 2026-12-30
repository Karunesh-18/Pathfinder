import { Compass } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'

import { AuthForm } from '../components/auth/AuthForm'
import { errorMessage } from '../components/common/ErrorBanner'
import { Card, CardContent } from '../components/ui/card'
import { useAuth } from '../context/AuthContext'

export function SignupPage() {
  const { user, signup } = useAuth()
  const navigate = useNavigate()
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (user) return <Navigate to="/dashboard" replace />

  async function handleSubmit(email: string, password: string, displayName?: string) {
    setError(null)
    setIsPending(true)
    try {
      await signup(email, password, displayName)
      navigate('/onboarding')
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setIsPending(false)
    }
  }

  return (
    <div className="mx-auto max-w-sm py-6">
      <div className="mb-6 text-center">
        <span className="mx-auto flex h-12 w-12 rotate-[-6deg] items-center justify-center rounded-2xl border-2 border-fg bg-coral text-white shadow-pop">
          <Compass className="h-6 w-6" strokeWidth={2.5} />
        </span>
        <h1 className="mt-4 font-display text-2xl font-extrabold">Create your account</h1>
        <p className="mt-1 text-sm text-fg-muted">A few seconds, then we'll build your first learning path.</p>
      </div>
      <Card>
        <CardContent className="pt-6">
          <AuthForm mode="signup" onSubmit={handleSubmit} isPending={isPending} error={error} />
        </CardContent>
      </Card>
      <p className="mt-5 text-center text-sm text-fg-muted">
        Already have an account?{' '}
        <Link to="/login" className="font-bold text-coral-dark hover:underline">
          Log in
        </Link>
      </p>
    </div>
  )
}
