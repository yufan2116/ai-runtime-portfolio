import { Wrench } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import type { RuntimeTool } from './types'
import { useLanguage } from '@/i18n/LanguageContext'
import { t } from '@/i18n/strings'

export function RuntimeToolCalls({ tools }: { tools: RuntimeTool[] }) {
  const { lang } = useLanguage()
  return (
    <div>
      <div className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-400">
        <Wrench className="h-3.5 w-3.5 text-violet-400" />
        {t(lang, 'runtime.tools')}
      </div>
      <div className="space-y-1.5">
        {tools.map((tool) => (
          <div
            key={tool.name}
            className="flex items-center justify-between rounded-md bg-black/30 px-2.5 py-1.5 font-mono text-[11px]"
          >
            <span className="text-zinc-400">{tool.name}</span>
            <Badge
              variant={
                tool.status === 'running'
                  ? 'warning'
                  : tool.status === 'done'
                    ? 'success'
                    : 'default'
              }
            >
              {tool.status}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  )
}
