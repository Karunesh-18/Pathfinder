import * as Dialog from '@radix-ui/react-dialog'
import type { ReactNode } from 'react'

import { cn } from '../../lib/cn'

interface SheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
  side?: 'right' | 'bottom'
  className?: string
}

export function Sheet({ open, onOpenChange, children, side = 'right', className }: SheetProps) {
  const sideClasses =
    side === 'right'
      ? 'inset-y-0 right-0 h-full w-full max-w-sm translate-x-full border-l-2 data-[state=open]:translate-x-0'
      : 'inset-x-0 bottom-0 max-h-[85vh] translate-y-full rounded-t-3xl border-t-2 data-[state=open]:translate-y-0'

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-fg/40 backdrop-blur-sm" />
        <Dialog.Content
          className={cn(
            'fixed z-50 flex flex-col border-border bg-bg-raised shadow-pop-lg transition-transform duration-300 ease-out',
            sideClasses,
            className,
          )}
        >
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export const SheetClose = Dialog.Close
export const SheetTitle = Dialog.Title
export const SheetDescription = Dialog.Description
