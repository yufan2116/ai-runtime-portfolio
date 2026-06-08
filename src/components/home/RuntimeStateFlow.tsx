import { motion } from 'framer-motion'
import { Check, ChevronDown, Shield } from 'lucide-react'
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

const RUN_META = {
  runId: 'run_8f3a2c',
  currentState: FLOW_STATES[ACTIVE_INDEX],
  recoveryEnabled: true,
  toolCallsCompleted: 3,
}

function StateConnector({ active }: { active: boolean }) {
  return (
    <div className="flex flex-col items-center py-1">
      <motion.div
        className={`h-7 w-px ${
          active
            ? 'bg-gradient-to-b from-indigo-400/80 to-violet-400/40'
            : 'bg-white/10'
        }`}
        animate={
          active
            ? { opacity: [0.5, 1, 0.5] }
            : { opacity: 0.35 }
        }
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <ChevronDown
        className={`-mt-0.5 h-3.5 w-3.5 ${
          active ? 'text-indigo-400/70' : 'text-zinc-700'
        }`}
        strokeWidth={2}
      />
    </div>
  )
}

function StateNode({
  label,
  index,
  activeIndex,
  activeLabel,
}: {
  label: (typeof FLOW_STATES)[number]
  index: number
  activeIndex: number
  activeLabel: string
}) {
  const isPast = index < activeIndex
  const isActive = index === activeIndex
  const isFuture = index > activeIndex

  return (
    <motion.div
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.15 + index * 0.07, duration: 0.4 }}
      className="relative w-full"
    >
      {isActive && (
        <motion.div
          className="pointer-events-none absolute -inset-1 rounded-xl bg-amber-500/20 blur-md"
          animate={{ opacity: [0.35, 0.65, 0.35] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      <div
        className={`relative flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors ${
          isActive
            ? 'border-amber-400/50 bg-amber-500/10 shadow-[0_0_24px_-6px_rgba(245,158,11,0.45)]'
            : isPast
              ? 'border-emerald-500/20 bg-emerald-500/[0.06]'
              : 'border-white/6 bg-white/[0.02]'
        }`}
      >
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-[10px] ${
            isActive
              ? 'bg-amber-500/25 text-amber-300'
              : isPast
                ? 'bg-emerald-500/20 text-emerald-400'
                : 'bg-white/5 text-zinc-600'
          }`}
        >
          {isPast ? (
            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
          ) : (
            String(index + 1).padStart(2, '0')
          )}
        </span>

        <span
          className={`font-mono text-sm font-medium tracking-wide md:text-base ${
            isActive
              ? 'text-amber-200'
              : isPast
                ? 'text-emerald-300/80'
                : isFuture
                  ? 'text-zinc-600'
                  : 'text-zinc-400'
          }`}
        >
          {label}
        </span>

        {isActive && (
          <motion.span
            className="ml-auto flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-300"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400/50" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-400" />
            </span>
            {activeLabel}
          </motion.span>
        )}
      </div>
    </motion.div>
  )
}

function RunMetaCard() {
  const { lang } = useLanguage()

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.45 }}
      className="absolute bottom-4 right-4 left-4 sm:left-auto sm:w-56 rounded-xl border border-white/10 bg-black/50 p-3 backdrop-blur-md"
    >
      <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-indigo-300/80">
        <Shield className="h-3 w-3" />
        {t(lang, 'runtimeFlow.metaTitle')}
      </div>
      <dl className="space-y-1.5 font-mono text-[11px]">
        <div className="flex justify-between gap-2">
          <dt className="text-zinc-500">{t(lang, 'runtimeFlow.runId')}</dt>
          <dd className="text-zinc-300">{RUN_META.runId}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-zinc-500">{t(lang, 'runtimeFlow.currentState')}</dt>
          <dd className="text-amber-300/90 text-right text-[10px]">
            {RUN_META.currentState}
          </dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-zinc-500">{t(lang, 'runtimeFlow.recovery')}</dt>
          <dd className="text-emerald-400">
            {RUN_META.recoveryEnabled ? 'YES' : 'NO'}
          </dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-zinc-500">{t(lang, 'runtimeFlow.toolCalls')}</dt>
          <dd className="text-zinc-300">
            {RUN_META.toolCallsCompleted} {t(lang, 'runtimeFlow.completed')}
          </dd>
        </div>
      </dl>
    </motion.div>
  )
}

export function RuntimeStateFlow() {
  const { lang } = useLanguage()

  return (
    <motion.div
      initial={{ opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.65, delay: 0.2 }}
      className="glass-panel relative overflow-hidden rounded-2xl shadow-[0_0_80px_-24px_rgba(99,102,241,0.35)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/[0.08] via-transparent to-violet-500/[0.06]" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="relative border-b border-white/8 px-5 py-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-300/70">
              {t(lang, 'runtimeFlow.eyebrow')}
            </p>
            <h2 className="mt-1 font-mono text-sm font-medium text-zinc-200 md:text-base">
              {t(lang, 'runtimeFlow.title')}
            </h2>
          </div>
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-400"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/40" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            LIVE
          </motion.span>
        </div>
      </div>

      <div className="relative px-5 pb-28 pt-6 md:px-8 md:pb-32 md:pt-8">
        <div className="mx-auto max-w-sm">
          {FLOW_STATES.map((state, index) => (
            <div key={state}>
              <StateNode
                label={state}
                index={index}
                activeIndex={ACTIVE_INDEX}
                activeLabel={t(lang, 'runtimeFlow.active')}
              />
              {index < FLOW_STATES.length - 1 && (
                <StateConnector active={index < ACTIVE_INDEX} />
              )}
            </div>
          ))}
        </div>
      </div>

      <RunMetaCard />
    </motion.div>
  )
}
