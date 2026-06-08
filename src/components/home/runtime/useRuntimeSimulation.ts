import { useEffect, useState } from 'react'
import type {
  RuntimeSimulation,
  RuntimeState,
  RuntimeTool,
  TimelineEntry,
} from './types'
import type { Language } from '@/i18n/LanguageContext'

const ARTIFACT = 'embodied_ai_report.md'

function markdownByState(lang: Language): Record<RuntimeState, string> {
  if (lang === 'en') {
    return {
      planning: `# Embodied AI Report\n\n## Outline\n- Literature survey\n- Architecture notes\n- Synthesis draft`,
      tool_running: `# Embodied AI Report\n\n## Literature Survey\nGathering sources on embodied cognition…`,
      writing_artifact: `# Embodied AI Report\n\n## Synthesis\nEmbodied AI bridges perception and action in closed-loop agents.`,
      success: `# Embodied AI Report\n\n## Status\n✓ Report generated · checkpoint saved`,
    }
  }

  return {
    planning: `# 具身智能报告\n\n## 大纲\n- 资料调研\n- 架构笔记\n- 综述草稿`,
    tool_running: `# 具身智能报告\n\n## 调研\n正在收集具身认知相关资料…`,
    writing_artifact: `# 具身智能报告\n\n## 综合\n具身智能将感知与行动闭环耦合到可执行的 Agent 中。`,
    success: `# 具身智能报告\n\n## 状态\n✓ 报告生成完成 · checkpoint 已保存`,
  }
}

const PHASES: {
  state: RuntimeState
  statusMessage: string
  streamLine: string
  thinking: boolean
  artifactProgress: number
  tools: RuntimeTool[]
  timeline: Omit<TimelineEntry, 'id'>[]
}[] = [
  {
    state: 'planning',
    statusMessage: 'Planner 正在分解任务…',
    streamLine: 'state → planning',
    thinking: true,
    artifactProgress: 0,
    tools: [
      { name: 'web_search', status: 'pending' },
      { name: 'pdf_extract', status: 'pending' },
      { name: 'file_write', status: 'pending' },
    ],
    timeline: [
      { time: '00:00', label: 'Run created', kind: 'system' },
      { time: '00:01', label: '正在规划任务…', kind: 'thinking', active: true },
    ],
  },
  {
    state: 'tool_running',
    statusMessage: '正在搜索相关资料…',
    streamLine: 'tool:web_search · running',
    thinking: false,
    artifactProgress: 12,
    tools: [
      { name: 'web_search', status: 'running' },
      { name: 'pdf_extract', status: 'pending' },
      { name: 'file_write', status: 'pending' },
    ],
    timeline: [
      { time: '00:00', label: 'Run created', kind: 'system' },
      { time: '00:01', label: '规划完成', kind: 'system' },
      { time: '00:03', label: '正在搜索相关资料…', kind: 'tool', active: true },
    ],
  },
  {
    state: 'tool_running',
    statusMessage: '正在分析 PDF…',
    streamLine: 'tool:pdf_extract · running',
    thinking: false,
    artifactProgress: 38,
    tools: [
      { name: 'web_search', status: 'done' },
      { name: 'pdf_extract', status: 'running' },
      { name: 'file_write', status: 'pending' },
    ],
    timeline: [
      { time: '00:00', label: 'Run created', kind: 'system' },
      { time: '00:01', label: '规划完成', kind: 'system' },
      { time: '00:03', label: '搜索完成 · 12 sources', kind: 'tool' },
      { time: '00:05', label: '正在分析 PDF…', kind: 'tool', active: true },
    ],
  },
  {
    state: 'writing_artifact',
    statusMessage: '正在写入 Markdown…',
    streamLine: 'artifact stream · open',
    thinking: false,
    artifactProgress: 67,
    tools: [
      { name: 'web_search', status: 'done' },
      { name: 'pdf_extract', status: 'done' },
      { name: 'file_write', status: 'running' },
    ],
    timeline: [
      { time: '00:00', label: 'Run created', kind: 'system' },
      { time: '00:03', label: '搜索完成', kind: 'tool' },
      { time: '00:05', label: 'PDF 分析完成', kind: 'tool' },
      { time: '00:07', label: '正在写入 Markdown…', kind: 'artifact', active: true },
    ],
  },
  {
    state: 'success',
    statusMessage: '任务已完成',
    streamLine: 'run status → success',
    thinking: false,
    artifactProgress: 100,
    tools: [
      { name: 'web_search', status: 'done' },
      { name: 'pdf_extract', status: 'done' },
      { name: 'file_write', status: 'done' },
    ],
    timeline: [
      { time: '00:00', label: 'Run created', kind: 'system' },
      { time: '00:03', label: '搜索完成', kind: 'tool' },
      { time: '00:05', label: 'PDF 分析完成', kind: 'tool' },
      { time: '00:08', label: 'Markdown 写入完成', kind: 'artifact' },
      { time: '00:09', label: '任务已完成', kind: 'success', active: true },
    ],
  },
]

function withIds(entries: Omit<TimelineEntry, 'id'>[]): TimelineEntry[] {
  return entries.map((e, i) => ({ ...e, id: `tl-${i}-${e.label}` }))
}

export function useRuntimeSimulation(lang: Language = 'zh'): RuntimeSimulation {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [tick, setTick] = useState(0)

  const phase = PHASES[phaseIndex % PHASES.length]

  useEffect(() => {
    const phaseTimer = setInterval(() => {
      setPhaseIndex((i) => (i + 1) % PHASES.length)
    }, 4500)
    const tickTimer = setInterval(() => setTick((t) => t + 1), 800)
    return () => {
      clearInterval(phaseTimer)
      clearInterval(tickTimer)
    }
  }, [])

  const progress =
    phase.state === 'writing_artifact'
      ? Math.min(99, phase.artifactProgress + (tick % 3))
      : phase.artifactProgress

  return {
    runId: 'run_8f3a2c',
    state: phase.state,
    statusMessage: phase.statusMessage,
    streamLine: phase.streamLine,
    tools: phase.tools,
    timeline: withIds(phase.timeline),
    artifactName: ARTIFACT,
    artifactProgress: progress,
    thinking: phase.thinking,
    markdownPreview: markdownByState(lang)[phase.state],
  }
}

export function useRuntimeLivePulse() {
  const [pulse, setPulse] = useState(true)
  useEffect(() => {
    const t = setInterval(() => setPulse((p) => !p), 1100)
    return () => clearInterval(t)
  }, [])
  return pulse
}
