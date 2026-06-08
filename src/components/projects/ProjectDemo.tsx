import { useState } from 'react'
import { Play } from 'lucide-react'
import type { LoadedProject } from '@/types/project'
import { projectAssetPath } from '@/lib/projectAssets'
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
    return (
      <div className="glass-panel aspect-video flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-white/10">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-500/20 border border-indigo-500/30">
          <Play className="h-8 w-8 text-indigo-400 ml-1" />
        </div>
        <p className="font-mono text-sm text-zinc-600">Demo 截图 / 录屏</p>
        <p className="max-w-md px-4 text-center text-xs text-zinc-700">
          放入 <code className="text-indigo-400/80">public/projects/{project.slug}/demo.gif</code>{' '}
          或 demo.png
        </p>
      </div>
    )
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
  const src = project.resolvedMedia.video
  if (!src) return null

  return (
    <div className="glass-panel overflow-hidden rounded-2xl border border-white/8">
      <video
        src={src}
        controls
        className="aspect-video w-full bg-black/50"
        preload="metadata"
      >
        <track kind="captions" />
      </video>
    </div>
  )
}

export function ProjectDemoOrVideo({ project }: ProjectDemoProps) {
  if (project.resolvedMedia.video) {
    return <ProjectVideo project={project} />
  }
  if (project.media?.demo || project.demo?.available) {
    return <ProjectDemo project={project} />
  }
  return null
}
