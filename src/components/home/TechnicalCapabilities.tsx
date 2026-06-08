import { motion } from 'framer-motion'
import { techCategories } from '@/data/home'
import { HomeSection } from './HomeSection'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

export function TechnicalCapabilities() {
  const { lang } = useLanguage()

  return (
    <HomeSection id="capabilities" className="py-16 md:py-20">
      <SectionHeader
        label={t(lang, 'home.capabilities.label')}
        title={t(lang, 'home.capabilities.title')}
        description={t(lang, 'home.capabilities.desc')}
      />
      <div className="space-y-8">
        {techCategories.map((cat, ci) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: ci * 0.05 }}
          >
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-zinc-600">
              {cat.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {cat.items.map((item, i) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: ci * 0.05 + i * 0.02 }}
                  className="tech-badge"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </HomeSection>
  )
}
