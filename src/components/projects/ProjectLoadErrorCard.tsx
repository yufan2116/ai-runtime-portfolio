import { AlertCircle } from 'lucide-react'
import type { ProjectLoadError } from '@/types/project'

export function ProjectLoadErrorCard({ error }: { error: ProjectLoadError }) {
  return (
    <article className="glass-panel rounded-2xl border border-red-500/20 p-6">
      <div className="flex items-start gap-3">
        <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
        <div>
          <h3 className="font-mono text-sm text-red-300">{error.slug}</h3>
          <p className="mt-2 text-sm text-zinc-500">{error.message}</p>
          <p className="mt-2 font-mono text-[10px] text-zinc-600">
            检查 public/projects/{error.slug}/project.json
          </p>
        </div>
      </div>
    </article>
  )
}
