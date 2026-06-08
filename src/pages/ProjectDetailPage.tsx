import { motion } from 'framer-motion'
import { Link, useLocation, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { ExternalLink, FileText, Play } from 'lucide-react'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { PerformanceMetrics } from '@/components/sandbox/PerformanceMetrics'
import { ProjectDemoOrVideo } from '@/components/projects/ProjectDemo'
import { ProjectScreenshots } from '@/components/projects/ProjectScreenshots'
import { ProjectRuntimeSection } from '@/components/projects/ProjectRuntimeSection'
import { ProjectSections } from '@/components/projects/ProjectSections'
import { ProjectRoleSection } from '@/components/projects/ProjectRoleSection'
import { ProjectInterviewSection } from '@/components/projects/ProjectInterviewSection'
import { ProjectImage } from '@/components/projects/ProjectImage'
import { useProjects } from '@/context/ProjectsContext'
import { isRuntimeProject } from '@/components/projects/ProjectRuntimeSection'
import {
  getProjectCoverUrl,
  getProjectVideoUrl,
} from '@/lib/projectLoader'
import { getHeroLead } from '@/lib/projectSummary'

const DEMO_SECTION_ID = 'demo'

function scrollToDemoSection() {
  document.getElementById(DEMO_SECTION_ID)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
  window.history.replaceState(null, '', `#${DEMO_SECTION_ID}`)
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const location = useLocation()
  const { getBySlug, loading } = useProjects()
  const project = slug ? getBySlug(slug) : undefined

  useEffect(() => {
    if (location.hash !== `#${DEMO_SECTION_ID}` || !project) return
    requestAnimationFrame(() => scrollToDemoSection())
  }, [location.hash, project?.slug])

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-center font-mono text-sm text-zinc-600">
        加载项目数据…
      </div>
    )
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-center">
        <p className="font-mono text-sm text-zinc-500">项目未找到：{slug}</p>
        <Link
          to="/projects"
          className="mt-4 inline-block text-sm text-indigo-400 hover:text-indigo-300"
        >
          ← 返回项目列表
        </Link>
      </div>
    )
  }

  const { links, summary } = project
  const hasLinks = links && Object.values(links).some((v) => v?.trim())
  const bullets = project.resumeBullets?.zh ?? project.resumeBullets?.en ?? []
  const showRuntimeExtras = isRuntimeProject(project)
  const heroLead = getHeroLead(project)
  const hasExternalDemo = Boolean(links?.demo?.trim())
  const videoUrl = getProjectVideoUrl(project)
  const coverUrl = getProjectCoverUrl(project)
  const hasLocalDemo = Boolean(
    videoUrl ||
      project.media?.demo?.trim() ||
      project.demo?.available ||
      coverUrl,
  )

  return (
    <div className="pb-24">
      <section className="relative border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-4 flex flex-wrap gap-2">
              {project.category && (
                <Badge variant="accent">{project.category}</Badge>
              )}
              {project.status && <Badge>{project.status}</Badge>}
            </div>

            <h1 className="text-4xl font-bold tracking-tight md:text-5xl text-gradient">
              {project.title}
            </h1>
            <p className="mt-2 font-mono text-lg text-indigo-300">
              {project.subtitle}
            </p>
            {heroLead && (
              <p className="mt-6 max-w-2xl text-lg text-zinc-500 leading-relaxed">
                {heroLead}
              </p>
            )}

            {(hasLinks || (!hasExternalDemo && hasLocalDemo)) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {links?.github?.trim() && (
                  <Button
                    href={links.github}
                    external
                    icon={<GitHubIcon className="h-4 w-4" />}
                  >
                    View on GitHub
                  </Button>
                )}
                {hasExternalDemo && (
                  <Button
                    href={links?.demo}
                    external
                    variant="secondary"
                    icon={<ExternalLink className="h-4 w-4" />}
                  >
                    Live Demo
                  </Button>
                )}
                {links?.docs?.trim() && (
                  <Button
                    href={links.docs}
                    external
                    variant="outline"
                    icon={<FileText className="h-4 w-4" />}
                  >
                    Docs
                  </Button>
                )}
                {!hasExternalDemo && hasLocalDemo && (
                  <Button
                    variant="secondary"
                    icon={<Play className="h-4 w-4" />}
                    onClick={scrollToDemoSection}
                  >
                    Demo
                  </Button>
                )}
              </div>
            )}

            {project.techStackFlat.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {project.techStackFlat.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            )}

            {(project.resolvedMedia.hero || project.resolvedMedia.cover) && (
              <div className="mt-10 overflow-hidden rounded-2xl border border-white/8">
                <ProjectImage
                  src={project.resolvedMedia.hero ?? project.resolvedMedia.cover}
                  alt={`${project.title} hero`}
                  className="aspect-[21/9] w-full object-cover object-top"
                  placeholderHint={`横幅：public/projects/${project.slug}/hero.png`}
                />
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 md:px-6 space-y-20 py-16">
        {summary.solution?.trim() && (
          <section>
            <SectionHeader label="Solution" title="解决方案" />
            <p className="max-w-3xl text-zinc-500 leading-relaxed">
              {summary.solution}
            </p>
          </section>
        )}

        {(project.highlights?.length ?? 0) > 0 && (
          <section>
            <SectionHeader label="Highlights" title="核心能力" />
            <ul className="flex flex-wrap gap-2">
              {project.highlights!.map((h) => (
                <li key={h}>
                  <Badge variant="accent">{h}</Badge>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(project.features?.length ?? 0) > 0 && (
          <section>
            <SectionHeader label="Features" title="功能特性" />
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.features!.map((f) => (
                <li
                  key={f}
                  className="flex gap-2 rounded-lg border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-zinc-400"
                >
                  <span className="text-indigo-400">→</span>
                  {f}
                </li>
              ))}
            </ul>
          </section>
        )}

        <ProjectRoleSection project={project} />

        <ProjectSections
          project={project}
          sections={project.sections ?? []}
        />

        {showRuntimeExtras && <ProjectRuntimeSection project={project} />}

        {(project.metrics?.length ?? 0) > 0 && (
          <section>
            <SectionHeader label="Performance" title="Performance Metrics" />
            <PerformanceMetrics metrics={project.metrics!} />
          </section>
        )}

        {project.resolvedMedia.screenshots.length > 0 && (
          <section>
            <SectionHeader
              label="Screenshots"
              title="产品截图"
              description={`截图目录：public/projects/${project.slug}/screenshots/`}
            />
            <ProjectScreenshots project={project} />
          </section>
        )}

        {(project.demo?.available ||
          project.media?.demo?.trim() ||
          videoUrl ||
          coverUrl) && (
          <section id={DEMO_SECTION_ID} className="scroll-mt-24">
            <SectionHeader label="Demo" title="Runtime Demo" />
            {project.demo?.commands && project.demo.commands.length > 0 && (
              <pre className="mb-4 overflow-x-auto rounded-lg border border-white/8 bg-black/40 p-4 font-mono text-xs text-zinc-500">
                {project.demo.commands.join('\n')}
              </pre>
            )}
            {project.demo?.scenarios && project.demo.scenarios.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {project.demo.scenarios.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            )}
            <ProjectDemoOrVideo project={project} />
          </section>
        )}

        {bullets.length > 0 && (
          <section>
            <SectionHeader label="Resume" title="简历表述" />
            <ul className="space-y-3">
              {bullets.map((b) => (
                <li
                  key={b}
                  className="flex gap-2 text-sm text-zinc-500 leading-relaxed"
                >
                  <span className="text-indigo-400 shrink-0">▸</span>
                  {b}
                </li>
              ))}
            </ul>
          </section>
        )}

        <ProjectInterviewSection project={project} />

        {(project.tags?.length ?? 0) > 0 && (
          <section>
            <SectionHeader label="Tags" title="标签" />
            <div className="flex flex-wrap gap-2">
              {project.tags!.map((t) => (
                <span key={t} className="font-mono text-xs text-zinc-600">
                  #{t}
                </span>
              ))}
            </div>
          </section>
        )}

        <div className="flex justify-center pt-4">
          <Link
            to="/projects"
            className="font-mono text-sm text-zinc-500 hover:text-indigo-400 transition-colors"
          >
            ← Back to all projects
          </Link>
        </div>
      </div>
    </div>
  )
}
