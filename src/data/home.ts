import type { LucideIcon } from 'lucide-react'
import {
  Bot,
  Monitor,
  Sparkles,
  Workflow,
  Wrench,
} from 'lucide-react'
import type { Language } from '@/i18n/LanguageContext'

export function getDisplayName(lang: Language) {
  return lang === 'zh' ? '孙宇凡' : 'Yufan Sun'
}

export function getHeroCopy(lang: Language) {
  return {
    name: getDisplayName(lang),
    title: 'AI Systems & Runtime Engineer',
    tagline:
      lang === 'en'
        ? 'Agent Runtime Architect'
        : 'Agent Runtime 架构师',
    description:
      lang === 'en'
        ? 'Recoverable AI runtime systems — resilient agents, checkpointed runs, and production-grade orchestration.'
        : '可恢复的 AI Runtime 系统 — 韧性 Agent、检查点续跑与生产级编排。',
    badges:
      lang === 'en'
        ? [
            { label: 'AI Runtime', color: 'emerald' as const },
            { label: 'Workflow Systems', color: 'indigo' as const },
            { label: 'Full Stack AI', color: 'violet' as const },
          ]
        : [
            { label: 'AI Runtime', color: 'emerald' as const },
            { label: '工作流系统', color: 'indigo' as const },
            { label: '全栈 AI', color: 'violet' as const },
          ],
  }
}

export interface EngineeringFocusItem {
  icon: LucideIcon
  title: string
  description: string
}

export function getEngineeringFocus(lang: Language): EngineeringFocusItem[] {
  if (lang === 'en') {
    return [
      {
        icon: Bot,
        title: 'Runtime Systems',
        description:
          'Built recoverable AI runtimes with state machines, SSE, checkpoints, retry, and long-task recovery.',
      },
      {
        icon: Workflow,
        title: 'Workflow Orchestration',
        description:
          'Implemented multi-step agent workflows with tool calling, orchestration, state sync, and async execution.',
      },
      {
        icon: Sparkles,
        title: 'AI Applications',
        description:
          'Developed RAG, automated research, intelligent Q&A, and AI-powered game experiences for end users.',
      },
      {
        icon: Wrench,
        title: 'Developer Infrastructure',
        description:
          'Designed observability, timelines, artifact management, and streaming UIs for developer-facing infrastructure.',
      },
      {
        icon: Monitor,
        title: 'Full Stack Delivery',
        description:
          'Delivered complete AI systems from frontend interaction through backend APIs, databases, and deployment.',
      },
    ]
  }

  return [
    {
      icon: Bot,
      title: 'Runtime Systems',
      description:
        '构建可恢复 AI Runtime，支持状态机、SSE、Checkpoint、Retry 与长任务恢复。',
    },
    {
      icon: Workflow,
      title: 'Workflow Orchestration',
      description:
        '实现多步骤 Agent Workflow，包括 Tool Calling、任务编排、状态同步与异步执行。',
    },
    {
      icon: Sparkles,
      title: 'AI Applications',
      description:
        '开发 RAG、自动调研、智能问答与 AI 游戏等面向用户的 AI 应用。',
    },
    {
      icon: Wrench,
      title: 'Developer Infrastructure',
      description:
        '设计可观测性、Timeline、Artifact 管理与 Streaming UI 等开发者基础设施。',
    },
    {
      icon: Monitor,
      title: 'Full Stack Delivery',
      description:
        '从前端交互到后端 API、数据库与部署，完成完整 AI 系统交付。',
    },
  ]
}

export interface TechCategory {
  id: string
  label: string
  items: string[]
}

export const techCategories: TechCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    items: ['React', 'TypeScript', 'Vite', 'TailwindCSS', 'Zustand'],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: ['Python', 'FastAPI', 'Async Tasks', 'REST APIs', 'SQLite'],
  },
  {
    id: 'ai',
    label: 'AI Systems',
    items: [
      'Agent Runtime',
      'Workflow Orchestration',
      'Tool Calling',
      'RAG',
      'LLM Apps',
      'State Machine',
      'SSE / Streaming',
    ],
  },
  {
    id: 'infra',
    label: 'Infra / Tooling',
    items: ['Docker', 'AWS', 'JSONL Events', 'GitHub Actions', 'Vercel'],
  },
]

export function getHomeAboutParagraph(lang: Language) {
  return lang === 'en'
    ? 'I build across agent runtimes, workflow systems, intelligent applications, and developer tooling — shipping production-grade AI systems, not chat-only demos.'
    : '我的工作横跨 Agent Runtime、工作流系统、智能应用与开发者工具 — 交付可上线的 AI 系统，而不只是聊天 Demo。'
}

/** 首页 Selected Projects 优先展示的 slug（文件夹名，非 project.json 内 slug） */
export const selectedProjectSlugs = [
  'moyun',
  'dynamic-world-simulation-engine',
  'roguelike-card-battle',
  'exam-generator',
]

export const featuredProjectSlug = 'ai-sandbox-os'
