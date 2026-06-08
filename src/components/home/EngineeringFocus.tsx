import { getEngineeringFocus } from '@/data/home'
import { HomeSection } from './HomeSection'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

export function EngineeringFocus() {
  const { lang } = useLanguage()
  const engineeringFocus = getEngineeringFocus(lang)

  return (
    <HomeSection id="engineering-focus" className="py-16 md:py-20">
      <SectionHeader
        label={t(lang, 'home.engineering.label')}
        title={t(lang, 'home.engineering.title')}
        description={t(lang, 'home.engineering.desc')}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {engineeringFocus.map((item, i) => {
          const Icon = item.icon
          return (
            <GlassPanel
              key={item.title}
              delay={i * 0.06}
              hover
              className="group relative overflow-hidden p-6 transition-shadow duration-300 hover:shadow-[0_0_40px_-16px_rgba(99,102,241,0.35)]"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-indigo-500/0 transition-all duration-500 group-hover:bg-indigo-500/10 blur-2xl" />
              <div className="mb-4 inline-flex rounded-lg border border-indigo-500/20 bg-indigo-500/10 p-2.5 text-indigo-400 transition-colors group-hover:border-indigo-500/40 group-hover:text-indigo-300">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-zinc-100">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                {item.description}
              </p>
            </GlassPanel>
          )
        })}
      </div>
    </HomeSection>
  )
}
