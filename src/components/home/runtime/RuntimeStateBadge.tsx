import { Badge } from '@/components/ui/Badge'
import type { RuntimeState } from './types'

const STATE_LABELS: Record<RuntimeState, string> = {
  planning: 'planning',
  tool_running: 'tool_running',
  writing_artifact: 'writing_artifact',
  success: 'success',
}

export function RuntimeStateBadge({ state }: { state: RuntimeState }) {
  const variant =
    state === 'success'
      ? 'success'
      : state === 'writing_artifact'
        ? 'warning'
        : 'accent'

  return (
    <Badge variant={variant} className="uppercase tracking-wide">
      {STATE_LABELS[state]}
    </Badge>
  )
}
