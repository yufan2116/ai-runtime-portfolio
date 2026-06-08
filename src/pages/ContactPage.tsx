import { motion } from 'framer-motion'
import { Download, Mail } from 'lucide-react'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { contactLinks } from '@/data/contact'
import type { ContactLink } from '@/types'
import { useLanguage } from '@/i18n/LanguageContext'

function ContactIcon({ type }: { type: ContactLink['icon'] }) {
  const className = 'h-5 w-5 text-indigo-400'
  switch (type) {
    case 'github':
      return <GitHubIcon className={className} />
    case 'resume':
      return <Download className={className} />
    default:
      return <Mail className={className} />
  }
}

export function ContactPage() {
  const { lang } = useLanguage()

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
      <SectionHeader
        label={lang === 'en' ? 'Contact' : '联系'}
        title={lang === 'en' ? 'Contact' : '联系方式'}
        description={
          lang === 'en'
            ? 'Reach out about AI runtime systems, backend engineering, and agent infrastructure roles or collaborations.'
            : '欢迎就 AI Runtime、后端系统、Agent Infra 相关岗位或合作与我联系。'
        }
        align="center"
      />

      <div className="mx-auto grid max-w-2xl gap-4">
        {contactLinks.map((link, i) => {
          return (
            <motion.a
              key={link.id}
              href={link.href}
              target={link.icon !== 'resume' ? '_blank' : undefined}
              rel={link.icon !== 'resume' ? 'noopener noreferrer' : undefined}
              download={link.icon === 'resume' ? true : undefined}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.01 }}
            >
              <GlassPanel
                hover
                className="flex items-center gap-4 p-5 transition-colors hover:border-indigo-500/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-500/25">
                  <ContactIcon type={link.icon} />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-mono text-xs text-zinc-600">{link.label}</p>
                  <p className="text-sm font-medium text-zinc-200">{link.value}</p>
                </div>
                <span className="font-mono text-xs text-indigo-400/60">→</span>
              </GlassPanel>
            </motion.a>
          )
        })}
      </div>

      <p className="mt-12 text-center font-mono text-xs text-zinc-700">
        {lang === 'en'
          ? 'Open to: AI Engineer · Agent Runtime · Backend · Full-Stack · AI Infra'
          : '关注方向：AI Engineer · Agent Runtime · Backend · Full-Stack · AI Infra'}
      </p>
    </div>
  )
}
