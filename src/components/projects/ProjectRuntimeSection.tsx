import { SectionHeader } from '@/components/ui/SectionHeader'
import { StateMachine } from '@/components/sandbox/StateMachine'
import { RuntimeTimeline } from '@/components/sandbox/RuntimeTimeline'
import { RecoveryFeatures } from '@/components/sandbox/RecoveryFeatures'
import type { LoadedProject } from '@/types/project'

/** AI Runtime 类项目的增强模块（数据来自 project.json → runtime） */
export function ProjectRuntimeSection({ project }: { project: LoadedProject }) {
  const runtime = project.runtime
  if (!runtime) return null

  const hasStates = (runtime.stateMachine?.length ?? 0) > 0
  const hasTimeline = (runtime.timeline?.length ?? 0) > 0
  const hasRecovery = (runtime.recovery?.length ?? 0) > 0

  if (!hasStates && !hasTimeline && !hasRecovery) return null

  return (
    <>
      {hasStates && (
        <section>
          <SectionHeader
            label="Runtime"
            title="Runtime State Machine"
            description="显式状态覆盖 Agent 完整生命周期，消除隐式轮询带来的不同步。"
          />
          <StateMachine states={runtime.stateMachine!} />
        </section>
      )}

      {hasTimeline && (
        <section>
          <SectionHeader
            label="Observability"
            title="Runtime Timeline"
            description="实时展示 Planner、Tool Calls 与 Artifact 写入阶段。"
          />
          <RuntimeTimeline events={runtime.timeline!} />
        </section>
      )}

      {hasRecovery && (
        <section>
          <SectionHeader
            label="Recovery"
            title="Recovery Features"
            description="Cancel、Retry、Resume、Watchdog 与 Checkpoint 构成完整恢复矩阵。"
          />
          <RecoveryFeatures features={runtime.recovery!} />
        </section>
      )}
    </>
  )
}

export function isRuntimeProject(project: LoadedProject): boolean {
  return (
    project.slug === 'ai-sandbox-os' ||
    project.category?.toLowerCase().includes('runtime') ||
    project.tags?.some((t) => /runtime|agent/i.test(t)) ||
    Boolean(project.runtime)
  )
}
