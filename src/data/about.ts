import type { Language } from '@/i18n/LanguageContext'

export function getDirections(lang: Language) {
  return lang === 'en'
    ? [
        'AI Agent Runtime & Recoverable Execution',
        'Backend Systems & Distributed Architecture',
        'Workflow Automation & AI Infra',
        'Developer Experience for AI Products',
      ]
    : [
        'AI Agent Runtime 与可恢复执行',
        '后端系统与分布式架构',
        '工作流自动化与 AI Infra',
        '面向开发者的 AI 产品体验',
      ]
}

export function getInterests(lang: Language) {
  return lang === 'en'
    ? [
        {
          title: 'AI Runtime',
          description:
            'Execution semantics, state machines, long-running task lifecycle, and observability — beyond prompt wrappers.',
        },
        {
          title: 'Backend & Infra',
          description:
            'APIs, event streams, caching layers, and recovery primitives that keep AI systems operable in production.',
        },
        {
          title: 'Full-Stack Systems',
          description:
            'From runtime dashboards to run managers — building end-to-end system loops, not isolated UI demos.',
        },
      ]
    : [
        {
          title: 'AI Runtime',
          description:
            '关注 Agent 执行语义、状态机建模、长时任务生命周期与可观测性，而非仅做 Prompt 封装。',
        },
        {
          title: 'Backend & Infra',
          description:
            '热衷于构建高可靠 API、事件流、缓存层与恢复机制，让 AI 系统在生产环境可运维。',
        },
        {
          title: 'Full-Stack Systems',
          description:
            '从前端 Runtime Dashboard 到后端 Run Manager，端到端理解 AI 产品的工程闭环。',
        },
      ]
}

export function getPrinciples(lang: Language) {
  return lang === 'en'
    ? [
        {
          title: 'Recoverable by Design',
          description:
            'Long-running agent execution must support cancel, retry, resume, and checkpoints.',
        },
        {
          title: 'State is Explicit',
          description:
            'Use explicit state machines over implicit polling to align backend and UI semantics.',
        },
        {
          title: 'Observable Execution',
          description:
            'Timeline, tool calls, and artifacts should be visible in real time — no black boxes.',
        },
        {
          title: 'Ship Production-Grade',
          description:
            'E2E coverage, performance metrics, and error boundaries — details define trust.',
        },
      ]
    : [
        {
          title: 'Recoverable by Design',
          description: '任何长时 Agent 任务都应支持 Cancel、Retry、Resume 与 Checkpoint。',
        },
        {
          title: 'State is Explicit',
          description: '用显式状态机替代隐式轮询，让前后端对执行阶段有一致认知。',
        },
        {
          title: 'Observable Execution',
          description: 'Timeline、Tool Calls、Artifacts 应实时可见，而非黑盒等待。',
        },
        {
          title: 'Ship Production-Grade',
          description: 'E2E 测试、性能指标、错误边界 — 工程细节决定 AI 产品可信度。',
        },
      ]
}

export function getDevApproach(lang: Language) {
  return lang === 'en'
    ? [
        'Define runtime states and recovery semantics before business logic',
        'Prefer snapshot + SSE over noisy polling',
        'Modular tool system to isolate side effects',
        'E2E coverage for core recovery paths',
      ]
    : [
        '先定义 Runtime 状态与恢复语义，再写业务逻辑',
        'Snapshot + SSE 优先，减少无效 polling',
        '模块化 Tool System，隔离副作用',
        '持续集成 E2E 覆盖关键恢复路径',
      ]
}

export const githubStats = {
  contributions: '1,200+',
  repos: '25+',
  languages: ['TypeScript', 'Python', 'Go'],
  focus: 'Agent Runtime · Backend · AI Infra',
}
