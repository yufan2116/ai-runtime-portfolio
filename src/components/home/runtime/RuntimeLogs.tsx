import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ScrollText } from 'lucide-react'
import type { RuntimeSimulation } from './types'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

function buildLogLines(sim: RuntimeSimulation, lang: 'zh' | 'en'): string[] {
  const lines = [
    lang === 'en'
      ? `[00:00] INFO  run ${sim.runId} created`
      : `[00:00] INFO  创建 run ${sim.runId}`,
    lang === 'en'
      ? `[00:00] DEBUG planner_loop started`
      : `[00:00] DEBUG planner_loop 启动`,
    ...sim.timeline.map(
      (e) =>
        `[${e.time}] ${e.kind === 'tool' ? 'TOOL ' : e.kind === 'success' ? 'OK   ' : 'INFO '} ${e.label}`,
    ),
    `[--:--] SSE  ${sim.streamLine}`,
    lang === 'en'
      ? `[--:--] STAT ${sim.statusMessage}`
      : `[--:--] STAT ${sim.statusMessage}`,
  ]

  if (sim.state === 'success') {
    lines.push(
      lang === 'en'
        ? '[00:09] INFO  checkpoint saved · run complete'
        : '[00:09] INFO  checkpoint 已保存 · 任务完成',
    )
  }

  return lines
}

export function RuntimeLogs({ sim }: { sim: RuntimeSimulation }) {
  const { lang } = useLanguage()
  const scrollRef = useRef<HTMLDivElement>(null)
  const lines = buildLogLines(sim, lang)

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [lines])

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="mb-2 flex shrink-0 items-center gap-2 text-xs font-medium text-zinc-400">
        <ScrollText className="h-3.5 w-3.5 text-zinc-400" />
        {t(lang, 'runtime.logs')}
      </div>
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto rounded-lg border border-white/8 bg-black/50 p-2 font-mono text-[9px] leading-relaxed"
      >
        {lines.map((line, i) => (
          <motion.div
            key={`${line}-${i}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={
              line.includes('OK   ') || line.includes('complete') || line.includes('完成')
                ? 'text-emerald-400/90'
                : line.includes('TOOL ')
                  ? 'text-indigo-300/90'
                  : line.includes('SSE ')
                    ? 'text-violet-300/80'
                    : 'text-zinc-500'
            }
          >
            {line}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
