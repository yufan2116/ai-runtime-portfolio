import {
  PROJECT_INDEX_PATH,
  projectAssetPath,
  projectJsonPath,
} from '@/lib/projectAssets'
import { normalizeProjectMetadata, getArchitectureFromProject } from '@/lib/projectNormalize'
import type {
  LoadAllProjectsResult,
  LoadedProject,
  ProjectIndexFile,
  ProjectLoadError,
  ProjectMedia,
  ProjectMetadata,
  ProjectTechStack,
  ResolvedMedia,
  ResolvedScreenshot,
} from '@/types/project'

function resolveFileUrl(slug: string, file?: string): string | undefined {
  if (!file?.trim()) return undefined
  return projectAssetPath(slug, file)
}

export function resolveProjectMedia(
  slug: string,
  media: ProjectMedia | undefined,
  architectureImage?: string,
): ResolvedMedia {
  const screenshots: ResolvedScreenshot[] =
    media?.screenshots?.map((shot) => ({
      ...shot,
      url: projectAssetPath(slug, shot.file),
    })) ?? []

  return {
    cover: resolveFileUrl(slug, media?.cover),
    hero: resolveFileUrl(slug, media?.hero),
    demo: resolveFileUrl(slug, media?.demo),
    video: resolveFileUrl(slug, media?.video),
    architecture: resolveFileUrl(slug, architectureImage),
    screenshots,
  }
}

export function getProjectVideoUrl(
  project: LoadedProject,
): string | undefined {
  const local = project.resolvedMedia.video?.trim()
  const external = project.links?.video?.trim()
  return local || external || undefined
}

export function getProjectCoverUrl(
  project: LoadedProject,
): string | undefined {
  return project.resolvedMedia.cover ?? project.resolvedMedia.hero
}

export function flattenTechStack(
  techStack: ProjectTechStack | undefined,
): string[] {
  if (!techStack) return []
  return Object.values(techStack).flatMap((items) => items ?? [])
}

export function enrichProject(project: ProjectMetadata): LoadedProject {
  const slug = project.slug
  const arch = getArchitectureFromProject(project)
  return {
    ...project,
    resolvedMedia: resolveProjectMedia(slug, project.media, arch?.image),
    techStackFlat: flattenTechStack(project.techStack),
  }
}

export function sortProjects(projects: LoadedProject[]): LoadedProject[] {
  return [...projects].sort((a, b) => {
    const af = a.featured ? 1 : 0
    const bf = b.featured ? 1 : 0
    if (af !== bf) return bf - af
    return (a.priority ?? 999) - (b.priority ?? 999)
  })
}

export async function loadProjectIndex(): Promise<{
  slugs: string[]
  error?: string
}> {
  try {
    const res = await fetch(PROJECT_INDEX_PATH)
    if (!res.ok) {
      return {
        slugs: [],
        error: `无法加载项目清单 (${res.status}): ${PROJECT_INDEX_PATH}`,
      }
    }
    const data = (await res.json()) as ProjectIndexFile
    if (!Array.isArray(data.projects)) {
      return { slugs: [], error: 'index.json 缺少 projects 数组' }
    }
    return { slugs: data.projects.filter((s) => typeof s === 'string') }
  } catch (e) {
    return {
      slugs: [],
      error: e instanceof Error ? e.message : '加载 index.json 失败',
    }
  }
}

export async function loadProjectBySlug(
  slug: string,
): Promise<{ project?: LoadedProject; error?: string }> {
  try {
    const res = await fetch(projectJsonPath(slug))
    if (!res.ok) {
      return {
        error: `无法加载 project.json (${res.status}): /projects/${slug}/`,
      }
    }
    const raw: unknown = await res.json()
    const parsed = normalizeProjectMetadata(slug, raw)
    if (parsed.error || !parsed.project) {
      return { error: parsed.error ?? '解析 project.json 失败' }
    }
    return { project: enrichProject(parsed.project) }
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : `加载项目 ${slug} 失败`,
    }
  }
}

export async function loadAllProjects(): Promise<LoadAllProjectsResult> {
  const { slugs, error: indexError } = await loadProjectIndex()
  if (slugs.length === 0) {
    return { projects: [], errors: [], indexError }
  }

  const results = await Promise.all(
    slugs.map(async (slug) => {
      const result = await loadProjectBySlug(slug)
      return { slug, ...result }
    }),
  )

  const projects: LoadedProject[] = []
  const errors: ProjectLoadError[] = []

  for (const r of results) {
    if (r.project) {
      projects.push(r.project)
    } else {
      errors.push({
        slug: r.slug,
        message: r.error ?? '未知错误',
      })
    }
  }

  return {
    projects: sortProjects(projects),
    errors,
    indexError,
  }
}
