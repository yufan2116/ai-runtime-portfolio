export const PROJECT_SCHEMA_VERSION = '1.0'

export interface ProjectSummary {
  oneLine: string
  short: string
  problem: string
  solution: string
}

export interface ProjectRole {
  title: string
  responsibilities: string[]
  contributions: string[]
}

export interface ProjectMetric {
  label: string
  value: string
  description?: string
  trend?: 'optimal' | 'neutral' | 'warning'
}

export interface ProjectModule {
  name: string
  description: string
}

export interface ProjectArchitectureContent {
  overview?: string
  image?: string
  modules?: ProjectModule[]
}

export interface ProjectChallengeItem {
  title: string
  problem: string
  solution: string
}

export interface ProjectScreenshot {
  title: string
  description?: string
  file: string
}

export interface ProjectMedia {
  cover?: string
  hero?: string
  demo?: string
  video?: string
  screenshots?: ProjectScreenshot[]
}

export interface ResolvedScreenshot extends ProjectScreenshot {
  url: string
}

export interface ResolvedMedia {
  cover?: string
  hero?: string
  demo?: string
  video?: string
  architecture?: string
  screenshots: ResolvedScreenshot[]
}

export interface ProjectTechStack {
  frontend?: string[]
  backend?: string[]
  ai?: string[]
  database?: string[]
  infra?: string[]
  tools?: string[]
  [key: string]: string[] | undefined
}

export interface ProjectDemo {
  available?: boolean
  mode?: string
  commands?: string[]
  scenarios?: string[]
}

export interface ProjectLinks {
  github?: string
  demo?: string
  docs?: string
  video?: string
}

export interface ResumeBullets {
  zh?: string[]
  en?: string[]
}

export interface ProjectInterviewQA {
  q: string
  a: string
}

export interface ProjectInterview {
  pitchZh?: string
  pitchEn?: string
  qa?: ProjectInterviewQA[]
}

export interface ProjectTextSection {
  id: string
  title: string
  type: 'text'
  content: string
}

export interface ProjectArchitectureSection {
  id: string
  title: string
  type: 'architecture'
  content: ProjectArchitectureContent
}

export interface ProjectFeaturesSection {
  id: string
  title: string
  type: 'features'
  content: string[]
}

export interface ProjectChallengesSection {
  id: string
  title: string
  type: 'challenges'
  content: ProjectChallengeItem[]
}

export interface ProjectGalleryItem {
  title: string
  description?: string
  file: string
}

export interface ProjectGallerySection {
  id: string
  title: string
  type: 'gallery'
  content: ProjectGalleryItem[]
}

export type ProjectSection =
  | ProjectTextSection
  | ProjectArchitectureSection
  | ProjectFeaturesSection
  | ProjectChallengesSection
  | ProjectGallerySection

export type ProjectSectionType = ProjectSection['type']

export interface ProjectStateDefinition {
  state: string
  label: string
  description: string
  transitions?: string
}

export interface ProjectTimelineEvent {
  id: string
  time: string
  type: 'status' | 'tool' | 'artifact' | 'thinking' | 'action'
  label: string
  detail?: string
  status?: 'running' | 'done' | 'pending'
}

export interface ProjectRecoveryFeature {
  id: string
  title: string
  description: string
  icon: string
}

/** 可选：AI Runtime 类项目增强展示 */
export interface ProjectRuntimeExtension {
  stateMachine?: ProjectStateDefinition[]
  timeline?: ProjectTimelineEvent[]
  recovery?: ProjectRecoveryFeature[]
}

export interface ProjectMetadata {
  schemaVersion: string
  id: string
  slug: string
  title: string
  subtitle: string
  category?: string
  status?: string
  featured?: boolean
  priority?: number

  summary: ProjectSummary
  role?: ProjectRole
  techStack?: ProjectTechStack
  highlights?: string[]
  features?: string[]
  sections?: ProjectSection[]
  metrics?: ProjectMetric[]
  media?: ProjectMedia
  demo?: ProjectDemo
  links?: ProjectLinks
  resumeBullets?: ResumeBullets
  interview?: ProjectInterview
  tags?: string[]
  targetRoles?: string[]
  runtime?: ProjectRuntimeExtension
}

export interface LoadedProject extends ProjectMetadata {
  resolvedMedia: ResolvedMedia
  techStackFlat: string[]
}

export interface ProjectIndexFile {
  projects: string[]
}

export interface ProjectLoadError {
  slug: string
  message: string
}

export interface LoadAllProjectsResult {
  projects: LoadedProject[]
  errors: ProjectLoadError[]
  indexError?: string
}
