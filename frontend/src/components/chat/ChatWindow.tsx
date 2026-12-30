import { ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'

import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { ChatBubble } from './ChatBubble'

export interface ChatMessage {
  role: 'user' | 'assistant'
  text: string
}

interface ChatWindowProps {
  messages: ChatMessage[]
  onSend: (text: string) => void
  disabled?: boolean
  placeholder?: string
  extraContent?: React.ReactNode
}

export function ChatWindow({ messages, onSend, disabled, placeholder, extraContent }: ChatWindowProps) {
  const [draft, setDraft] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const text = draft.trim()
    if (!text || disabled) return
    onSend(text)
    setDraft('')
  }

  return (
    <div className="flex h-[70vh] min-h-[28rem] flex-col overflow-hidden rounded-3xl border-2 border-fg bg-bg-raised shadow-pop-lg sm:h-[36rem]">
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4 sm:p-5">
        {messages.map((m, i) => (
          <ChatBubble key={i} role={m.role}>
            {m.text}
          </ChatBubble>
        ))}
        {extraContent}
      </div>
      <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t-2 border-border p-3 sm:p-4">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={placeholder ?? 'Type your message…'}
          disabled={disabled}
          className="rounded-full"
        />
        <Button type="submit" size="icon" disabled={disabled || !draft.trim()} className="rounded-full">
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </div>
  )
}
