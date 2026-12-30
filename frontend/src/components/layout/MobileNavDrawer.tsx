import { X } from 'lucide-react'
import { NavLink } from 'react-router-dom'

import { Button } from '../ui/button'
import { Sheet, SheetClose, SheetTitle } from '../ui/sheet'
import { NAV_ITEMS } from './NavBar'

export function MobileNavDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()} side="right">
      <div className="flex items-center justify-between border-b-2 border-border p-4">
        <SheetTitle asChild>
          <span className="font-display text-base font-extrabold">Menu</span>
        </SheetTitle>
        <SheetClose asChild>
          <Button type="button" variant="outline" size="icon" aria-label="Close">
            <X className="h-4 w-4" />
          </Button>
        </SheetClose>
      </div>
      <nav className="flex flex-col gap-1.5 p-4">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={({ isActive }) =>
              `rounded-2xl border-2 px-4 py-3 text-sm font-bold transition ${
                isActive
                  ? 'border-fg bg-coral text-white shadow-pop'
                  : 'border-transparent text-fg-muted hover:border-border hover:text-fg'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </Sheet>
  )
}
