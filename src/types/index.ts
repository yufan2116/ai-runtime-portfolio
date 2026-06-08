export type {
  LoadedProject,
  ProjectMetadata,
  ProjectSummary,
  ProjectRole,
  ProjectMetric,
  ProjectMedia,
  ProjectScreenshot,
  ProjectArchitectureContent,
  ProjectModule,
  ProjectDemo,
  ProjectLinks,
  ResumeBullets,
  ProjectTechStack,
  ProjectRuntimeExtension,
  ProjectSection,
  ProjectInterview,
  ProjectChallengeItem,
} from './project'

export interface Education {
  school: string
  degree: string
  period: string
  details?: string
}

export interface Experience {
  company: string
  role: string
  period: string
  bullets: string[]
}

export interface SkillCategory {
  name: string
  skills: string[]
}

export interface ContactLink {
  id: string
  label: string
  value: string
  href: string
  icon: 'github' | 'email' | 'resume'
}
