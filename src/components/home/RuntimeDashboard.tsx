import { useState } from 'react'

import { motion } from 'framer-motion'

import { Cpu, Terminal } from 'lucide-react'

import { RuntimeTimeline } from './runtime/RuntimeTimeline'

import { RuntimeToolCalls } from './runtime/RuntimeToolCalls'

import { RuntimeArtifact } from './runtime/RuntimeArtifact'

import {

  RuntimeDashboardPanel,

  type DashboardTab,

} from './runtime/RuntimeDashboardPanel'

import { RuntimeStateBadge } from './runtime/RuntimeStateBadge'

import {

  useRuntimeSimulation,

  useRuntimeLivePulse,

} from './runtime/useRuntimeSimulation'

import { useLanguage } from '@/i18n/LanguageContext'

import { t } from '@/i18n/strings'



const TABS: DashboardTab[] = ['timeline', 'tools', 'logs']



export function RuntimeDashboard() {

  const { lang } = useLanguage()

  const sim = useRuntimeSimulation(lang)

  const livePulse = useRuntimeLivePulse()

  const [activeTab, setActiveTab] = useState<DashboardTab>('timeline')



  const writing =

    sim.state === 'writing_artifact' ||

    sim.tools.some((t) => t.name === 'file_write' && t.status === 'running')



  return (

    <motion.div

      initial={{ opacity: 0, x: 28 }}

      animate={{ opacity: 1, x: 0 }}

      transition={{ duration: 0.65, delay: 0.25 }}

      className="glass-panel relative overflow-hidden rounded-2xl shadow-[0_0_80px_-24px_rgba(99,102,241,0.35)]"

    >

      <div className="noise-overlay" />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/[0.07] via-transparent to-violet-500/[0.06]" />

      <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl" />



      <div className="relative flex items-center justify-between border-b border-white/8 px-4 py-3">

        <div className="flex items-center gap-2">

          <div className="flex gap-1.5">

            <span className="h-2.5 w-2.5 rounded-full bg-red-500/50" />

            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/50" />

            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/50" />

          </div>

          <span className="ml-2 font-mono text-xs text-zinc-500">

            agent-runtime · {sim.runId}

          </span>

        </div>

        <div className="flex items-center gap-2">

          <motion.span

            animate={{ opacity: livePulse ? 1 : 0.45 }}

            className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400"

          >

            <span className="relative flex h-1.5 w-1.5">

              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/40" />

              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />

            </span>

            LIVE

          </motion.span>

          <RuntimeStateBadge state={sim.state} />

        </div>

      </div>



      <div className="relative grid min-h-[400px] grid-cols-1 lg:grid-cols-5">

        <div className="hidden border-b border-white/5 p-4 lg:col-span-2 lg:block lg:border-b-0 lg:border-r lg:max-h-[400px]">

          <RuntimeTimeline entries={sim.timeline} thinking={sim.thinking} />

        </div>



        <div className="hidden space-y-4 border-b border-white/5 p-4 lg:col-span-2 lg:block lg:border-b-0 lg:border-r">

          <RuntimeToolCalls tools={sim.tools} />

          <RuntimeArtifact

            name={sim.artifactName}

            progress={sim.artifactProgress}

            writing={writing}

          />

          <p className="font-mono text-[10px] text-zinc-600">{sim.statusMessage}</p>

        </div>



        <div className="flex min-h-[280px] flex-col p-4 lg:col-span-1 lg:min-h-[400px]">

          <div className="mb-2 flex gap-1 rounded-lg border border-white/8 bg-black/30 p-0.5">

            {TABS.map((tab) => (

              <button

                key={tab}

                type="button"

                onClick={() => setActiveTab(tab)}

                className={`flex-1 rounded-md px-1 py-1.5 font-mono text-[9px] transition-colors ${

                  activeTab === tab

                    ? 'bg-indigo-500/25 text-indigo-200 shadow-sm'

                    : 'text-zinc-600 hover:text-zinc-400'

                }`}

              >

                {t(lang, `runtime.tab.${tab}`)}

              </button>

            ))}

          </div>



          <RuntimeDashboardPanel tab={activeTab} sim={sim} writing={writing} />

        </div>

      </div>



      <div className="relative flex items-center justify-between border-t border-white/5 bg-black/30 px-4 py-2 font-mono text-[10px] text-zinc-600">

        <span className="flex items-center gap-1.5">

          <Cpu className="h-3 w-3 text-indigo-400/70" />

          planner_loop · iteration {sim.state === 'success' ? 4 : 3}

        </span>

        <span className="flex items-center gap-1.5">

          <Terminal className="h-3 w-3 text-violet-400/70" />

          p95 poll: 1.7ms

        </span>

      </div>

    </motion.div>

  )

}


