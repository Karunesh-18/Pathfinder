import { Compass, Menu } from 'lucide-react'
import { NavLink } from 'react-router-dom'

import { useAuth } from '../../context/AuthContext'
import { cn } from '../../lib/cn'
import { Button, buttonVariants } from '../ui/button'
import { ThemeToggle } from './ThemeToggle'
import { UserMenu } from './UserMenu'

const NAV_ITEMS = [
  { to: '/roadmap', label: 'Roadmap' },
  { to: '/courses', label: 'Courses' },
  { to: '/roles', label: 'Roles' },
  { to: '/chat', label: 'Chatbot' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/settings', label: 'Settings' },
]

function navLinkClass({ isActive }: { isActive: boolean }) {
  return cn(
    'rounded-full border-2 px-3.5 py-1.5 text-sm font-bold transition',
    isActive
      ? 'border-fg bg-coral text-white shadow-pop'
      : 'border-transparent text-fg-muted hover:border-border hover:text-fg',
  )
}

export function Logo() {
  return (
    <span className="flex items-center gap-2 font-display text-lg font-extrabold">
      <span className="flex h-9 w-9 rotate-[-6deg] items-center justify-center rounded-2xl border-2 border-fg bg-lime text-fg shadow-pop">
        <Compass className="h-5 w-5" strokeWidth={2.5} />
      </span>
      PathFinder
    </span>
  )
}

export function NavBar({ onOpenMobileNav }: { onOpenMobileNav: () => void }) {
  const { user } = useAuth()

  return (
    <header className="sticky top-0 z-30 border-b-2 border-fg/10 bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <NavLink to="/" className="shrink-0">
          <Logo />
        </NavLink>

        {user && (
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {user ? (
            <>
              <UserMenu />
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={onOpenMobileNav}
                aria-label="Open navigation menu"
                className="md:hidden"
              >
                <Menu className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <NavLink to="/login" className="rounded-full px-3.5 py-2 text-sm font-bold text-fg-muted hover:text-fg">
                Log in
              </NavLink>
              <NavLink to="/signup" className={buttonVariants({ size: 'sm' })}>
                Sign up
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export { NAV_ITEMS }
