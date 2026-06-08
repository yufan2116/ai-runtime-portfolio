import type { LoadedProject } from '@/types/project'

export function getOneLine(project: LoadedProject): string {
  return project.summary.oneLine || project.summary.short
}

export function getCardDescription(project: LoadedProject): string {
  return project.summary.oneLine || project.summary.short
}

export function getHeroLead(project: LoadedProject): string {
  return project.summary.problem || project.summary.oneLine
}
