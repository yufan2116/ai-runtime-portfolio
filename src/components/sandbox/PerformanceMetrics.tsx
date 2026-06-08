import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import type { ProjectMetric } from '@/types/project'

interface PerformanceMetricsProps {
  metrics: ProjectMetric[]
}

export function PerformanceMetrics({ metrics }: PerformanceMetricsProps) {
  if (metrics.length === 0) return null

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric, i) => (
        <motion.div
          key={metric.label}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06 }}
          className="glass-panel rounded-xl p-5 text-center"
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">
            {metric.label}
          </p>
          <p className="mt-2 text-2xl font-semibold text-gradient">
            {metric.value}
          </p>
          {metric.description && (
            <p className="mt-2 text-xs text-zinc-600">{metric.description}</p>
          )}
          {metric.trend === 'optimal' && (
            <p className="mt-2 flex items-center justify-center gap-1 font-mono text-[10px] text-emerald-400">
              <TrendingUp className="h-3 w-3" />
              optimal
            </p>
          )}
        </motion.div>
      ))}
    </div>
  )
}
