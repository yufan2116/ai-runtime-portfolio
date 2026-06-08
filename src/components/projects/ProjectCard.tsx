import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Star } from 'lucide-react'
import type { LoadedProject } from '@/types/project'
import { getCardDescription } from '@/lib/projectSummary'
import { Badge } from '@/components/ui/Badge'
import { ProjectCover } from './ProjectCover'

interface ProjectCardProps {
  project: LoadedProject
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className={`group relative ${project.featured ? 'md:col-span-2' : ''}`}
    >
      <Link
        to={`/projects/${project.slug}`}
        className={`glass-panel block h-full overflow-hidden rounded-2xl transition-all duration-300 hover:border-indigo-500/30 ${
          project.featured
            ? 'bg-gradient-to-br from-indigo-500/10 via-transparent to-violet-500/5'
            : ''
        }`}
      >
        <ProjectCover
          project={project}
          aspect={project.featured ? 'wide' : 'card'}
          className="rounded-none border-0 border-b border-white/8"
        />

        <div className="p-6">
          {project.featured && (
            <div className="mb-4 flex items-center gap-2">
              <Star className="h-4 w-4 text-amber-400 fill-amber-400/30" />
              <span className="font-mono text-xs text-amber-400/90">
                Featured · {project.category ?? 'Project'}
              </span>
            </div>
          )}

          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-zinc-100 group-hover:text-indigo-300 transition-colors">
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-sm text-indigo-400/80">
                {project.subtitle}
              </p>
            </div>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-600 group-hover:text-indigo-400 transition-colors" />
          </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-500 line-clamp-3">
          {getCardDescription(project)}
        </p>

          {(project.highlights?.length ?? 0) > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.highlights!.slice(0, 4).map((h) => (
                <li key={h}>
                  <Badge variant={project.featured ? 'accent' : 'default'}>
                    {h}
                  </Badge>
                </li>
              ))}
            </ul>
          )}

          {project.techStackFlat.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/5 pt-4">
              {project.techStackFlat.slice(0, 5).map((tech) => (
                <span key={tech} className="font-mono text-[10px] text-zinc-600">
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.article>
  )
}
