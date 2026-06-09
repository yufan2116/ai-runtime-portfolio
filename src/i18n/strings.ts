import type { Language } from './LanguageContext'

type Dict = Record<string, string>

const zh: Dict = {
  // navbar
  'nav.home': '首页',
  'nav.projects': '项目',
  'nav.resume': '简历',
  'nav.about': '关于',
  'nav.contact': '联系',
  'nav.lang': '中 / EN',

  // hero
  'hero.kicker': '可恢复 AI Runtime',
  'hero.cta.projects': '查看项目',
  'hero.cta.github': 'GitHub',
  'hero.cta.resume': '简历',
  'hero.outcomesLabel': '代表性成果',
  'hero.stackLabel': '核心技术栈',
  'hero.featuredLabel': '代表作',

  // sections
  'home.engineering.label': '工程聚焦',
  'home.engineering.title': '我负责过的工程能力',
  'home.engineering.desc':
    '从 Runtime、工作流到应用与全栈交付 — 对应真实项目中的工程职责，而非概念罗列。',

  'home.featured.label': '重点项目',
  'home.featured.title': 'AI Sandbox OS',
  'home.featured.desc':
    '可恢复的 Agent Runtime 代表作：状态机、SSE 回放、Checkpoint 与 Artifact Workspace — 也是我构建生产级 AI 系统的典型方式。',
  'home.featured.caseStudy': '查看案例',

  'home.selected.label': '精选项目',
  'home.selected.title': '更多系统与产品',
  'home.selected.desc': 'RAG、评测生成、教育应用等更多智能产品与系统。',

  'home.capabilities.label': '技术能力',
  'home.capabilities.title': '技术栈与工程实践',
  'home.capabilities.desc': '按层组织的技术能力，覆盖 Runtime、应用与全栈交付。',

  'home.about.label': '关于我',
  'home.about.title': 'AI 系统，而不只是聊天界面',

  'home.cta.kicker': '联系',
  'home.cta.title': '对 AI 系统工程感兴趣？',
  'home.cta.desc':
    '欢迎就 Agent Runtime、工作流系统、智能应用与全栈 AI 岗位或合作沟通。',
  'home.cta.contact': '联系我',

  // hero runtime state flow
  'runtimeFlow.eyebrow': 'Runtime 状态机',
  'runtimeFlow.title': '可恢复 Agent Run',
  'runtimeFlow.active': '当前',
  'runtimeFlow.metaTitle': '运行状态',
  'runtimeFlow.runId': 'Run ID',
  'runtimeFlow.currentState': '当前状态',
  'runtimeFlow.recovery': '恢复能力',
  'runtimeFlow.toolCalls': '工具调用',
  'runtimeFlow.completed': '已完成',
  'runtimeFlow.live': '运行中',
}

const en: Dict = {
  // navbar
  'nav.home': 'Home',
  'nav.projects': 'Projects',
  'nav.resume': 'Resume',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'nav.lang': 'EN / 中',

  // hero
  'hero.kicker': 'Recoverable AI Runtime',
  'hero.cta.projects': 'View Projects',
  'hero.cta.github': 'GitHub',
  'hero.cta.resume': 'Resume',
  'hero.outcomesLabel': 'Selected Outcomes',
  'hero.stackLabel': 'Core Stack',
  'hero.featuredLabel': 'Flagship Project',

  // sections
  'home.engineering.label': 'Engineering Focus',
  'home.engineering.title': 'Systems Engineering Focus',
  'home.engineering.desc':
    'Hands-on responsibilities across runtime, workflows, applications, and full-stack delivery — tied to shipped projects.',

  'home.featured.label': 'Featured Project',
  'home.featured.title': 'AI Sandbox OS',
  'home.featured.desc':
    'A recoverable agent runtime with state machines, SSE replay, checkpoints, and artifact workspaces — a flagship example of how I ship production AI systems.',
  'home.featured.caseStudy': 'View Case Study',

  'home.selected.label': 'Selected Projects',
  'home.selected.title': 'More Systems & Applications',
  'home.selected.desc':
    'RAG pipelines, assessment tooling, EdTech apps, and more intelligent products in the portfolio.',

  'home.capabilities.label': 'Technical Capabilities',
  'home.capabilities.title': 'Stack & Engineering Practice',
  'home.capabilities.desc':
    'Technologies across runtime, applications, and full-stack delivery — organized by layer, not skill bars.',

  'home.about.label': 'About Me',
  'home.about.title': 'AI Systems, Not Just Chat UIs',

  'home.cta.kicker': 'Get in Touch',
  'home.cta.title': 'Interested in AI Systems Engineering?',
  'home.cta.desc':
    'Open to roles and collaborations across agent runtimes, workflow systems, intelligent apps, and full-stack AI.',
  'home.cta.contact': 'Contact',

  // hero runtime state flow
  'runtimeFlow.eyebrow': 'Runtime State Machine',
  'runtimeFlow.title': 'Recoverable Agent Run',
  'runtimeFlow.active': 'Active',
  'runtimeFlow.metaTitle': 'Run Status',
  'runtimeFlow.runId': 'Run ID',
  'runtimeFlow.currentState': 'State',
  'runtimeFlow.recovery': 'Recovery',
  'runtimeFlow.toolCalls': 'Tools',
  'runtimeFlow.completed': 'Completed',
  'runtimeFlow.live': 'LIVE',
}

export function t(lang: Language, key: keyof typeof en): string {
  const dict = lang === 'en' ? en : zh
  return dict[key] ?? en[key] ?? key
}

