import { GitBranch, MessageCircle, Route, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'

import { FeatureCard } from '../components/landing/FeatureCard'
import { buttonVariants } from '../components/ui/button'
import { useAuth } from '../context/AuthContext'
import { cn } from '../lib/cn'

const FEATURES = [
  {
    icon: <Route className="h-5 w-5" strokeWidth={2.5} />,
    title: 'A plan built for you',
    description: 'Tell us your goal in your own words — we turn it into a structured, ordered course roadmap.',
  },
  {
    icon: <TrendingUp className="h-5 w-5" strokeWidth={2.5} />,
    title: 'Track real progress',
    description: 'Report what you finish and watch your skill gaps close, with an adaptive plan that replans as you grow.',
  },
  {
    icon: <GitBranch className="h-5 w-5" strokeWidth={2.5} />,
    title: 'See the whole skill tree',
    description: 'Visualize how skills build on each other for your target role, and which courses teach each one.',
  },
  {
    icon: <MessageCircle className="h-5 w-5" strokeWidth={2.5} />,
    title: 'Ask anything, anytime',
    description: 'A built-in assistant explains why each course is in your plan and answers questions about your path.',
  },
]

export function LandingPage() {
  const { user } = useAuth()

  return (
    <div className="mx-auto max-w-5xl">
      <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-fg bg-bg-raised px-6 py-14 text-center shadow-pop-lg sm:py-20">
        <div className="bg-dot-grid absolute inset-0 opacity-60" />
        <div className="absolute -left-8 top-10 hidden h-20 w-20 rotate-12 rounded-3xl border-2 border-fg bg-lime shadow-pop sm:block animate-float" />
        <div
          className="absolute -right-6 bottom-10 hidden h-16 w-16 -rotate-12 rounded-full border-2 border-fg bg-coral shadow-pop sm:block animate-float"
          style={{ animationDelay: '1.5s' }}
        />

        <div className="relative">
          <span className="inline-flex items-center rounded-full border-2 border-fg bg-navy px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-white shadow-pop">
            Your career, mapped
          </span>
          <h1 className="mx-auto mt-6 max-w-2xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Find your path into a tech career,{' '}
            <span className="bg-coral px-2 text-white">one course at a time</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-fg-muted">
            PathFinder builds a personalized, ordered learning roadmap toward a target role, explains its reasoning,
            and adapts as you make progress.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {user ? (
              <Link to="/dashboard" className={buttonVariants({ size: 'lg' })}>
                Go to your dashboard
              </Link>
            ) : (
              <>
                <Link to="/signup" className={buttonVariants({ size: 'lg' })}>
                  Get started free
                </Link>
                <Link to="/login" className={cn(buttonVariants({ size: 'lg', variant: 'outline' }))}>
                  Log in
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {FEATURES.map((f, i) => (
          <FeatureCard key={f.title} {...f} index={i} />
        ))}
      </div>
    </div>
  )
}
