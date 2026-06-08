import { motion } from 'framer-motion'
import type { LoadedProject } from '@/types/project'
import { ProjectImage } from './ProjectImage'

interface ProjectScreenshotsProps {
  project: LoadedProject
}

export function ProjectScreenshots({ project }: ProjectScreenshotsProps) {
  const shots = project.resolvedMedia.screenshots
  if (shots.length === 0) return null

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {shots.map((shot, i) => (
        <motion.figure
          key={shot.file}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06 }}
          className="overflow-hidden rounded-xl border border-white/8 bg-black/30"
        >
          <ProjectImage
            src={shot.url}
            alt={shot.title}
            className="aspect-video w-full object-cover object-top"
            placeholderHint={`截图：public/projects/${project.slug}/${shot.file}`}
          />
          <figcaption className="border-t border-white/5 px-4 py-3">
            <p className="text-sm font-medium text-zinc-300">{shot.title}</p>
            {shot.description && (
              <p className="mt-1 text-xs text-zinc-500">{shot.description}</p>
            )}
          </figcaption>
        </motion.figure>
      ))}
    </div>
  )
}
