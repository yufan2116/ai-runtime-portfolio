import type { LoadedProject } from '@/types/project'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { GlassPanel } from '@/components/ui/GlassPanel'

export function ProjectRoleSection({ project }: { project: LoadedProject }) {
  const role = project.role
  if (!role) return null

  const hasContent =
    role.title?.trim() ||
    (role.responsibilities?.length ?? 0) > 0 ||
    (role.contributions?.length ?? 0) > 0

  if (!hasContent) return null

  return (
    <section>
      <SectionHeader label="Role" title="我的角色" />
      <GlassPanel className="p-5 space-y-4">
        {role.title?.trim() && (
          <p className="font-mono text-sm text-indigo-300">{role.title}</p>
        )}
        {role.responsibilities.length > 0 && (
          <div>
            <p className="mb-2 font-mono text-xs text-zinc-600">Responsibilities</p>
            <ul className="space-y-2">
              {role.responsibilities.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-zinc-500">
                  <span className="text-indigo-400">▸</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
        {role.contributions.length > 0 && (
          <div>
            <p className="mb-2 font-mono text-xs text-zinc-600">Contributions</p>
            <ul className="space-y-2">
              {role.contributions.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-zinc-500">
                  <span className="text-indigo-400">▸</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </GlassPanel>
    </section>
  )
}
