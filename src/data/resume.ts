import type { Education, Experience, SkillCategory } from '@/types'

export const education: Education[] = [
  {
    school: 'Swinburne University of Technology',
    degree: '信息技术硕士（软件开发方向）',
    period: '预计 2026.06 毕业',
    details:
      '主修课程：软件架构设计、系统开发实践、AI 与机器学习应用',
  },
  {
    school: 'University of Canterbury',
    degree: '理学学士（主修地理 / 辅修环境科学）',
    period: '2024.03 毕业',
    details:
      '相关课程：数据分析、环境建模、地理信息系统。本科阶段通过数据分析与建模接触编程，后系统学习软件开发；学历已获教育部留学服务中心认证。',
  },
]

export const experiences: Experience[] = [
  {
    company: '斯威本科技大学 · 研究助理',
    role: 'AI 自动化试题与测评生成工具',
    period: '2026.03 — 至今',
    bullets: [
      '基于 Flask + OpenAI API 开发自动化试题生成后端，定义 REST 接口接收教材文本与难度参数，返回结构化 JSON 试题集',
      '搭建数据清洗流水线（Python + Pandas）：章节拆分、段落去重、格式化，提升 LLM 输入质量',
      '设计提示词模板与 Pydantic 输出校验，JSON Schema 约束下解析成功率 95%+',
      '实现异步任务处理与 Mock 测试，长耗时生成放入后台队列，前端轮询获取结果',
    ],
  },
  {
    company: 'NEWAIM（澳洲）',
    role: 'AI 项目实习生 · AI 商品图生成与合规检测',
    period: '2026.01',
    bullets: [
      '基于 Python + Flask 开发异步任务处理后端，集成 AI 图像生成与审核 API，实现商品图批量生成与合规检测',
      '设计 Redis + RQ 任务队列管理高并发请求，设置重试与超时机制，失败率降低约 30%',
      '实现 Redis 缓存层存储已生成图片元数据，减少重复调用 AI 接口',
      '搭建结构化日志与全链路追踪，使用 Postman + pytest 编写接口测试',
    ],
  },
  {
    company: '财税行业 ERP 系统',
    role: '软件开发实习生',
    period: '2024.11 — 2025.02 · 2025.07 — 2025.08',
    bullets: [
      '基于 Spring Boot + MySQL 独立设计并实现往来账款管理、客户分析模块的数据库表、REST API 及业务逻辑',
      '设计自动化审核流程，通过状态机控制财税单据流转（待审→初审→复审→归档）',
      '开发 SQL 聚合查询 + 定时任务生成项目进度报表，支持前端可视化展示',
      '参与接口联调与 Code Review，编写事务管理代码，保障数据一致性与系统稳定性',
    ],
  },
]

export const skillCategories: SkillCategory[] = [
  {
    name: '后端核心',
    skills: [
      'Java',
      'Python',
      'Spring Boot',
      'Flask',
      'FastAPI',
      'REST API',
      'SQL (MySQL, Oracle, SQLite)',
    ],
  },
  {
    name: '数据库与系统设计',
    skills: [
      '数据建模',
      '查询优化',
      '事务管理',
      '状态机设计',
      'WAL / Checkpoint',
    ],
  },
  {
    name: 'AI & Runtime',
    skills: [
      'Agent Runtime',
      'LLM Tool Calling',
      'RAG',
      'Prompt Engineering',
      'SSE / Event Stream',
    ],
  },
  {
    name: '开发工具',
    skills: ['Git', 'Postman', 'CI/CD', 'Copilot', 'Cursor', 'pytest'],
  },
  {
    name: '运行时与环境',
    skills: ['Docker', 'AWS', 'Linux', 'Redis', '云部署'],
  },
  {
    name: '前端与其他',
    skills: ['TypeScript', 'React', 'Vue', 'Electron', 'Ollama'],
  },
]

export const projectExperience = [
  {
    name: 'Y.Scape · 事务型 Agent Runtime',
    role: 'Creator & Lead Developer',
    period: '2025 — 至今',
    description:
      'Transactional Agent Runtime：显式 RunState 状态机、Snapshot + SSE Timeline、WAL Replay + Checkpoint 恢复、Quality Gate 与 React Mission 控制台。',
  },
  {
    name: '墨韵寻踪 · AI 文言文测评系统',
    role: '独立开发',
    period: '2025',
    description:
      'OpenAI 兼容 API + JSON Schema 约束的自动化命题系统；Electron + Vue 桌面端，支持多维难度控制、异步题库补充与多用户进度持久化。',
  },
  {
    name: 'Local RAG 知识库与智能问答',
    role: '独立开发',
    period: '2025',
    description:
      'Ollama + LanceDB 本地化 RAG；多源文档摄入、增量索引、Ragas 离线评测与 Refine 问答流程，降低模型幻觉。',
  },
  {
    name: 'AI 智能剪辑系统',
    role: '校园项目 · 后端与云部署',
    period: '校园',
    description:
      '基于语音转写 API 实现音频识别模块；参与云端服务配置（对象存储、任务队列），支持线上素材处理流程。',
  },
  {
    name: 'AI 分诊系统',
    role: '校园项目 · 系统集成',
    period: '校园',
    description:
      '负责多模块集成与用户信息录入接口设计，实现分诊结果数据流转与存储；参与前后端联调与错误处理优化。',
  },
  {
    name: 'AI 保险推荐系统',
    role: '校园项目 · 后端开发',
    period: '校园',
    description:
      '参与后端接口联调与风险结果展示逻辑，实现保险方案推荐的数据聚合与返回；设计前后端交互协议与异常处理。',
  },
  {
    name: '算术教学系统',
    role: '校园项目 · 后端开发',
    period: '校园',
    description:
      '设计数学题目生成规则引擎（难度分级、题型校验）；负责题库数据结构设计与 REST API 开发，支持测评场景数据交互。',
  },
]
