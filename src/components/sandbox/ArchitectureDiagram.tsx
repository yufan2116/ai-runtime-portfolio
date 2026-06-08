import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import type { ProjectModule } from '@/types/project'
import { ProjectImage } from '@/components/projects/ProjectImage'

interface ArchitectureDiagramProps {
  modules: ProjectModule[]
  overview?: string
  imageUrl?: string
  imageHint?: string
}

export function ArchitectureDiagram({
  modules,
  overview,
  imageUrl,
  imageHint,
}: ArchitectureDiagramProps) {
  return (
    <div className="space-y-8">
      {overview && (
        <p className="text-center font-mono text-sm text-zinc-500">{overview}</p>
      )}

      {imageUrl && (
        <div className="overflow-hidden rounded-xl border border-white/8">
          <ProjectImage
            src={imageUrl}
            alt="Architecture"
            className="w-full object-contain bg-black/40"
            placeholderHint={imageHint}
          />
        </div>
      )}

      {modules.length > 0 && (
        <div className="mx-auto max-w-md">
          {modules.map((layer, i) => (
            <div key={layer.name}>
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`glass-panel rounded-xl px-5 py-4 text-center ${
                  i === 0
                    ? 'border-indigo-500/30 bg-indigo-500/5'
                    : i === modules.length - 1
                      ? 'border-violet-500/30 bg-violet-500/5'
                      : ''
                }`}
              >
                <p className="font-semibold text-zinc-200">{layer.name}</p>
                <p className="mt-1 font-mono text-xs text-zinc-500">
                  {layer.description}
                </p>
              </motion.div>
              {i < modules.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 + 0.04 }}
                  className="flex justify-center py-2 text-indigo-500/50"
                >
                  <ArrowDown className="h-4 w-4" />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
