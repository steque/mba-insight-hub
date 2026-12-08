export const roadmaps = [
  {
    id: 'mba-self-study',
    name: '零基础 MBA 自学路线',
    en: 'MBA Self-Study · 12 Months',
    duration: '12 个月 · 每周 5–7 小时',
    audience: '希望系统补齐商业知识的职场人、转岗管理者、备考 MBA 的学习者',
    goal: '不进入商学院，也能建立完整的 MBA 知识框架：看得懂报表、做得出战略分析、讲得清营销逻辑，并能用管理语言与任何职能部门对话。',
    color: '#C6A56B',
    stages: [
      {
        period: '第 1–2 月',
        title: '建立商业坐标系',
        focus: '先回答"MBA 到底学什么"，建立知识地图，避免一上来就陷入碎片化阅读。',
        articles: ['what-is-mba', 'mba-core-curriculum', 'four-functions-of-management'],
        books: ['effective-executive'],
        practice: '画出自己的 MBA 知识体系图，标出已懂 / 模糊 / 空白区域，作为全年学习的基线。'
      },
      {
        period: '第 3–5 月',
        title: '掌握四大核心工具',
        focus: '战略分析（SWOT / 五力）、市场洞察（STP）、财务语言（三张报表）是商学院使用频率最高的四组工具。',
        articles: ['swot-analysis', 'porter-five-forces', 'stp-strategy', 'three-financial-statements'],
        books: ['competitive-strategy', 'positioning'],
        practice: '选择你所在的公司或熟悉的行业，完成一份五力分析表与一份 SWOT 交叉战略表。'
      },
      {
        period: '第 6–9 月',
        title: '深入职能模块',
        focus: '财务比率、激励与绩效、运营改进、商业模式——把工具升级为各职能的完整方法论。',
        articles: ['roe-dupont-analysis', 'motivation-theories', 'lean-and-six-sigma', 'business-model-canvas'],
        books: ['good-to-great', 'marketing-management'],
        practice: '用杜邦分析拆解一家上市公司公开年报；用商业模式画布重写自己公司的生意逻辑。'
      },
      {
        period: '第 10–12 月',
        title: '案例整合与输出',
        focus: '通过完整案例把分散知识串联成决策能力，并以输出倒逼输入。',
        articles: ['competitive-strategies', 'case-huawei-rd', 'case-toyota-lean', 'mba-self-study-plan'],
        books: ['innovators-dilemma'],
        practice: '完成一份 3000 字的个人行业分析报告：五力 + 财务 + 战略建议，并请一位资深同行评审。'
      }
    ]
  },
  {
    id: 'new-manager',
    name: '新任管理者进阶路线',
    en: 'New Manager · 6 Months',
    duration: '6 个月 · 每周 3–5 小时',
    audience: '刚从业务骨干晋升为团队负责人、需要完成角色转身的管理者',
    goal: '完成从"自己做事"到"通过团队成事"的转变：会定目标、会搭结构、会激励人、会带改进，建立管理者的基本 operating system。',
    color: '#1C3856',
    stages: [
      {
        period: '第 1 月',
        title: '角色转身与管理基本功',
        focus: '理解管理四大职能，明确管理者的产出是团队的产出。',
        articles: ['four-functions-of-management', 'decision-theory'],
        books: ['effective-executive'],
        practice: '记录一周时间去向，按"贡献"重新分配：砍掉 20% 本该授权的事务。'
      },
      {
        period: '第 2–3 月',
        title: '搭结构与定目标',
        focus: '组织结构设计、管理幅度、OKR 与 KPI 的选择与落地。',
        articles: ['organization-structure-design', 'okr-vs-kpi'],
        books: ['practice-of-management'],
        practice: '为团队写下季度 OKR（1 个 O + 3 个 KR），并设计每周 15 分钟的进度检查机制。'
      },
      {
        period: '第 4–5 月',
        title: '激励人与带绩效',
        focus: '四大激励理论、绩效面谈、组织文化的日常塑造。',
        articles: ['motivation-theories', 'performance-management', 'organizational-culture'],
        books: ['good-to-great', 'influence'],
        practice: '与每位直属下属完成一次 60 分钟的发展面谈（非绩效打分），记录其动机画像。'
      },
      {
        period: '第 6 月',
        title: '持续改进与复盘',
        focus: '用 PDCA 把改进变成团队习惯，用复盘沉淀团队经验。',
        articles: ['pdca-continuous-improvement', 'lean-and-six-sigma'],
        books: ['principles'],
        practice: '选一个团队最痛的低效流程，跑完一轮完整 PDCA，并输出复盘文档。'
      }
    ]
  },
  {
    id: 'executive-emba',
    name: 'EMBA 高管决策路线',
    en: 'Executive Track · 9 Months',
    duration: '9 个月 · 每周 4–6 小时',
    audience: '企业主、事业部负责人、进入决策层的高管与接班人',
    goal: '从职能视角升级到企业视角：战略取舍、治理制衡、资本运作、并购整合与组织变革，建立董事会级别的决策素养。',
    color: '#8C6D3F',
    stages: [
      {
        period: '第 1–2 月',
        title: '决策者的知识重构',
        focus: 'EMBA 与 MBA 的视角差异：从解决问题到定义问题。',
        articles: ['why-executives-emba', 'what-is-strategy'],
        books: ['built-to-last', 'principles'],
        practice: '写下公司未来三年的三个战略级问题（而非运营问题），并区分事实、假设与判断。'
      },
      {
        period: '第 3–4 月',
        title: '治理与权力结构',
        focus: '公司治理、董事会运作、职业经理人与接班传承。',
        articles: ['corporate-governance', 'ma-integration'],
        books: ['practice-of-management'],
        practice: '绘制公司真实的权力与决策地图：哪些决策在哪个层级、依据什么信息、由谁问责。'
      },
      {
        period: '第 5–7 月',
        title: '资本与竞争',
        focus: '估值与投资决策、竞争战略取舍、业务组合管理。',
        articles: ['npv-irr-valuation', 'competitive-strategies', 'value-chain-analysis'],
        books: ['corporate-finance-ross', 'competitive-advantage', 'innovators-dilemma'],
        practice: '用 NPV 框架重估一个正在推进的重大投资项目，显式列出全部现金流假设。'
      },
      {
        period: '第 8–9 月',
        title: '变革与传承',
        focus: '组织变革的阻力管理、文化重塑与长期主义。',
        articles: ['organizational-culture', 'case-netflix-transformation', 'case-haidilao'],
        books: ['fifth-discipline', 'poor-charlies-almanack'],
        practice: '为公司设计一份变革路线图：紧迫感—变革联盟—愿景—速赢—固化，并识别前三大阻力源。'
      }
    ]
  }
];