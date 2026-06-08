import {
  Bookmark,
  BookOpen,
  Image,
  Play,
  RefreshCw,
  RotateCcw,
  Shield,
  XCircle,
  type LucideIcon,
} from 'lucide-react'
import type { ProjectRecoveryFeature } from '@/types/project'
import { GlassPanel } from '@/components/ui/GlassPanel'

const iconMap: Record<string, LucideIcon> = {
  XCircle,
  RotateCcw,
  Play,
  Shield,
  Bookmark,
  RefreshCw,
  BookOpen,
  Image,
}

interface RecoveryFeaturesProps {
  features: ProjectRecoveryFeature[]
}

export function RecoveryFeatures({ features }: RecoveryFeaturesProps) {
  if (features.length === 0) return null

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature, i) => {
        const Icon = iconMap[feature.icon] ?? Shield
        return (
          <GlassPanel key={feature.id} delay={i * 0.06} hover className="p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/15 border border-indigo-500/25">
              <Icon className="h-5 w-5 text-indigo-400" />
            </div>
            <h3 className="font-semibold text-zinc-200">{feature.title}</h3>
            <p className="mt-2 text-sm text-zinc-500 leading-relaxed">
              {feature.description}
            </p>
          </GlassPanel>
        )
      })}
    </div>
  )
}
