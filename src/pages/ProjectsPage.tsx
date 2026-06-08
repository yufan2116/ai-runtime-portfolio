import { SectionHeader } from '@/components/ui/SectionHeader'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { ProjectLoadErrorCard } from '@/components/projects/ProjectLoadErrorCard'
import { useProjects } from '@/context/ProjectsContext'
import { useLanguage } from '@/i18n/LanguageContext'

export function ProjectsPage() {
  const { projects, errors, indexError, loading } = useProjects()
  const { lang } = useLanguage()

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
      <SectionHeader
        label={lang === 'en' ? 'Projects' : '项目'}
        title={lang === 'en' ? 'Product-Grade Systems' : '产品级系统'}
        description={
          lang === 'en'
            ? 'Create a folder under public/projects/ with a project.json to auto-list it.'
            : '在 public/projects/ 下新建含 project.json 的文件夹即可自动展示。'
        }
      />

      {loading && (
        <p className="font-mono text-sm text-zinc-600">
          {lang === 'en' ? 'Loading project index…' : '加载项目清单…'}
        </p>
      )}

      {indexError && (
        <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 font-mono text-sm text-red-300">
          {indexError}
        </div>
      )}

      {errors.length > 0 && (
        <div className="mb-8 grid gap-4">
          {errors.map((err) => (
            <ProjectLoadErrorCard key={err.slug} error={err} />
          ))}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {!loading && projects.length === 0 && !indexError && (
        <p className="font-mono text-sm text-zinc-600">
          {lang === 'en'
            ? 'No projects yet. Add a folder under public/projects/ with a project.json.'
            : '暂无项目。请在 public/projects/ 下添加含 project.json 的项目文件夹。'}
        </p>
      )}
    </div>
  )
}
