import type { Language } from '@/i18n/LanguageContext'

export interface HeroStat {
  value: string
  label: string
}

export interface HeroOutcome {
  highlight: string
  detail: string
}

export function getHeroPitch(lang: Language): string {
  return lang === 'en'
    ? 'I build recoverable AI runtimes, local AI tools, and production-style backend systems.'
    : '我构建可恢复的 AI Runtime、本地 AI 工具，以及接近生产级的后端系统。'
}

export function getHeroStats(
  lang: Language,
  projectCount: number,
): HeroStat[] {
  const count = projectCount > 0 ? `${projectCount}+` : '5+'

  if (lang === 'en') {
    return [
      { value: count, label: 'Portfolio Projects' },
      { value: '25+', label: 'GitHub Repos' },
      { value: '1,200+', label: 'Contributions' },
      { value: '2026', label: 'MSc · Swinburne' },
    ]
  }

  return [
    { value: count, label: '作品集项目' },
    { value: '25+', label: 'GitHub 仓库' },
    { value: '1,200+', label: '代码贡献' },
    { value: '2026', label: '硕士 · 斯威本' },
  ]
}

export function getHeroOutcomes(lang: Language): HeroOutcome[] {
  if (lang === 'en') {
    return [
      {
        highlight: 'Y.Scape Agent Runtime',
        detail:
          'State machine, SSE replay, WAL checkpoints — Phase 11 E2E with cancel / retry / resume.',
      },
      {
        highlight: 'Local AI & Workflow Tools',
        detail:
          'RAG knowledge base, exam generator, docx automation — FastAPI + LlamaIndex + Ollama.',
      },
      {
        highlight: 'Shipped Full-Stack Systems',
        detail:
          'EdTech apps, RPG simulation engine, card roguelike — React + Python backends, Vercel deploy.',
      },
    ]
  }

  return [
    {
      highlight: 'Y.Scape Agent Runtime',
      detail:
        '状态机编排、SSE 回放、WAL 检查点 — Phase 11 E2E，支持取消 / 重试 / 续跑。',
    },
    {
      highlight: '本地 AI 与工作流工具',
      detail:
        'RAG 知识库、试题生成、公文自动化 — FastAPI + LlamaIndex + Ollama 技术栈。',
    },
    {
      highlight: '完整全栈系统交付',
      detail:
        '教育应用、RPG 模拟引擎、卡牌肉鸽 — React + Python 后端，Vercel 部署上线。',
    },
  ]
}

export function getHeroBackground(lang: Language): string {
  return lang === 'en'
    ? 'MSc Software Development @ Swinburne (2026) · RA on AI exam tooling · Internships at NEWAIM (AI image pipeline) & ERP backend (Spring Boot).'
    : '斯威本科技大学软件工程硕士（2026）· AI 试题生成研究助理 · NEWAIM AI 图像流水线实习 · ERP 后端（Spring Boot）实习经历。'
}

export function getHeroStack(lang: Language): string[] {
  if (lang === 'en') {
    return [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Agent Runtime',
      'RAG',
      'SQLite',
      'Docker',
      'Vercel',
    ]
  }

  return [
    'Python',
    'FastAPI',
    'React',
    'TypeScript',
    'Agent Runtime',
    'RAG',
    'SQLite',
    'Docker',
    'Vercel',
  ]
}
