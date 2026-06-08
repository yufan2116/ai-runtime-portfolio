import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { loadAllProjects } from '@/lib/projectLoader'
import type {
  LoadedProject,
  ProjectLoadError,
} from '@/types/project'

interface ProjectsContextValue {
  projects: LoadedProject[]
  errors: ProjectLoadError[]
  indexError?: string
  loading: boolean
  reload: () => Promise<void>
  getBySlug: (slug: string) => LoadedProject | undefined
  featuredProject: LoadedProject | undefined
}

const ProjectsContext = createContext<ProjectsContextValue | null>(null)

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<LoadedProject[]>([])
  const [errors, setErrors] = useState<ProjectLoadError[]>([])
  const [indexError, setIndexError] = useState<string | undefined>()
  const [loading, setLoading] = useState(true)

  const reload = useCallback(async () => {
    setLoading(true)
    const result = await loadAllProjects()
    setProjects(result.projects)
    setErrors(result.errors)
    setIndexError(result.indexError)
    setLoading(false)
  }, [])

  useEffect(() => {
    void reload()
  }, [reload])

  const getBySlug = useCallback(
    (slug: string) => projects.find((p) => p.slug === slug),
    [projects],
  )

  const featuredProject = useMemo(
    () => projects.find((p) => p.featured) ?? projects[0],
    [projects],
  )

  const value = useMemo(
    () => ({
      projects,
      errors,
      indexError,
      loading,
      reload,
      getBySlug,
      featuredProject,
    }),
    [projects, errors, indexError, loading, reload, getBySlug, featuredProject],
  )

  return (
    <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>
  )
}

export function useProjects() {
  const ctx = useContext(ProjectsContext)
  if (!ctx) {
    throw new Error('useProjects must be used within ProjectsProvider')
  }
  return ctx
}
