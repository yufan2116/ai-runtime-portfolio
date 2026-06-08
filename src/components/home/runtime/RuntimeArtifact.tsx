import { motion } from 'framer-motion'
import { Box } from 'lucide-react'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

interface RuntimeArtifactProps {
  name: string
  progress: number
  writing: boolean
}

export function RuntimeArtifact({
  name,
  progress,
  writing,
}: RuntimeArtifactProps) {
  const { lang } = useLanguage()
  return (
    <div>
      <div className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-400">
        <Box className="h-3.5 w-3.5 text-indigo-400" />
        {t(lang, 'runtime.artifacts')}
      </div>
      <div className="rounded-lg border border-white/8 bg-black/40 p-2.5 font-mono text-[10px] leading-relaxed text-zinc-500">
        <span className="text-indigo-400">{name}</span>
        {writing ? (
          <span className="text-zinc-600"> · writing… {Math.round(progress)}%</span>
        ) : progress >= 100 ? (
          <span className="text-emerald-500/80"> · complete</span>
        ) : (
          <span className="text-zinc-600"> · queued</span>
        )}
        <motion.div className="mt-2 h-1 overflow-hidden rounded-full bg-white/5">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 to-violet-500"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </motion.div>
      </div>
    </div>
  )
}
