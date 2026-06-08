import { AnimatePresence, motion } from 'framer-motion'
import { RuntimeTimeline } from './RuntimeTimeline'
import { RuntimeToolCalls } from './RuntimeToolCalls'
import { RuntimeArtifact } from './RuntimeArtifact'
import { RuntimeStatusStream } from './RuntimeStatusStream'
import { RuntimeMarkdownPreview } from './RuntimeMarkdownPreview'
import { RuntimeLogs } from './RuntimeLogs'
import type { RuntimeSimulation } from './types'

export type DashboardTab = 'timeline' | 'tools' | 'logs'

interface RuntimeDashboardPanelProps {
  tab: DashboardTab
  sim: RuntimeSimulation
  writing: boolean
}

export function RuntimeDashboardPanel({
  tab,
  sim,
  writing,
}: RuntimeDashboardPanelProps) {
  return (
    <div className="relative min-h-[200px] flex-1 overflow-hidden">
      <AnimatePresence mode="wait">
        {tab === 'timeline' && (
          <motion.div
            key="timeline"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex flex-col gap-3"
          >
            <RuntimeTimeline entries={sim.timeline} thinking={sim.thinking} />
            <RuntimeStatusStream
              primaryLine={sim.streamLine}
              stateLabel={sim.statusMessage}
            />
            <RuntimeMarkdownPreview content={sim.markdownPreview} />
          </motion.div>
        )}

        {tab === 'tools' && (
          <motion.div
            key="tools"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex flex-col gap-3"
          >
            <RuntimeToolCalls tools={sim.tools} />
            <RuntimeArtifact
              name={sim.artifactName}
              progress={sim.artifactProgress}
              writing={writing}
            />
            <div className="rounded-lg border border-white/8 bg-black/40 p-2.5 font-mono text-[9px] text-zinc-500">
              <p className="text-indigo-300/90">tool_chain</p>
              <p className="mt-1 text-zinc-600">
                web_search → pdf_extract → file_write
              </p>
              <p className="mt-2 text-zinc-500">{sim.statusMessage}</p>
            </div>
          </motion.div>
        )}

        {tab === 'logs' && (
          <motion.div
            key="logs"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex flex-col"
          >
            <RuntimeLogs sim={sim} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
