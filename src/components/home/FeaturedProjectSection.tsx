import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ProjectImage } from '@/components/projects/ProjectImage'
import { HomeSection } from './HomeSection'
import { getFeaturedPreviewCandidates } from '@/lib/homeProjects'
import type { LoadedProject } from '@/types/project'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

interface FeaturedProjectSectionProps {
  project?: LoadedProject
  loading?: boolean
}

export function FeaturedProjectSection({
  project,
  loading,
}: FeaturedProjectSectionProps) {
  const { lang } = useLanguage()

  if (loading) {
    return (
      <HomeSection>
        <div className="h-96 animate-pulse rounded-2xl bg-white/5" />
      </HomeSection>
    )
  }

  if (!project) return null

  const previewCandidates = getFeaturedPreviewCandidates(project)
  const tags = project.highlights?.slice(0, 6) ?? []
  const github = project.links?.github

  return (
    <HomeSection id="featured" className="py-16 md:py-24">
      <SectionHeader
        label={t(lang, 'home.featured.label')}
        title={t(lang, 'home.featured.title')}
        description={t(lang, 'home.featured.desc')}
      />

      <div className="glass-panel overflow-hidden rounded-2xl border-indigo-500/15 bg-gradient-to-br from-indigo-500/[0.06] via-transparent to-violet-500/[0.04]">
        <div className="grid gap-0 lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 md:p-10 lg:p-12">
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
              {project.category}
            </p>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-zinc-50 md:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 font-mono text-sm text-indigo-300/90">
              {project.subtitle}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-zinc-500">
              {project.summary.problem}
            </p>
            {tags.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li key={tag}>
                    <Badge variant="accent">{tag}</Badge>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                to={`/projects/${project.slug}`}
                icon={<ArrowRight className="h-4 w-4" />}
              >
                {t(lang, 'home.featured.caseStudy')}
              </Button>
              {github && (
                <Button
                  variant="outline"
                  href={github}
                  external
                  icon={<GitHubIcon className="h-4 w-4" />}
                >
                  GitHub
                </Button>
              )}
            </div>
          </div>

          <div className="relative border-t border-white/8 p-6 lg:border-l lg:border-t-0 lg:p-8">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="relative overflow-hidden rounded-xl border border-white/10 bg-black/50 shadow-2xl shadow-indigo-500/10"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 pointer-events-none" />
              <div className="flex items-center gap-2 border-b border-white/8 bg-black/40 px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-red-500/50" />
                <span className="h-2 w-2 rounded-full bg-amber-500/50" />
                <span className="h-2 w-2 rounded-full bg-emerald-500/50" />
                <span className="ml-2 font-mono text-[10px] text-zinc-600">
                  {project.slug} · runtime preview
                </span>
              </div>
              <div className="aspect-[4/3] overflow-hidden">
                {previewCandidates.length > 0 ? (
                  <FeaturedPreviewImage
                    candidates={previewCandidates}
                    alt={`${project.title} preview`}
                    placeholderHint={`Add media to public/projects/${project.slug}/`}
                  />
                ) : (
                  <FeaturedPreviewFallback projectTitle={project.title} />
                )}
              </div>
              <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1 rounded-md border border-white/10 bg-black/60 px-2 py-1 font-mono text-[10px] text-zinc-400 backdrop-blur-sm">
                <ExternalLink className="h-3 w-3" />
                Timeline · Recovery · Artifacts
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </HomeSection>
  )
}

function FeaturedPreviewImage({
  candidates,
  alt,
  placeholderHint,
}: {
  candidates: string[]
  alt: string
  placeholderHint: string
}) {
  const [index, setIndex] = useState(0)
  const [failed, setFailed] = useState(false)

  if (failed || index >= candidates.length) {
    return (
      <ProjectImage
        alt={alt}
        className="h-full w-full object-cover object-top"
        placeholderHint={placeholderHint}
      />
    )
  }

  return (
    <img
      src={candidates[index]}
      alt={alt}
      className="h-full w-full object-cover object-top"
      loading="lazy"
      onError={() => {
        if (index + 1 < candidates.length) setIndex(index + 1)
        else setFailed(true)
      }}
    />
  )
}

function FeaturedPreviewFallback({ projectTitle }: { projectTitle: string }) {
  return (
    <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-indigo-950/80 to-violet-950/60 p-8 text-center">
      <p className="font-mono text-xs text-indigo-400">Runtime Dashboard</p>
      <p className="max-w-xs text-sm text-zinc-500">
        Add <span className="text-zinc-400">demo.gif</span> or screenshots under{' '}
        <span className="text-indigo-300">{projectTitle}</span> media folder.
      </p>
      <div className="mt-4 grid w-full max-w-sm grid-cols-3 gap-2 font-mono text-[9px] text-zinc-600">
        <div className="rounded border border-white/8 bg-black/30 p-2">Timeline</div>
        <div className="rounded border border-white/8 bg-black/30 p-2">Tools</div>
        <div className="rounded border border-white/8 bg-black/30 p-2">Recovery</div>
      </div>
    </div>
  )
}
