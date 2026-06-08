import { HeroSection } from '@/components/home/HeroSection'
import { EngineeringFocus } from '@/components/home/EngineeringFocus'
import { FeaturedProjectSection } from '@/components/home/FeaturedProjectSection'
import { SelectedProjectsSection } from '@/components/home/SelectedProjectsSection'
import { TechnicalCapabilities } from '@/components/home/TechnicalCapabilities'
import { HomeAboutSection } from '@/components/home/HomeAboutSection'
import { ContactCTA } from '@/components/home/ContactCTA'
import { useProjects } from '@/context/ProjectsContext'
import {
  getHomeFeaturedProject,
  getSelectedHomeProjects,
} from '@/lib/homeProjects'

export function HomePage() {
  const { projects, loading } = useProjects()
  const featured = getHomeFeaturedProject(projects)
  const selected = getSelectedHomeProjects(projects)

  return (
    <>
      <HeroSection />
      <EngineeringFocus />
      <FeaturedProjectSection project={featured} loading={loading} />
      <SelectedProjectsSection projects={selected} loading={loading} />
      <TechnicalCapabilities />
      <HomeAboutSection />
      <ContactCTA />
    </>
  )
}
