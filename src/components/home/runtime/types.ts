export type RuntimeState =
  | 'planning'
  | 'tool_running'
  | 'writing_artifact'
  | 'success'

export type ToolName = 'web_search' | 'pdf_extract' | 'file_write'

export type ToolStatus = 'pending' | 'running' | 'done'

export interface RuntimeTool {
  name: ToolName
  status: ToolStatus
}

export interface TimelineEntry {
  id: string
  time: string
  label: string
  kind: 'system' | 'thinking' | 'tool' | 'artifact' | 'success'
  active?: boolean
}

export interface RuntimeSimulation {
  runId: string
  state: RuntimeState
  statusMessage: string
  streamLine: string
  tools: RuntimeTool[]
  timeline: TimelineEntry[]
  artifactName: string
  artifactProgress: number
  thinking: boolean
  markdownPreview: string
}
