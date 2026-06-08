import { motion } from 'framer-motion'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { SectionHeader } from '@/components/ui/SectionHeader'
import {
  getDevApproach,
  getDirections,
  githubStats,
  getInterests,
  getPrinciples,
} from '@/data/about'
import { heroLinks } from '@/data/contact'
import { useLanguage } from '@/i18n/LanguageContext'

export function AboutPage() {
  const { lang } = useLanguage()
  const directions = getDirections(lang)
  const interests = getInterests(lang)
  const principles = getPrinciples(lang)
  const devApproach = getDevApproach(lang)

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
      <SectionHeader
        label={lang === 'en' ? 'About' : '关于'}
        title={lang === 'en' ? 'About' : '关于我'}
        description={
          lang === 'en'
            ? 'AI runtime engineer focused on recoverable, observable agent infrastructure.'
            : 'AI Runtime 工程师 · 构建可恢复、可观测的 Agent 基础设施。'
        }
      />

      <section className="mb-12">
        <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-indigo-400">
          {lang === 'en' ? 'Direction' : '方向'}
        </h3>
        <div className="flex flex-wrap gap-2">
          {directions.map((d, i) => (
            <motion.span
              key={d}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="rounded-lg border border-indigo-500/25 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-200"
            >
              {d}
            </motion.span>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <SectionHeader title={lang === 'en' ? 'Interests' : '兴趣领域'} />
        <div className="grid gap-4 md:grid-cols-3">
          {interests.map((item, i) => (
            <GlassPanel key={item.title} delay={i * 0.06} className="p-5">
              <h4 className="font-semibold text-zinc-200">{item.title}</h4>
              <p className="mt-2 text-sm text-zinc-500 leading-relaxed">
                {item.description}
              </p>
            </GlassPanel>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <SectionHeader title={lang === 'en' ? 'Principles' : '技术理念'} />
        <div className="grid gap-4 sm:grid-cols-2">
          {principles.map((p, i) => (
            <GlassPanel key={p.title} delay={i * 0.05} className="p-5">
              <h4 className="font-mono text-sm text-indigo-300">{p.title}</h4>
              <p className="mt-2 text-sm text-zinc-500">{p.description}</p>
            </GlassPanel>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <SectionHeader title={lang === 'en' ? 'Dev Approach' : '开发方式'} />
        <ul className="space-y-2">
          {devApproach.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="flex gap-3 font-mono text-sm text-zinc-500"
            >
              <span className="text-indigo-400">{String(i + 1).padStart(2, '0')}</span>
              {item}
            </motion.li>
          ))}
        </ul>
      </section>

      <section>
        <SectionHeader title={lang === 'en' ? 'GitHub Activity' : 'GitHub 活跃度'} />
        <GlassPanel className="p-6">
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <p className="font-mono text-xs text-zinc-600">Contributions</p>
              <p className="mt-1 text-2xl font-semibold text-zinc-200">
                {githubStats.contributions}
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-zinc-600">
                {lang === 'en' ? 'Repositories' : '仓库'}
              </p>
              <p className="mt-1 text-2xl font-semibold text-zinc-200">
                {githubStats.repos}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="font-mono text-xs text-zinc-600">Focus</p>
              <p className="mt-1 text-sm text-zinc-400">{githubStats.focus}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {githubStats.languages.map((lang) => (
                  <span
                    key={lang}
                    className="font-mono text-xs text-indigo-400/80"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <a
            href={heroLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            <GitHubIcon className="h-4 w-4" />
            {lang === 'en' ? 'View GitHub Profile' : '查看 GitHub 主页'}
          </a>
        </GlassPanel>
      </section>
    </div>
  )
}
