import { featuredProjectSlug, selectedProjectSlugs } from '@/data/home'
import type { LoadedProject } from '@/types/project'

const EXCLUDED_FROM_SELECTED = new Set(['fake-demo', featuredProjectSlug])

export function getHomeFeaturedProject(
  projects: LoadedProject[],
): LoadedProject | undefined {
  return (
    projects.find((p) => p.slug === featuredProjectSlug) ??
    projects.find((p) => p.featured) ??
    projects[0]
  )
}

export function getSelectedHomeProjects(
  projects: LoadedProject[],
  limit = 4,
): LoadedProject[] {
  const bySlug = new Map(projects.map((p) => [p.slug, p]))
  const ordered: LoadedProject[] = []

  for (const slug of selectedProjectSlugs) {
    const p = bySlug.get(slug)
    if (p && !EXCLUDED_FROM_SELECTED.has(slug)) ordered.push(p)
    if (ordered.length >= limit) return ordered
  }

  for (const p of projects) {
    if (ordered.length >= limit) break
    if (EXCLUDED_FROM_SELECTED.has(p.slug)) continue
    if (ordered.some((x) => x.slug === p.slug)) continue
    ordered.push(p)
  }

  return ordered
}

export function getFeaturedPreviewCandidates(project: LoadedProject): string[] {
  const urls = [
    project.resolvedMedia.hero,
    project.resolvedMedia.cover,
    ...project.resolvedMedia.screenshots.map((s) => s.url),
    project.resolvedMedia.demo,
  ].filter((url): url is string => Boolean(url?.trim()))

  return [...new Set(urls)]
}

export function getFeaturedPreviewUrl(project: LoadedProject): string | undefined {
  return getFeaturedPreviewCandidates(project)[0]
}
