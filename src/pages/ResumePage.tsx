import { motion } from 'framer-motion'
import { Briefcase, Code2, FolderGit2, GraduationCap } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import {
  education,
  experiences,
  projectExperience,
  skillCategories,
} from '@/data/resume'

const sections = [
  { id: 'education', icon: GraduationCap, title: '教育经历' },
  { id: 'skills', icon: Code2, title: '技术栈' },
  { id: 'intern', icon: Briefcase, title: '实习经历' },
  { id: 'projects', icon: FolderGit2, title: '项目经历' },
]

export function ResumePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
      <SectionHeader
        label="Resume"
        title="Yufan Sun"
        description="AI Systems & Runtime Engineer — 现代 SaaS Dashboard 风格简历概览。"
      />

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar nav */}
        <aside className="lg:col-span-1">
          <GlassPanel className="sticky top-24 p-4 space-y-1">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-500 hover:bg-white/5 hover:text-zinc-200 transition-colors"
              >
                <s.icon className="h-4 w-4 text-indigo-400" />
                {s.title}
              </a>
            ))}
          </GlassPanel>
        </aside>

        <div className="lg:col-span-3 space-y-10">
          <section id="education">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-indigo-400">
              Education
            </h3>
            {education.map((edu) => (
              <GlassPanel key={edu.school} className="p-5 mb-4">
                <div className="flex flex-wrap justify-between gap-2">
                  <h4 className="font-semibold text-zinc-200">{edu.school}</h4>
                  <span className="font-mono text-xs text-zinc-600">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-indigo-300/80">{edu.degree}</p>
                {edu.details && (
                  <p className="mt-2 text-sm text-zinc-500">{edu.details}</p>
                )}
              </GlassPanel>
            ))}
          </section>

          <section id="skills">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-indigo-400">
              Tech Stack
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {skillCategories.map((cat, i) => (
                <GlassPanel key={cat.name} delay={i * 0.05} className="p-5">
                  <h4 className="font-mono text-sm text-zinc-300">{cat.name}</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <Badge key={skill} variant="accent">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </GlassPanel>
              ))}
            </div>
          </section>

          <section id="intern">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-indigo-400">
              Internship
            </h3>
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <GlassPanel className="p-5 mb-4">
                  <div className="flex flex-wrap justify-between gap-2">
                    <div>
                      <h4 className="font-semibold text-zinc-200">
                        {exp.company}
                      </h4>
                      <p className="text-sm text-indigo-300/80">{exp.role}</p>
                    </div>
                    <span className="font-mono text-xs text-zinc-600">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {exp.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex gap-2 text-sm text-zinc-500"
                      >
                        <span className="text-indigo-400 shrink-0">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </GlassPanel>
              </motion.div>
            ))}
          </section>

          <section id="projects">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-indigo-400">
              Projects
            </h3>
            {projectExperience.map((proj) => (
              <GlassPanel key={proj.name} className="p-5 mb-4">
                <div className="flex flex-wrap justify-between gap-2">
                  <h4 className="font-semibold text-zinc-200">{proj.name}</h4>
                  <span className="font-mono text-xs text-zinc-600">
                    {proj.period}
                  </span>
                </div>
                <p className="text-sm text-indigo-300/80">{proj.role}</p>
                <p className="mt-2 text-sm text-zinc-500">{proj.description}</p>
              </GlassPanel>
            ))}
          </section>
        </div>
      </div>
    </div>
  )
}
