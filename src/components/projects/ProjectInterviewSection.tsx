import type { LoadedProject } from '@/types/project'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { GlassPanel } from '@/components/ui/GlassPanel'

export function ProjectInterviewSection({ project }: { project: LoadedProject }) {
  const interview = project.interview
  if (!interview) return null

  const hasPitch = interview.pitchZh?.trim() || interview.pitchEn?.trim()
  const hasQa = (interview.qa?.length ?? 0) > 0
  if (!hasPitch && !hasQa) return null

  return (
    <section>
      <SectionHeader label="Interview" title="面试 / 自述" />
      <div className="space-y-4">
        {interview.pitchZh?.trim() && (
          <GlassPanel className="p-5">
            <p className="mb-2 font-mono text-xs text-zinc-600">30 秒介绍（中文）</p>
            <p className="text-sm text-zinc-400 leading-relaxed">{interview.pitchZh}</p>
          </GlassPanel>
        )}
        {interview.pitchEn?.trim() && (
          <GlassPanel className="p-5">
            <p className="mb-2 font-mono text-xs text-zinc-600">Elevator pitch (EN)</p>
            <p className="text-sm text-zinc-400 leading-relaxed">{interview.pitchEn}</p>
          </GlassPanel>
        )}
        {hasQa &&
          interview.qa!.map((item) => (
            <GlassPanel key={item.q} className="p-5">
              <p className="font-medium text-zinc-300">Q: {item.q}</p>
              <p className="mt-2 text-sm text-zinc-500">A: {item.a}</p>
            </GlassPanel>
          ))}
      </div>
    </section>
  )
}
