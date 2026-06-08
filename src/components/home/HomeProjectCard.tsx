import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { ProjectCover } from '@/components/projects/ProjectCover'
import { getCardDescription } from '@/lib/projectSummary'
import type { LoadedProject } from '@/types/project'

interface HomeProjectCardProps {
  project: LoadedProject
  index: number
}

export function HomeProjectCard({ project, index }: HomeProjectCardProps) {
  const tags = (project.highlights ?? project.tags ?? []).slice(0, 3)

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07 }}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="glass-panel group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:border-indigo-500/30 hover:shadow-[0_0_36px_-14px_rgba(99,102,241,0.35)]"
      >
        <ProjectCover
          project={project}
          aspect="card"
          className="rounded-none border-0 border-b border-white/8"
        />
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-zinc-100 transition-colors group-hover:text-indigo-300">
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-indigo-400/80">
                {project.subtitle}
              </p>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 transition-colors group-hover:text-indigo-400" />
          </div>
          <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-zinc-500">
            {getCardDescription(project)}
          </p>
          {tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <li key={tag}>
                  <Badge>{tag}</Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Link>
    </motion.article>
  )
}
