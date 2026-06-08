import { useState } from 'react'
import { motion } from 'framer-motion'
import type { ProjectStateDefinition } from '@/types/project'

const defaultStateStyle =
  'border-zinc-500/40 bg-zinc-500/10 text-zinc-400'

const stateColorMap: Record<string, string> = {
  created: defaultStateStyle,
  planning: 'border-violet-500/40 bg-violet-500/10 text-violet-300',
  tool_running: 'border-indigo-500/40 bg-indigo-500/10 text-indigo-300',
  writing_artifact: 'border-blue-500/40 bg-blue-500/10 text-blue-300',
  success: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  retrying: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  recovering: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
  cancelled: 'border-red-500/40 bg-red-500/10 text-red-300',
}

interface StateMachineProps {
  states: ProjectStateDefinition[]
}

export function StateMachine({ states }: StateMachineProps) {
  const [active, setActive] = useState(states[0]?.state ?? '')

  if (states.length === 0) return null

  const current = states.find((s) => s.state === active)

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex flex-wrap gap-2">
        {states.map((item, i) => (
          <motion.button
            key={item.state}
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            onClick={() => setActive(item.state)}
            className={`rounded-lg border px-3 py-2 font-mono text-xs transition-all ${
              stateColorMap[item.state] ?? defaultStateStyle
            } ${active === item.state ? 'ring-2 ring-indigo-500/50 scale-105' : 'opacity-70 hover:opacity-100'}`}
          >
            {item.label}
          </motion.button>
        ))}
      </div>

      <motion.div
        key={active}
        initial={{ opacity: 0, x: 8 }}
        animate={{ opacity: 1, x: 0 }}
        className="glass-panel rounded-xl p-5"
      >
        <p className="font-mono text-xs text-indigo-400 mb-2">
          current_state = &quot;{active}&quot;
        </p>
        <p className="text-sm text-zinc-400 leading-relaxed">
          {current?.description}
        </p>
        {current?.transitions && (
          <div className="mt-4 flex items-center gap-2 font-mono text-[10px] text-zinc-600">
            <span className="text-emerald-400">valid_transition</span>
            <span>→</span>
            <span className="text-zinc-500">{current.transitions}</span>
          </div>
        )}
      </motion.div>
    </div>
  )
}
