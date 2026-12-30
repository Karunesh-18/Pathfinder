import { Sparkles, Wrench } from 'lucide-react'

import { Badge } from '../common/Badge'

export function ExtractionMethodBadge({ method }: { method: string }) {
  const isLlm = method.toLowerCase().includes('llm')
  return (
    <Badge tone={isLlm ? 'coral' : 'neutral'}>
      {isLlm ? <Sparkles className="h-3 w-3" /> : <Wrench className="h-3 w-3" />}
      {isLlm ? 'AI-generated' : 'Rule-based'}
    </Badge>
  )
}
