export const site = {
  name: 'MBA 商学研习社',
  shortName: '商学研习社',
  en: 'MBA Insight Hub',
  slogan: '理解商业，掌握管理，创造长期价值。',
  description:
    '从 MBA 到 EMBA，系统学习管理学、战略、财务、营销、组织与企业经营，让商业知识真正转化为解决问题的能力。',
  url: 'https://yuxinrun.github.io/mba-insight-hub/',
  repo: 'https://github.com/yuxinrun/mba-insight-hub',
  author: 'MBA 商学研习社编辑部',
  lang: 'zh-CN'
};

export const nav = [
  { label: '首页', path: 'index.html' },
  { label: 'MBA 入门', path: 'mba.html' },
  { label: 'EMBA 进阶', path: 'emba.html' },
  {
    label: '管理知识',
    path: 'management.html',
    children: [
      { label: '管理学基础', path: 'management.html', desc: '职能 · 组织 · 目标 · 决策' },
      { label: '战略管理', path: 'strategy.html', desc: '五力 · SWOT · 价值链' },
      { label: '财务管理', path: 'finance.html', desc: '报表 · 比率 · 估值' },
      { label: '市场营销', path: 'marketing.html', desc: 'STP · 4P · 品牌' },
      { label: '组织与人力资源', path: 'hr.html', desc: '激励 · 绩效 · 文化' },
      { label: '领导力', path: 'leadership.html', desc: '自我 · 团队 · 变革' },
      { label: '运营管理', path: 'operations.html', desc: '精益 · 供应链 · PDCA' },
      { label: '创业与创新', path: 'entrepreneurship.html', desc: '画布 · MVP · 增长' }
    ]
  },
  { label: '商业案例', path: 'cases.html' },
  { label: '书籍资源', path: 'books.html' },
  { label: '学习路线', path: 'roadmap.html' }
];

const icon = (paths) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

