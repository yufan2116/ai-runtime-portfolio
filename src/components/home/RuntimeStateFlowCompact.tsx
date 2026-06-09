import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

const FLOW_STATES = [
  'PLANNING',
  'THINKING',
  'TOOL_RUNNING',
  'WRITING_ARTIFACT',
  'SUCCESS',
] as const

const ACTIVE_INDEX = 3

export function RuntimeStateFlowCompact() {
  const { lang } = useLanguage()

  return (
    <div className="rounded-xl border border-white/6 bg-white/[0.02] px-3 py-3 md:px-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
          {t(lang, 'runtimeFlow.eyebrow')}
        </p>
        <span className="font-mono text-[10px] text-emerald-400/80">
          run_8f3a2c · {t(lang, 'runtimeFlow.live')}
        </span>
      </div>

      <div className="flex items-center gap-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {FLOW_STATES.map((state, index) => {
          const isPast = index < ACTIVE_INDEX
          const isActive = index === ACTIVE_INDEX

          return (
            <div key={state} className="flex shrink-0 items-center gap-1">
              <motion.div
                animate={
                  isActive
                    ? { boxShadow: ['0 0 0px rgba(245,158,11,0)', '0 0 12px rgba(245,158,11,0.35)', '0 0 0px rgba(245,158,11,0)'] }
                    : undefined
                }
                transition={{ duration: 2.2, repeat: Infinity }}
                className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 font-mono text-[9px] md:text-[10px] ${
                  isActive
                    ? 'border-amber-400/40 bg-amber-500/15 text-amber-200'
                    : isPast
                      ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300/80'
                      : 'border-white/6 text-zinc-600'
                }`}
              >
                {isPast ? (
                  <Check className="h-2.5 w-2.5 text-emerald-400" strokeWidth={2.5} />
                ) : null}
                <span className="whitespace-nowrap">{state}</span>
              </motion.div>
              {index < FLOW_STATES.length - 1 && (
                <span className="text-[10px] text-zinc-700">→</span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
