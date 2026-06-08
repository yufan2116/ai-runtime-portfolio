import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

export function RuntimeMarkdownPreview({ content }: { content: string }) {
  const { lang } = useLanguage()
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="mb-2 flex shrink-0 items-center gap-2 text-xs font-medium text-zinc-400">
        <FileText className="h-3.5 w-3.5 text-zinc-400" />
        {t(lang, 'runtime.preview')}
      </div>
      <motion.pre
        key={content.slice(0, 40)}
        initial={{ opacity: 0.6 }}
        animate={{ opacity: 1 }}
        className="max-h-[120px] flex-1 overflow-y-auto rounded-lg border border-white/8 bg-black/40 p-2 font-mono text-[9px] leading-snug text-zinc-500"
      >
        {content}
      </motion.pre>
    </div>
  )
}
