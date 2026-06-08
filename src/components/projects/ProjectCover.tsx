import type { LoadedProject } from '@/types/project'
import { ProjectImage } from './ProjectImage'

interface ProjectCoverProps {
  project: LoadedProject
  className?: string
  aspect?: 'video' | 'wide' | 'card'
}

const aspectClass = {
  video: 'aspect-video',
  wide: 'aspect-[21/9]',
  card: 'aspect-[16/10]',
}

export function ProjectCover({
  project,
  className = '',
  aspect = 'card',
}: ProjectCoverProps) {
  const cover = project.resolvedMedia.cover
  const hint = project.media?.cover
    ? `封面：public/projects/${project.slug}/${project.media.cover}`
    : `封面：public/projects/${project.slug}/cover.png`

  return (
    <div
      className={`overflow-hidden rounded-xl border border-white/8 bg-black/40 ${aspectClass[aspect]} ${className}`}
    >
      <ProjectImage
        src={cover}
        alt={`${project.title} cover`}
        className="h-full w-full object-cover object-top"
        placeholderHint={hint}
      />
    </div>
  )
}
