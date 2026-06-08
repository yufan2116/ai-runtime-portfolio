import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap } from 'lucide-react'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

const EXTRA_LINES = [
  'snapshot cached @ 14ms',
  'planner_loop · iteration 2',
  'checkpoint pending',
]

interface RuntimeStatusStreamProps {
  primaryLine: string
  stateLabel: string
}

export function RuntimeStatusStream({
  primaryLine,
  stateLabel,
}: RuntimeStatusStreamProps) {
  const { lang } = useLanguage()
  const lines = [primaryLine, stateLabel, ...EXTRA_LINES]
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % lines.length), 2500)
    return () => clearInterval(t)
  }, [lines.length, primaryLine, stateLabel])

  const display = lines[index]

  return (
    <div>
      <div className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-400">
        <Zap className="h-3.5 w-3.5 text-amber-400" />
        {t(lang, 'runtime.stream')}
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={display}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          className="font-mono text-[10px] text-emerald-400/90"
        >
          › {display}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
