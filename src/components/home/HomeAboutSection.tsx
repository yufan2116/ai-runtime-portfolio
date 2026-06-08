import { motion } from 'framer-motion'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { githubStats } from '@/data/about'
import { HomeSection } from './HomeSection'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'
import { getHomeAboutParagraph } from '@/data/home'

/** Mock contribution heatmap — decorative, not live GitHub data */
function ContributionHeatmap() {
  const weeks = 26
  const days = 7
  const cells = Array.from({ length: weeks * days }, (_, i) => {
    const intensity = (i * 17 + 3) % 5
    return intensity
  })

  const levelClass = [
    'bg-white/[0.04]',
    'bg-indigo-500/20',
    'bg-indigo-500/35',
    'bg-indigo-500/55',
    'bg-violet-500/70',
  ]

  return (
    <div className="overflow-x-auto">
      <div
        className="inline-grid gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${weeks}, 1fr)` }}
      >
        {cells.map((level, i) => (
          <span
            key={i}
            className={`h-2.5 w-2.5 rounded-sm ${levelClass[level]}`}
          />
        ))}
      </div>
      <p className="mt-2 font-mono text-[10px] text-zinc-600">
        contribution activity · illustrative
      </p>
    </div>
  )
}

export function HomeAboutSection() {
  const { lang } = useLanguage()

  return (
    <HomeSection id="about" className="py-16 md:py-20">
      <SectionHeader
        label={t(lang, 'home.about.label')}
        title={t(lang, 'home.about.title')}
        description={getHomeAboutParagraph(lang)}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <GlassPanel className="p-6 lg:col-span-2">
          <div className="flex items-center gap-2 text-zinc-400">
            <GitHubIcon className="h-4 w-4" />
            <span className="font-mono text-xs uppercase tracking-wider">
              GitHub Activity
            </span>
          </div>
          <ContributionHeatmap />
        </GlassPanel>

        <GlassPanel delay={0.08} className="p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-600">
            Stats
          </p>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-xs text-zinc-600">Contributions</dt>
              <dd className="text-xl font-semibold text-zinc-200">
                {githubStats.contributions}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-600">Public Repos</dt>
              <dd className="text-xl font-semibold text-zinc-200">
                {githubStats.repos}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-600">Primary Languages</dt>
              <dd className="mt-1 flex flex-wrap gap-1.5">
                {githubStats.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                  >
                    {lang}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </GlassPanel>

        <GlassPanel delay={0.12} className="p-6 lg:col-span-3">
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-600">
            Current Focus
          </p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-3 text-sm text-zinc-400"
          >
            {githubStats.focus}
          </motion.p>
        </GlassPanel>
      </div>
    </HomeSection>
  )
}
