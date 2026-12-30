import { useState } from 'react'
import type { FormEvent } from 'react'

import { ErrorBanner } from '../common/ErrorBanner'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'

interface AuthFormProps {
  mode: 'login' | 'signup'
  onSubmit: (email: string, password: string, displayName?: string) => void
  isPending: boolean
  error: string | null
}

export function AuthForm({ mode, onSubmit, isPending, error }: AuthFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    onSubmit(email.trim(), password, mode === 'signup' ? displayName.trim() : undefined)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {mode === 'signup' && (
        <div>
          <Label htmlFor="displayName">Name (optional)</Label>
          <Input
            id="displayName"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Ada Lovelace"
          />
        </div>
      )}

      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </div>

      <div>
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        />
      </div>

      {error && <ErrorBanner message={error} />}

      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Create account'}
      </Button>
    </form>
  )
}
