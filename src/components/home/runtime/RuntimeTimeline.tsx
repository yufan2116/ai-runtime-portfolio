import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Activity } from 'lucide-react'
import type { TimelineEntry } from './types'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

interface RuntimeTimelineProps {
  entries: TimelineEntry[]
  thinking: boolean
}

export function RuntimeTimeline({ entries, thinking }: RuntimeTimelineProps) {
  const { lang } = useLanguage()
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [entries])

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="mb-2 flex shrink-0 items-center gap-2 text-xs font-medium text-zinc-400">
        <Activity className="h-3.5 w-3.5 text-indigo-400" />
        {t(lang, 'runtime.timeline')}
      </div>
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 space-y-1 overflow-y-auto pr-1 scrollbar-thin"
      >
        <AnimatePresence initial={false}>
          {entries.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex gap-2 rounded-lg px-2 py-1.5 font-mono text-[11px] ${
                item.active
                  ? 'border border-indigo-500/25 bg-indigo-500/10'
                  : ''
              }`}
            >
              <span className="shrink-0 text-zinc-600">{item.time}</span>
              <span
                className={
                  item.kind === 'thinking'
                    ? 'italic text-violet-300'
                    : item.kind === 'success'
                      ? 'text-emerald-400'
                      : item.active
                        ? 'text-indigo-300'
                        : item.kind === 'tool'
                          ? 'text-zinc-400'
                          : 'text-zinc-500'
                }
              >
                {item.label}
                {item.kind === 'thinking' && thinking && (
                  <motion.span
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                    className="ml-0.5"
                  >
                    ▌
                  </motion.span>
                )}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
