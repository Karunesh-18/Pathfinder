import type { ReactNode } from 'react'

export function ChatBubble({ role, children }: { role: 'user' | 'assistant'; children: ReactNode }) {
  const isUser = role === 'user'
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] whitespace-pre-wrap rounded-3xl border-2 px-4 py-2.5 text-sm leading-relaxed sm:max-w-[70%] ${
          isUser
            ? 'rounded-br-md border-fg bg-navy text-white shadow-pop'
            : 'rounded-bl-md border-border bg-bg-raised text-fg'
        }`}
      >
        {children}
      </div>
    </div>
  )
}
