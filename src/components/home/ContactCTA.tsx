import { motion } from 'framer-motion'
import { FileText, Mail } from 'lucide-react'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/Button'
import { HomeSection } from './HomeSection'
import { contactLinks, heroLinks } from '@/data/contact'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

export function ContactCTA() {
  const email = contactLinks.find((l) => l.id === 'email')
  const { lang } = useLanguage()

  return (
    <HomeSection narrow className="pb-28 pt-8 md:pb-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 via-violet-500/5 to-transparent p-10 text-center md:p-14"
      >
        <div className="noise-overlay" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),transparent_60%)]" />

        <div className="relative">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
            {t(lang, 'home.cta.kicker')}
          </p>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-zinc-50 md:text-3xl">
            {t(lang, 'home.cta.title')}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-zinc-500">
            {t(lang, 'home.cta.desc')}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="outline"
              href={heroLinks.github}
              external
              icon={<GitHubIcon className="h-4 w-4" />}
            >
              GitHub
            </Button>
            {email && (
              <Button
                href={email.href}
                icon={<Mail className="h-4 w-4" />}
              >
                {t(lang, 'home.cta.contact')}
              </Button>
            )}
            <Button
              variant="glass"
              to={heroLinks.resume}
              icon={<FileText className="h-4 w-4" />}
            >
              Resume
            </Button>
          </div>
        </div>
      </motion.div>
    </HomeSection>
  )
}
