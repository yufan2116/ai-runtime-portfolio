import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ArchitectureDiagram } from '@/components/sandbox/ArchitectureDiagram'
import { ProjectImage } from '@/components/projects/ProjectImage'
import { projectAssetPath } from '@/lib/projectAssets'
import type { LoadedProject, ProjectSection } from '@/types/project'

interface ProjectSectionsProps {
  project: LoadedProject
  sections: ProjectSection[]
}

export function ProjectSections({ project, sections }: ProjectSectionsProps) {
  if (sections.length === 0) return null

  return (
    <>
      {sections.map((section) => {
        switch (section.type) {
          case 'text':
            if (!section.content?.trim()) return null
            return (
              <section key={section.id}>
                <SectionHeader title={section.title} />
                <p className="max-w-3xl whitespace-pre-line text-zinc-500 leading-relaxed">
                  {section.content}
                </p>
              </section>
            )

          case 'architecture': {
            const { overview, modules = [] } = section.content
            const imageUrl = section.content.image
              ? project.resolvedMedia.architecture
              : undefined
            if (!overview && modules.length === 0 && !imageUrl) return null
            return (
              <section key={section.id}>
                <SectionHeader
                  label="Architecture"
                  title={section.title}
                  description={overview}
                />
                <ArchitectureDiagram
                  modules={modules}
                  overview={imageUrl ? undefined : overview}
                  imageUrl={imageUrl}
                  imageHint={`架构图：public/projects/${project.slug}/${section.content.image}`}
                />
              </section>
            )
          }

          case 'features':
            if (!section.content?.length) return null
            return (
              <section key={section.id}>
                <SectionHeader title={section.title} />
                <ul className="grid gap-2 sm:grid-cols-2">
                  {section.content.map((item) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="flex gap-2 rounded-lg border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-zinc-400"
                    >
                      <span className="text-indigo-400 shrink-0">→</span>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </section>
            )

          case 'challenges':
            if (!section.content?.length) return null
            return (
              <section key={section.id}>
                <SectionHeader title={section.title} />
                <div className="space-y-4">
                  {section.content.map((item, i) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="glass-panel rounded-xl p-5"
                    >
                      <h4 className="font-medium text-zinc-200">{item.title}</h4>
                      <p className="mt-2 text-sm text-zinc-500">
                        <span className="font-mono text-xs text-red-400/80">
                          问题 ·{' '}
                        </span>
                        {item.problem}
                      </p>
                      <p className="mt-2 text-sm text-zinc-500">
                        <span className="font-mono text-xs text-emerald-400/80">
                          方案 ·{' '}
                        </span>
                        {item.solution}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </section>
            )

          case 'gallery':
            if (!section.content?.length) return null
            return (
              <section key={section.id}>
                <SectionHeader title={section.title} />
                <div className="grid gap-4 sm:grid-cols-2">
                  {section.content.map((item, i) => (
                    <motion.figure
                      key={item.file}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06 }}
                      className="overflow-hidden rounded-xl border border-white/8 bg-black/30"
                    >
                      <ProjectImage
                        src={projectAssetPath(project.slug, item.file)}
                        alt={item.title}
                        className="aspect-video w-full object-cover object-top"
                        placeholderHint={`截图：public/projects/${project.slug}/${item.file}`}
                      />
                      <figcaption className="border-t border-white/5 px-4 py-3">
                        <p className="text-sm font-medium text-zinc-300">
                          {item.title}
                        </p>
                        {item.description && (
                          <p className="mt-1 text-xs text-zinc-500">
                            {item.description}
                          </p>
                        )}
                      </figcaption>
                    </motion.figure>
                  ))}
                </div>
              </section>
            )

          default:
            return null
        }
      })}
    </>
  )
}
