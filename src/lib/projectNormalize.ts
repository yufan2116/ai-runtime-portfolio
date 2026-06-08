import { PROJECT_SCHEMA_VERSION } from '@/types/project'
import type {
  ProjectArchitectureContent,
  ProjectMetadata,
  ProjectSection,
  ProjectSummary,
  ProjectTechStack,
} from '@/types/project'

function isV1Raw(data: Record<string, unknown>): boolean {
  return data.schemaVersion === '1.0' || Boolean(data.summary)
}

function legacySummary(data: Record<string, unknown>): ProjectSummary {
  return {
    oneLine: String(data.oneLine ?? ''),
    short: String(data.description ?? data.oneLine ?? ''),
    problem: String(data.problem ?? ''),
    solution: String(data.solution ?? ''),
  }
}

function legacySections(data: Record<string, unknown>): ProjectSection[] {
  const sections: ProjectSection[] = []

  if (typeof data.description === 'string' && data.description.trim()) {
    sections.push({
      id: 'background',
      title: '项目背景',
      type: 'text',
      content: data.description,
    })
  }

  const arch = data.architecture as ProjectArchitectureContent | undefined
  if (arch && (arch.overview || arch.modules?.length || arch.image)) {
    sections.push({
      id: 'architecture',
      title: '系统架构',
      type: 'architecture',
      content: {
        overview: arch.overview ?? '',
        image: arch.image ?? 'architecture.png',
        modules: arch.modules ?? [],
      },
    })
  }

  const highlights = data.highlights
  if (Array.isArray(highlights) && highlights.length > 0) {
    sections.push({
      id: 'technical-highlights',
      title: '技术亮点',
      type: 'features',
      content: highlights.filter((h): h is string => typeof h === 'string'),
    })
  }

  return sections
}

function normalizeSummary(raw: Record<string, unknown>): ProjectSummary {
  const s = raw.summary as ProjectSummary | undefined
  if (s && typeof s === 'object') {
    return {
      oneLine: String(s.oneLine ?? ''),
      short: String(s.short ?? ''),
      problem: String(s.problem ?? ''),
      solution: String(s.solution ?? ''),
    }
  }
  return legacySummary(raw)
}

function normalizeSections(raw: Record<string, unknown>): ProjectSection[] {
  if (Array.isArray(raw.sections)) {
    return raw.sections as ProjectSection[]
  }
  return legacySections(raw)
}

function normalizeRole(raw: Record<string, unknown>) {
  const role = raw.role
  if (!role || typeof role !== 'object') return undefined
  const r = role as Record<string, unknown>
  return {
    title: String(r.title ?? ''),
    responsibilities: Array.isArray(r.responsibilities)
      ? r.responsibilities.filter((x): x is string => typeof x === 'string')
      : [],
    contributions: Array.isArray(r.contributions)
      ? r.contributions.filter((x): x is string => typeof x === 'string')
      : [],
  }
}

function normalizeInterview(raw: Record<string, unknown>) {
  const interview = raw.interview
  if (!interview || typeof interview !== 'object') return undefined
  const i = interview as Record<string, unknown>
  return {
    pitchZh: typeof i.pitchZh === 'string' ? i.pitchZh : '',
    pitchEn: typeof i.pitchEn === 'string' ? i.pitchEn : '',
    qa: Array.isArray(i.qa) ? i.qa : [],
  }
}

export function getArchitectureFromProject(
  project: ProjectMetadata,
): ProjectArchitectureContent | undefined {
  const section = project.sections?.find((s) => s.type === 'architecture')
  if (section?.type === 'architecture') return section.content
  return undefined
}

export function normalizeProjectMetadata(
  slug: string,
  raw: unknown,
): { project?: ProjectMetadata; error?: string } {
  if (!raw || typeof raw !== 'object') {
    return { error: 'project.json 不是有效 JSON 对象' }
  }

  const data = raw as Record<string, unknown>
  const title = data.title
  const id = (data.id as string) ?? slug
  // 文件夹名即 URL 与静态资源路径的唯一 slug
  const fileSlug = slug

  if (typeof title !== 'string' || !title.trim()) {
    return { error: '缺少必填字段 title' }
  }

  const summary = isV1Raw(data) ? normalizeSummary(data) : legacySummary(data)

  if (!summary.short && !summary.oneLine) {
    return { error: '缺少 summary.short 或 summary.oneLine' }
  }

  const project: ProjectMetadata = {
    schemaVersion: PROJECT_SCHEMA_VERSION,
    id,
    slug: fileSlug,
    title,
    subtitle: String(data.subtitle ?? ''),
    category: typeof data.category === 'string' ? data.category : undefined,
    status: typeof data.status === 'string' ? data.status : undefined,
    featured: Boolean(data.featured),
    priority: typeof data.priority === 'number' ? data.priority : 10,
    summary,
    role: normalizeRole(data),
    techStack: (data.techStack as ProjectTechStack) ?? {},
    highlights: Array.isArray(data.highlights)
      ? data.highlights.filter((h): h is string => typeof h === 'string')
      : [],
    features: Array.isArray(data.features)
      ? data.features.filter((f): f is string => typeof f === 'string')
      : [],
    sections: normalizeSections(data),
    metrics: Array.isArray(data.metrics) ? data.metrics : [],
    media: (data.media as ProjectMetadata['media']) ?? {},
    demo: (data.demo as ProjectMetadata['demo']) ?? { available: false },
    links: (data.links as ProjectMetadata['links']) ?? {},
    resumeBullets: (data.resumeBullets as ProjectMetadata['resumeBullets']) ?? {
      zh: [],
      en: [],
    },
    interview: normalizeInterview(data),
    tags: Array.isArray(data.tags)
      ? data.tags.filter((t): t is string => typeof t === 'string')
      : [],
    targetRoles: Array.isArray(data.targetRoles)
      ? data.targetRoles.filter((t): t is string => typeof t === 'string')
      : [],
    runtime: data.runtime as ProjectMetadata['runtime'],
  }

  return { project }
}
