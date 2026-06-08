import { motion } from 'framer-motion'
import { Box, Brain, Circle, MousePointerClick, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ProjectTimelineEvent } from '@/types/project'

const typeIcons: Record<ProjectTimelineEvent['type'], LucideIcon> = {
  status: Circle,
  tool: Wrench,
  artifact: Box,
  thinking: Brain,
  action: MousePointerClick,
}

const statusStyles = {
  done: 'text-zinc-500',
  running: 'text-indigo-300',
  pending: 'text-zinc-600',
}

interface RuntimeTimelineProps {
  events: ProjectTimelineEvent[]
}

export function RuntimeTimeline({ events }: RuntimeTimelineProps) {
  if (events.length === 0) return null

  return (
    <div className="glass-panel rounded-xl p-6">
      <div className="relative space-y-0">
        {events.map((event, i) => {
          const Icon = typeIcons[event.type] ?? Circle
          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative flex gap-4 pb-6 last:pb-0"
            >
              {i < events.length - 1 && (
                <div className="absolute left-[11px] top-6 bottom-0 w-px bg-white/10" />
              )}
              <div
                className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                  event.status === 'running'
                    ? 'border-indigo-500/50 bg-indigo-500/20'
                    : event.status === 'done'
                      ? 'border-white/20 bg-white/5'
                      : 'border-white/10 bg-transparent'
                }`}
              >
                <Icon
                  className={`h-3 w-3 ${
                    event.status === 'running'
                      ? 'text-indigo-400'
                      : 'text-zinc-500'
                  }`}
                />
              </div>
              <div className="flex-1 min-w-0 pt-0.5">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-[10px] text-zinc-600">
                    {event.time}
                  </span>
                  <span
                    className={`text-sm ${statusStyles[event.status ?? 'pending']}`}
                  >
                    {event.label}
                  </span>
                </div>
                {event.detail && (
                  <p className="mt-0.5 font-mono text-xs text-zinc-600 truncate">
                    {event.detail}
                  </p>
                )}
                {event.status === 'running' && (
                  <motion.span
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                    className="inline-block mt-1 font-mono text-[10px] text-indigo-400"
                  >
                    streaming…
                  </motion.span>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
