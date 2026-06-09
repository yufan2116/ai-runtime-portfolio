import { motion } from 'framer-motion'
import type { HeroOutcome, HeroStat } from '@/data/hero'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

interface HeroCredibilityProps {
  stats: HeroStat[]
  outcomes: HeroOutcome[]
  background: string
  stack: string[]
}

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export function HeroCredibility({
  stats,
  outcomes,
  background,
  stack,
}: HeroCredibilityProps) {
  const { lang } = useLanguage()

  return (
    <div className="space-y-6">
      <motion.div
        variants={item}
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-white/6 bg-white/[0.03] px-3 py-2.5"
          >
            <p className="font-mono text-lg font-semibold text-indigo-300">
              {stat.value}
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-zinc-500">
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>

      <motion.div variants={item} className="space-y-3">
        <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">
          {t(lang, 'hero.outcomesLabel')}
        </p>
        <ul className="space-y-2.5">
          {outcomes.map((o) => (
            <li
              key={o.highlight}
              className="rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5"
            >
              <p className="text-sm font-medium text-zinc-300">{o.highlight}</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                {o.detail}
              </p>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div variants={item}>
        <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">
          {t(lang, 'hero.stackLabel')}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] text-indigo-300/90"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.p
        variants={item}
        className="text-xs leading-relaxed text-zinc-600 border-l-2 border-indigo-500/30 pl-3"
      >
        {background}
      </motion.p>
    </div>
  )
}