export const categories = {
  mba: {
    key: 'mba',
    name: 'MBA 入门',
    en: 'MBA Essentials',
    color: '#C6A56B',
    tagline: '从零开始，建立完整的商业知识坐标系',
    intro:
      'MBA（Master of Business Administration，工商管理硕士）的价值不在于一纸文凭，而在于一套完整的商业思维框架。本栏目回答最基础也最重要的问题：MBA 到底学什么、适合谁、如何在没有商学院环境的情况下系统自学。我们把商学院两年的核心知识拆解为可以自学的模块，帮助你用一年时间建立起管理者的知识底座。',
    topics: ['MBA 与 EMBA 的区别', '核心课程体系', '知识体系地图', '自学计划制定', '常见学习误区', '学历学位与证书'],
    icon: icon('<path d="M2 4h7a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5H22z"/>')
  },
  emba: {
    key: 'emba',
    name: 'EMBA 进阶',
    en: 'Executive MBA',
    color: '#8C6D3F',
    tagline: '面向决策者的战略、治理与领导力修炼',
    intro:
      'EMBA（Executive MBA，高级管理人员工商管理硕士）面向已有多年管理经验的企业高管与创业者。它不再纠缠于工具的细节，而是聚焦企业级命题：战略如何取舍、治理如何制衡、资本如何运作、组织如何变革、接班人如何培养。本栏目以决策者的视角组织内容，每一篇都指向一个真实的高管决策场景。',
    topics: ['EMBA 教育目标', '战略决策方法', '公司治理体系', '董事会运作', '并购与整合', '资本运作', '企业传承', '组织变革'],
    icon: icon('<circle cx="12" cy="8" r="5"/><path d="M8.5 12.5 7 22l5-3 5 3-1.5-9.5"/>')
  },
  management: {
    key: 'management',
    name: '管理学基础',
    en: 'Management Fundamentals',
    color: '#1C3856',
    tagline: '计划、组织、领导、控制——管理者的基本功',
    intro:
      '管理学是所有商业知识的底座。无论技术如何变化，管理的四大职能——计划、组织、领导、控制——始终是管理者每天在做的事。本栏目从经典管理理论出发，讲清组织结构如何设计、目标如何落地、决策如何做出，帮助新任管理者完成从"业务能手"到"团队管理者"的关键转身。',
    topics: ['管理四大职能', '组织结构设计', '管理幅度与层级', '目标管理 MBO', 'OKR 与 KPI', '决策理论', '系统思维', '管理者能力模型'],
    icon: icon('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>')
  },
  strategy: {
    key: 'strategy',
    name: '战略管理',
    en: 'Strategic Management',
    color: '#2563A8',
    tagline: '在不确定的环境中做出确定的取舍',
    intro:
      '战略的本质是取舍：在有限资源下，选择做什么、更重要的是不做什么。本栏目系统讲解战略分析的经典工具——SWOT、PESTEL、波特五力、价值链——以及竞争战略的三大路线与战略执行的落地方法。每个模型都配有完整的分析步骤、行业案例与可直接使用的分析表格。',
    topics: ['企业战略的本质', 'SWOT 分析', 'PESTEL 分析', '波特五力模型', '价值链分析', '核心竞争力', '蓝海战略', '成本领先与差异化', '战略地图与平衡计分卡'],
    icon: icon('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/>')
  },
  finance: {
    key: 'finance',
    name: '财务管理',
    en: 'Corporate Finance',
    color: '#0E7C66',
    tagline: '用数字读懂企业的真实经营状况',
    intro:
      '财务是商业的通用语言。看不懂三张报表，就无法真正理解一家企业；不理解现金流，就可能在盈利的表象下走向破产。本栏目从资产负债表、利润表、现金流量表讲起，覆盖财务比率、杜邦分析、预算与成本、盈亏平衡、NPV 与 IRR 估值方法，全部配有可动手演算的模拟数据。',
    topics: ['三大财务报表', '报表勾稽关系', '毛利率与净利率', 'ROE 与杜邦分析', '预算管理', '成本控制', '盈亏平衡分析', '现金流管理', 'NPV 与 IRR', '企业估值'],
    icon: icon('<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/><circle cx="7" cy="15" r="0.8"/><circle cx="11" cy="10" r="0.8"/><circle cx="14" cy="13" r="0.8"/><circle cx="19" cy="6" r="0.8"/>')
  },
  marketing: {
    key: 'marketing',
    name: '市场营销',
    en: 'Marketing Management',
    color: '#B4690E',
    tagline: '从洞察用户到占领心智的完整方法论',
    intro:
      '营销不是打广告，而是"识别并满足需求，同时创造利润"的完整过程。本栏目以 STP 战略与 4P/4C 组合为主线，讲解品牌定位、用户画像、消费者行为、定价策略与数字增长，帮助你建立从市场洞察到营销落地的系统能力，而不是零散的技巧堆砌。',
    topics: ['营销管理框架', 'STP 战略', '4P 与 4C', '品牌定位', '用户画像', '市场调研', '消费者行为', '产品生命周期', '定价策略', '渠道与数字营销'],
    icon: icon('<path d="M3 11v3a1 1 0 0 0 1 1h2l4 5V5L6 10H4a1 1 0 0 0-1 1z"/><path d="M14 8a5 5 0 0 1 0 8"/><path d="M17.5 5a9.5 9.5 0 0 1 0 14"/>')
  },
  hr: {
    key: 'hr',
    name: '组织与人力资源',
    en: 'OB & Human Resources',
    color: '#7C4D8B',
    tagline: '理解人的行为，激活组织的力量',
    intro:
      '企业之间的竞争，最终是组织能力的竞争。组织行为学研究人在组织中的动机、情绪与协作规律；人力资源管理则把这些规律转化为招聘、绩效、薪酬与培养的制度设计。本栏目讲透马斯洛、双因素、期望与公平四大激励理论，并给出绩效管理与组织文化建设的实操方法。',
    topics: ['组织行为学框架', '需求层次理论', '双因素理论', '期望与公平理论', '团队建设', '组织文化', '人才招聘', '绩效管理', '薪酬激励', '组织变革'],
    icon: icon('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17.5" cy="9.5" r="2.5"/><path d="M16 15.5a5 5 0 0 1 5.5 4.5"/>')
  },
  leadership: {
    key: 'leadership',
    name: '领导力',
    en: 'Leadership',
    color: '#8C6D3F',
    tagline: '从管理自己，到领导团队，再到推动组织变革',
    intro:
      '领导力不是职位赋予的光环，而是一组可以练习的行为：设定方向、凝聚人心、培养他人、承担结果。本栏目沿着“自我领导—团队领导—组织领导”的阶梯展开，讨论管理者如何完成角色转身、如何建立信任、如何做艰难决策，以及高管如何在变革中保持组织定力。它与组织行为学互为表里：一个研究规律，一个训练行动。',
    topics: ['领导力阶梯', '管理者角色转身', '信任与授权', '反馈与辅导', '艰难对话', '高管领导力', '变革领导力', '继任与传承'],
    icon: icon('<path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 8.7l5.4-.8z"/><path d="M5 21h14"/>')
  },
  operations: {
    key: 'operations',
    name: '运营管理',
    en: 'Operations Management',
    color: '#4A6B8A',
    tagline: '让效率、质量与成本在同一套系统中兼得',
    intro:
      '运营管理关注价值是如何被高效、稳定地交付出来的。从丰田生产方式到六西格玛，从供应链协同到 PDCA 持续改进，运营的核心命题始终如一：消除浪费、减少波动、加快流动。本栏目把制造业沉淀百年的方法论翻译为服务业与互联网团队也能使用的实操工具。',
    topics: ['运营管理框架', '供应链管理', '库存管理', '精益管理', '六西格玛', 'PDCA 循环', '流程优化', '项目管理', '质量管理', '效率分析'],
    icon: icon('<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1.11 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.09a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.09a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z"/>')
  },
  entrepreneurship: {
    key: 'entrepreneurship',
    name: '创业与创新',
    en: 'Entrepreneurship & Innovation',
    color: '#B0413E',
    tagline: '在资源约束下验证机会、构建商业模式',
    intro:
      '创业不是赌博，而是一套用最小成本验证假设的科学方法。本栏目围绕商业模式画布、产品市场匹配（PMF）、最小可行产品（MVP）与增长融资展开，同时覆盖股权设计、现金流管理与数字化转型等创业者最容易踩坑的领域，让每一个商业假设都能被低成本地检验。',
    topics: ['商业模式画布', '商业计划书', '创业团队', 'PMF 产品市场匹配', 'MVP 最小可行产品', '用户增长', '创业融资', '股权设计', '现金流生存', '创新管理与数字化'],
    icon: icon('<path d="M12 2c3.5 2 5 5.5 5 9l-2.5 2.5h-5L7 11c0-3.5 1.5-7 5-9z"/><circle cx="12" cy="9" r="1.6"/><path d="M9.5 13.5 6 17l2 .5L7 21l3.5-3M14.5 13.5 18 17l-2 .5 1 3.5-3.5-3"/>')
  },
  cases: {
    key: 'cases',
    name: '商业案例',
    en: 'Business Case Studies',
    color: '#10243A',
    tagline: '在真实企业的成败中检验管理理论',
    intro:
      '案例是商学院最重要的教学法：把理论放回真实的商业情境，看它如何解释成败、指导决策。本栏目基于公开信息撰写教学案例，覆盖华为、小米、海底捞、丰田与奈飞五家企业，每篇都明确提出管理问题、套用分析框架、给出可迁移的启示与讨论题。涉及数字处均明确标注为教学模拟数据。',
    topics: ['华为研发投入', '小米生态链', '海底捞组织激励', '丰田精益生产', '奈飞战略转型'],
    icon: icon('<rect x="2.5" y="7" width="19" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M2.5 12.5h19"/><path d="M10.5 12.5v2h3v-2"/>')
  }
};

