import { motion } from 'framer-motion'
import { ArrowRight, FileText } from 'lucide-react'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/Button'
import { HeroCredibility } from './HeroCredibility'
import { HeroProjectShowcase } from './HeroProjectShowcase'
import {
  getHeroBackground,
  getHeroOutcomes,
  getHeroPitch,
  getHeroStack,
  getHeroStats,
} from '@/data/hero'
import { getHeroCopy } from '@/data/home'
import { heroLinks } from '@/data/contact'
import {
  getHomeFeaturedProject,
  getSelectedHomeProjects,
} from '@/lib/homeProjects'
import { useProjects } from '@/context/ProjectsContext'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

const badgeColors = {
  emerald: 'text-emerald-400',
  indigo: 'text-indigo-400',
  violet: 'text-violet-400',
}

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.04 },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.42 } },
}

export function HeroSection() {
  const { lang } = useLanguage()
  const { projects, loading } = useProjects()
  const heroCopy = getHeroCopy(lang)
  const featured = getHomeFeaturedProject(projects)
  const selected = getSelectedHomeProjects(projects, 3)
  const stats = getHeroStats(lang, projects.length)

  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-10 pt-16 md:px-6 md:pt-20 md:pb-14 lg:pt-24">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-3xl">
        <div className="absolute left-0 top-1/4 h-72 w-72 rounded-full bg-indigo-600/10 blur-[100px]" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-violet-600/10 blur-[90px]" />
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-14">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-indigo-300">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
              {t(lang, 'hero.kicker')}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-4xl font-bold tracking-tight md:text-5xl lg:text-[3.1rem] lg:leading-[1.1]"
          >
            <span className="text-gradient">{heroCopy.name}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-3 font-mono text-base text-indigo-300/90 md:text-lg"
          >
            {heroCopy.title}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-1.5 font-mono text-sm text-violet-300/75 md:text-base"
          >
            {heroCopy.tagline}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base font-medium leading-relaxed text-zinc-300 md:text-lg"
          >
            {getHeroPitch(lang)}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-500"
          >
            {heroCopy.description}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <Button
              to="/projects"
              icon={<ArrowRight className="h-4 w-4" />}
            >
              {t(lang, 'hero.cta.projects')}
            </Button>
            <Button
              variant="outline"
              href={heroLinks.github}
              external
              icon={<GitHubIcon className="h-4 w-4" />}
            >
              {t(lang, 'hero.cta.github')}
            </Button>
            <Button
              variant="glass"
              to={heroLinks.resume}
              icon={<FileText className="h-4 w-4" />}
            >
              {t(lang, 'hero.cta.resume')}
            </Button>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-6 flex flex-wrap gap-4 font-mono text-xs text-zinc-600"
          >
            {heroCopy.badges.map((b) => (
              <span key={b.label}>
                <span className={badgeColors[b.color]}>●</span> {b.label}
              </span>
            ))}
          </motion.div>

          <motion.div variants={item} className="mt-8">
            <HeroCredibility
              stats={stats}
              outcomes={getHeroOutcomes(lang)}
              background={getHeroBackground(lang)}
              stack={getHeroStack(lang)}
            />
          </motion.div>
        </motion.div>

        <HeroProjectShowcase
          featured={featured}
          projects={selected}
          loading={loading}
        />
      </div>
    </section>
  )
}
