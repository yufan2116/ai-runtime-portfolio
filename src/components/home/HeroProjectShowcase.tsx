import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { ProjectImage } from '@/components/projects/ProjectImage'
import { RuntimeStateFlowCompact } from './RuntimeStateFlowCompact'
import { getFeaturedPreviewUrl } from '@/lib/homeProjects'
import type { LoadedProject } from '@/types/project'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

interface HeroProjectShowcaseProps {
  featured?: LoadedProject
  projects: LoadedProject[]
  loading?: boolean
}

export function HeroProjectShowcase({
  featured,
  projects,
  loading,
}: HeroProjectShowcaseProps) {
  const { lang } = useLanguage()
  const preview = featured ? getFeaturedPreviewUrl(featured) : undefined
  const metric = featured?.metrics?.[0]

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="aspect-[4/3] animate-pulse rounded-2xl bg-white/5" />
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="aspect-[4/3] animate-pulse rounded-xl bg-white/5" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.55, delay: 0.15 }}
      className="space-y-4"
    >
      {featured && (
        <Link
          to={`/projects/${featured.slug}`}
          className="glass-panel group relative block overflow-hidden rounded-2xl border-indigo-500/20 transition-all hover:border-indigo-500/40 hover:shadow-[0_0_40px_-12px_rgba(99,102,241,0.4)]"
        >
          <div className="relative aspect-[16/10] bg-black/40">
            <ProjectImage
              src={preview}
              alt={featured.title}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              placeholderHint={`${featured.title} screenshot`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-indigo-300/80">
                {t(lang, 'hero.featuredLabel')}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-zinc-50 md:text-xl">
                {featured.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                {featured.summary.oneLine}
              </p>
              {metric && (
                <p className="mt-2 font-mono text-[10px] text-emerald-400/90">
                  {metric.label}: {metric.value}
                  {metric.description ? ` · ${metric.description}` : ''}
                </p>
              )}
            </div>
            <ArrowUpRight className="absolute right-4 top-4 h-4 w-4 text-zinc-500 transition-colors group-hover:text-indigo-300" />
          </div>
          <div className="flex items-center justify-between border-t border-white/6 px-4 py-2.5">
            <div className="flex flex-wrap gap-1.5">
              {featured.techStackFlat.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[10px] text-zinc-500"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {featured.links?.github && (
                <a
                  href={featured.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="text-zinc-500 hover:text-indigo-300"
                  aria-label="GitHub"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                </a>
              )}
              {featured.links?.docs && (
                <a
                  href={featured.links.docs}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="text-zinc-500 hover:text-indigo-300"
                  aria-label="Docs"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </Link>
      )}

      {projects.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {projects.slice(0, 3).map((project) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              className="group overflow-hidden rounded-xl border border-white/6 bg-white/[0.02] transition-colors hover:border-indigo-500/30"
            >
              <div className="aspect-[4/3] bg-black/30">
                <ProjectImage
                  src={
                    project.resolvedMedia.cover ??
                    project.resolvedMedia.hero
                  }
                  alt={project.title}
                  className="h-full w-full object-cover object-top opacity-90 transition-opacity group-hover:opacity-100"
                  placeholderHint={project.title}
                />
              </div>
              <p className="truncate px-2 py-1.5 font-mono text-[10px] text-zinc-400 group-hover:text-indigo-300">
                {project.title}
              </p>
            </Link>
          ))}
        </div>
      )}

      <RuntimeStateFlowCompact />
    </motion.div>
  )
}
