import { HomeSection } from './HomeSection'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { HomeProjectCard } from './HomeProjectCard'
import type { LoadedProject } from '@/types/project'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

interface SelectedProjectsSectionProps {
  projects: LoadedProject[]
  loading?: boolean
}

export function SelectedProjectsSection({
  projects,
  loading,
}: SelectedProjectsSectionProps) {
  const { lang } = useLanguage()

  if (loading) {
    return (
      <HomeSection>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl bg-white/5" />
          ))}
        </div>
      </HomeSection>
    )
  }

  if (projects.length === 0) return null

  return (
    <HomeSection id="projects" className="py-16 md:py-20">
      <SectionHeader
        label={t(lang, 'home.selected.label')}
        title={t(lang, 'home.selected.title')}
        description={t(lang, 'home.selected.desc')}
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((project, i) => (
          <HomeProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </HomeSection>
  )
}
