import { ChevronDown } from 'lucide-react'
import { forwardRef } from 'react'
import type { SelectHTMLAttributes } from 'react'

import { cn } from '../../lib/cn'

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <div className="relative">
      <select
        ref={ref}
        className={cn(
          'h-11 w-full appearance-none rounded-xl border-2 border-border bg-bg px-4 pr-9 text-sm outline-none transition focus:border-fg focus:shadow-pop disabled:opacity-50',
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" />
    </div>
  ),
)
Select.displayName = 'Select'
