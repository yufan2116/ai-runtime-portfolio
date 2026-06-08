import { useState } from 'react'
import { Play } from 'lucide-react'
import type { LoadedProject } from '@/types/project'
import { projectAssetPath } from '@/lib/projectAssets'
import {
  getProjectCoverUrl,
  getProjectVideoUrl,
} from '@/lib/projectLoader'
import { ProjectImage } from './ProjectImage'

interface ProjectDemoProps {
  project: LoadedProject
}

function demoCandidates(project: LoadedProject): string[] {
  const configured = project.media?.demo
  const defaults = ['demo.gif', 'demo.png', 'demo.webp']
  const list = configured ? [configured, ...defaults] : defaults
  return [...new Set(list)]
}

export function ProjectDemo({ project }: ProjectDemoProps) {
  const candidates = demoCandidates(project)
  const [index, setIndex] = useState(0)
  const [failed, setFailed] = useState(false)
  const filename = candidates[index]
  const src = projectAssetPath(project.slug, filename)

  if (failed || index >= candidates.length) {
    return <ProjectCoverPreview project={project} />
  }

  return (
    <div className="glass-panel overflow-hidden rounded-2xl border border-white/8">
      <div className="relative aspect-video bg-black/50">
        <img
          src={src}
          alt={`${project.title} demo`}
          className="h-full w-full object-contain"
          onError={() => {
            if (index + 1 < candidates.length) setIndex(index + 1)
            else setFailed(true)
          }}
        />
      </div>
    </div>
  )
}

export function ProjectVideo({ project }: ProjectDemoProps) {
  const src = getProjectVideoUrl(project)
  const [failed, setFailed] = useState(false)

  if (!src || failed) return <ProjectCoverPreview project={project} />

  return (
    <div className="glass-panel overflow-hidden rounded-2xl border border-white/8">
      <video
        src={src}
        controls
        className="aspect-video w-full bg-black/50"
        preload="metadata"
        onError={() => setFailed(true)}
      >
        <track kind="captions" />
      </video>
    </div>
  )
}

export function ProjectCoverPreview({ project }: ProjectDemoProps) {
  const src = getProjectCoverUrl(project)

  if (!src) {
    return (
      <div className="glass-panel aspect-video flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-white/10">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-500/20 border border-indigo-500/30">
          <Play className="h-8 w-8 text-indigo-400 ml-1" />
        </div>
        <p className="font-mono text-sm text-zinc-600">Demo 截图 / 录屏</p>
        <p className="max-w-md px-4 text-center text-xs text-zinc-700">
          放入 <code className="text-indigo-400/80">public/projects/{project.slug}/cover.png</code>{' '}
          或 demo.gif
        </p>
      </div>
    )
  }

  return (
    <div className="glass-panel overflow-hidden rounded-2xl border border-white/8">
      <ProjectImage
        src={src}
        alt={`${project.title} preview`}
        className="aspect-video w-full object-cover object-top"
        placeholderHint={`封面：public/projects/${project.slug}/cover.png`}
      />
    </div>
  )
}

export function ProjectDemoOrVideo({ project }: ProjectDemoProps) {
  if (getProjectVideoUrl(project)) {
    return <ProjectVideo project={project} />
  }
  if (project.media?.demo?.trim()) {
    return <ProjectDemo project={project} />
  }
  return <ProjectCoverPreview project={project} />
}