export const knowledgeOrder = ['management', 'strategy', 'finance', 'marketing', 'hr', 'leadership', 'operations', 'entrepreneurship'];

export const models = [
  { name: 'SWOT 分析', en: 'Strengths · Weaknesses · Opportunities · Threats', diagram: 'swot.svg', article: 'swot-analysis.html', desc: '内外因素交叉，导出四类战略选择' },
  { name: 'PESTEL 分析', en: 'Macro Environment Scan', diagram: 'pestel.svg', article: 'pestel-analysis.html', desc: '六维扫描宏观环境的变化信号' },
  { name: '波特五力模型', en: "Porter's Five Forces", diagram: 'porter-five-forces.svg', article: 'porter-five-forces.html', desc: '判断行业结构与盈利潜力' },
  { name: '波士顿矩阵', en: 'BCG Growth-Share Matrix', diagram: 'bcg-matrix.svg', article: 'competitive-strategies.html', desc: '用增长率与份额管理业务组合' },
  { name: '商业模式画布', en: 'Business Model Canvas', diagram: 'business-model-canvas.svg', article: 'business-model-canvas.html', desc: '九个模块讲清一门生意的逻辑' },
  { name: 'STP 营销模型', en: 'Segmentation · Targeting · Positioning', diagram: 'stp.svg', article: 'stp-strategy.html', desc: '细分、选择、定位三步锁定市场' },
  { name: '4P 营销组合', en: 'Product · Price · Place · Promotion', diagram: 'marketing-4p.svg', article: 'marketing-4p-4c.html', desc: '把定位翻译成可执行的组合动作' },
  { name: 'PDCA 循环', en: 'Plan · Do · Check · Act', diagram: 'pdca.svg', article: 'pdca-continuous-improvement.html', desc: '让改进成为组织的日常习惯' },
  { name: '杜邦分析', en: 'DuPont Analysis', diagram: 'dupont.svg', article: 'roe-dupont-analysis.html', desc: '把 ROE 拆解为三个经营杠杆' },
  { name: '企业价值链', en: 'Value Chain', diagram: 'value-chain.svg', article: 'value-chain-analysis.html', desc: '定位成本与差异化的真实来源' }
];

export const templates = [
  { file: 'swot-analysis-template.md', name: 'SWOT 战略分析工作表', desc: '四象限清单 + 交叉战略推导表，附填写示例与引导问题。', icon: '◇' },
  { file: 'okr-template.csv', name: 'OKR 制定与复盘表', desc: '目标、关键结果、信心指数、周进度与季度评分结构。', icon: '◎' },
  { file: 'monthly-budget-template.csv', name: '部门月度预算跟踪表', desc: '预算 / 实际 / 差异 / 差异率四栏结构，含差异分析口径。', icon: '▤' },
  { file: 'meeting-notes-template.md', name: '高效会议纪要模板', desc: '决议、行动项、负责人、截止日四要素，杜绝"开会没结论"。', icon: '✎' },
  { file: 'business-plan-outline.md', name: '商业计划书写作大纲', desc: '12 个章节的完整提纲，每节附投资人真正关心的问题。', icon: '▣' }
];