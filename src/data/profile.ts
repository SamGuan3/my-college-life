export interface ProfileStat {
  value: string
  label: string
}

export interface CapabilityGroup {
  title: string
  summary: string
  items: string[]
}

export interface AwardItem {
  id: number
  year: string
  title: string
  description: string
  level: string
}

export interface ProjectItem {
  id: number
  slug: string
  title: string
  shortTitle: string
  summary: string
  description: string
  image: string
  gallery?: string[]
  galleryLabels?: string[]
  techStack: string[]
  category: '数据与数仓' | '金融量化' | '全栈开发' | '实践项目'
  status: '已完成' | '持续迭代'
  time: string
  role: string
  highlight: string
  metrics: string[]
  details: string[]
  featured?: boolean
}

export const profile = {
  name: '关山',
  school: '广东技术师范大学',
  major: '数据科学与大数据技术',
  degree: '2024 – 2028 本科',
  city: '广州',
  gpa: '3.92 / 5.0',
  rank: '综合测评前 1%',
  intro: '专注数据工程、量化分析与 Web 应用开发。习惯把复杂问题拆解清楚，做成可靠、可验证的作品。',
  avatar: '/id-photo.webp',
  wechatQr: '/wechat-qr.webp',
  resumeUrl: '/简历.docx',
  resumeFilename: '关山-简历.docx',
  contact: {
    phone: '13352688132',
    phoneMasked: '133-****-8132',
    email: '3462343313@qq.com',
    wechat: 'Guansss_',
    github: 'https://github.com/SamGuan3',
    githubHandle: 'github.com/SamGuan3',
    location: '广东 · 广州'
  },
  aboutParagraphs: [
    '目前就读于广东技术师范大学数据科学与大数据技术专业，综合测评专业排名前 1%，同时在备考 CFA 特许金融分析师。',
    '平时主要围绕两个方向做积累：一是数据底座与分析建模，从采集、清洗、五层数仓到可视化看板与量化研究；二是把分析与交互能力真正落成完整的 Web 产品。'
  ],
  courses: [
    '行业大数据分析',
    'Python 数据挖掘',
    'Web 全栈开发',
    '概率论与数理统计',
    'MySQL 与数仓建模',
    'NoSQL / MongoDB',
    '数学建模'
  ]
}

export const capabilities: CapabilityGroup[] = [
  {
    title: '数仓与商业分析',
    summary: '能够完成从原始数据清洗、ODS→ADS 分层建模、口径核对到交互式 BI 看板的全流程交付。',
    items: ['MySQL 8.0', '五层数仓建模', 'Apache Superset', 'PowerBI', 'Python ETL']
  },
  {
    title: '量化与金融投研',
    summary: '结合 CFA 财报估值框架与统计建模方法，开展公司财务拆解、回归归因与策略回测分析。',
    items: ['Pandas / NumPy', '回归与聚类', 'Backtrader', 'CFA 估值分析', 'CET-6 562']
  },
  {
    title: '全栈与 AI 工具',
    summary: '具备前后台完整 Web 系统开发与数据库事务设计经验，擅长结合 AI 工具提升开发与分析效率。',
    items: ['Java 17 / Servlet', 'Vue 3 / TypeScript', 'ECharts', 'MongoDB', 'AI 导购与工作流']
  }
]

export const awards: AwardItem[] = [
  {
    id: 1,
    year: '2025.10',
    title: '第十五届「挑战杯」校级一等奖',
    description: '校园快递派送小程序核心数据架构成员',
    level: '一等奖'
  },
  {
    id: 2,
    year: '2025.05',
    title: '蓝桥杯全国软件大赛 省级三等奖',
    description: 'C/C++ 程序设计大学组',
    level: '省三等奖'
  },
  {
    id: 3,
    year: '2025.05',
    title: '阿里巴巴「云工开物」AI 实训优秀学员',
    description: '阿里云 AI 应用开发与数据实训营',
    level: '优秀学员'
  },
  {
    id: 4,
    year: '2025.03',
    title: '布莱德曼杯数学建模大赛 金奖',
    description: '数学建模与量化求解竞赛',
    level: '金奖'
  },
  {
    id: 5,
    year: '2025',
    title: '校优秀三好学生',
    description: 'GPA 3.92/5.0，综合测评专业前 1%',
    level: '前 1%'
  },
  {
    id: 6,
    year: '2025',
    title: '校田径运动会长跑冠军',
    description: '长期坚持长跑训练',
    level: '冠军'
  }
]

export const projects: ProjectItem[] = [
  {
    id: 1,
    slug: 'ev-charging-power-warehouse',
    title: '充换电服务业用电画像',
    shortTitle: '五层数仓与 Superset 看板',
    summary: '基于供电局月报场景，构建 ODS→ADS 五层数仓与 16 图交互看板，完成 30 天行业用电建模与气象对照。',
    description:
      '以供电局分行业用电月报为业务背景，聚焦「IF5101 充换电服务业」。融合 6.8 万条电表日行度数据与 Python 拉取的 Open-Meteo 6 城逐日气象数据，按 ODS→DIM→DWD→DWS→ADS 五层数仓编写 76 条可溯源 SQL，并用 Apache Superset 搭建包含 16 张图表、6 个全局过滤器的交互分析看板。',
    image: '/project-ev-dashboard.webp',
    gallery: [
      '/project-ev-dashboard.webp',
      '/project-ev-trend.webp',
      '/project-ev-hierarchy.webp',
      '/project-ev-structure.webp',
      '/project-ev-weather.webp'
    ],
    galleryLabels: ['看板总览', '30 天电量趋势', '行业层级结构', '头腰尾集中度', '6 城气温对照'],
    techStack: ['MySQL 数仓', 'ODS→ADS', 'Superset', 'Python', 'Open-Meteo'],
    category: '数据与数仓',
    status: '已完成',
    time: '2026.12',
    role: '独立完成',
    highlight: '2,283.12 万 kWh · 76 条溯源 SQL · 16 图看板',
    metrics: ['30 天结算电量 2,283.12 万 kWh', '76 条分层溯源 SQL', '16 张图表 + 6 个联动过滤器'],
    details: [
      '完成 01_ods 至 05_ads 五层数仓脚本，明确主表口径并内置逐层对账校验 SQL。',
      '通过 Python 接入 Open-Meteo 公开气象接口，补充 6 个参照城市 32 天气温与度日数（CDD18）维度。',
      '测算出 83 个主表测点日均用电 76.10 万 kWh（占父级门类 39.34%、全行业 6.68%），头部 12 个测点贡献 48.25%，周末负荷最稳（CV 1.54%）。',
      '在 Superset 搭建完整交互看板，所有指标均支持回溯到对应 ADS 字段与 SQL 编号。'
    ],
    featured: true
  },
  {
    id: 2,
    slug: 'guashark-wear-ecommerce',
    title: '呱鲨衣橱 GuaShark Wear',
    shortTitle: '全栈服装电商与小呱 AI 客服',
    summary: '基于 JavaWeb 分层架构的前后台服装零售系统，收录 64 款实采商品，内置离线规则式 AI 穿搭客服「小呱」。',
    description:
      '采用 Jakarta Servlet 6.0、JSP/JSTL 3.0 与 MySQL 8.0（支持自动降级 H2 内存库）构建的完整服装电商网站。涵盖逛店筛选、尺码联动对照表、事务防超卖下单、订单流转与 ECharts 后台经营看板，并自研可离线运行的「小呱」智能选码与穿搭导购客服。',
    image: '/project-guashark-home.webp',
    gallery: [
      '/project-guashark-home.webp',
      '/project-guashark-ai.webp',
      '/project-guashark-admin.webp'
    ],
    galleryLabels: ['商城首页', '小呱 AI 选码客服', '后台 ECharts 看板'],
    techStack: ['Java 17', 'Jakarta Servlet', 'JSP / JSTL', 'MySQL / H2', 'ECharts'],
    category: '全栈开发',
    status: '已完成',
    time: '2026.12',
    role: '全栈研发',
    highlight: '64 款实采商品 · 事务防超卖 · 本地 AI 导购',
    metrics: ['64 款实采商品 / 403 行尺码', '事务扣库存与 H2 自动降级', '小呱多轮上下文选码导购'],
    details: [
      '严格按 Filter 链 → Servlet → Service → DAO 分层实现，7 张表满足 3NF，使用数据库事务与条件更新防止超卖。',
      '自研本地规则式客服「小呱」，支持尺码测量查询、身高体重选码、风格/功能/预算推荐、否定排除与前后端同步会话重置。',
      '通过 Python 实采安踏官方商城 64 款成人服饰，商品详情页支持点击尺码胶囊联动高亮下方尺码表对应行。',
      '后台集成安全图片上传校验、商品/分类/订单/用户管理，以及 ECharts 近 7 日销售、订单状态与库存预警看板。'
    ]
  },
  {
    id: 3,
    slug: 'vocational-data-mining',
    title: '职业教育全流程数据挖掘研究',
    shortTitle: '十万级样本采集与回归建模',
    summary: '独立采集近 10 万份职业教育数据，完成非结构化文本清洗、特征量化转换与回归归因分析。',
    description:
      '独立完成端到端数据挖掘流程。编写定向爬虫采集近 10 万份职业教育公开数据，完成脏数据清洗、文本关键词抽取与量化编码，构建回归模型开展量化分析。',
    image: '/project-aliyun.webp',
    techStack: ['Python', '网络爬虫', 'Pandas', '回归分析', 'Cursor'],
    category: '数据与数仓',
    status: '持续迭代',
    time: '2026.01 – 至今',
    role: '独立负责',
    highlight: '近 10 万样本 · 文本量化转换 · 回归归因',
    metrics: ['近 10 万份有效样本', '端到端自动化清洗脚本', '非结构化文本特征量化'],
    details: [
      '设计定向采集与断点续传脚本，稳定获取近 10 万份职业教育公开数据。',
      '制定文本清洗、关键词提取与指标编码规则，将原始文本转化为可建模特征矩阵。',
      '基于统计检验与回归模型输出趋势分析，并借助 AI 编程工具提高脚本迭代效率。'
    ]
  },
  {
    id: 4,
    slug: 'campus-express-miniapp',
    title: '校园快递派送小程序「即刻递」',
    shortTitle: '挑战杯校级一等奖项目',
    summary: '负责业务数据库设计与用户订单数据分析，支撑校园快递代取与派送流程迭代优化。',
    description:
      '在团队项目中负责核心数据库搭建与数据运营分析，结合 MySQL 与 NoSQL 管理订单、骑手与网点数据，并通过 Python 对订单高峰与楼栋分布进行聚类分析，获第十五届挑战杯校级一等奖。',
    image: '/project-delivery.webp',
    gallery: ['/project-delivery.webp', '/project-delivery-ui.webp'],
    galleryLabels: ['项目成果展示', '小程序界面'],
    techStack: ['微信小程序', 'MySQL', 'NoSQL', 'Python'],
    category: '全栈开发',
    status: '已完成',
    time: '2025.06 – 2025.10',
    role: '数据架构与运营分析',
    highlight: '挑战杯校级一等奖 · MySQL + NoSQL 架构',
    metrics: ['第十五届挑战杯校级一等奖', 'MySQL + NoSQL 混合设计', '订单时段与路线聚类优化'],
    details: [
      '完成核心业务实体建模与表结构设计，兼顾交易一致性与高频查询响应。',
      '使用 Python 分析历史下单时段与宿舍楼栋分布，为派单调度优化提供数据依据。',
      '完成项目汇报的数据支撑部分，最终获得挑战杯校级一等奖。'
    ]
  },
  {
    id: 5,
    slug: 'equity-research-fintech',
    title: '金融数据分析与证券投资实战',
    shortTitle: '行业估值研究与实盘竞赛',
    summary: '结合 CFA 估值框架完成蜜雪冰城 IPO、立讯精密等标的投研分析，获国泰君安证券实盘大赛优胜奖。',
    description:
      '运用 CFA 财务分析与估值知识开展公司与行业研究，与团队共同完成蜜雪冰城 IPO、立讯精密等标的的财务拆解与估值分析，并在国泰君安证券实盘大赛中获得优胜奖。',
    image: '/project-mixue.webp',
    techStack: ['CFA 估值', '财报分析', '量化研究', '行业调研'],
    category: '金融量化',
    status: '已完成',
    time: '2025.03 – 2025.12',
    role: '投研与量化分析',
    highlight: '国泰君安大赛优胜奖 · 多标的估值分析',
    metrics: ['国泰君安证券实盘大赛优胜奖', '蜜雪冰城 IPO / 立讯精密估值', 'CFA 框架实战落地'],
    details: [
      '围绕行业格局、单店模型、供应链能力与核心财务指标搭建分析模板。',
      '参与完成蜜雪冰城 IPO 与立讯精密等标的的盈利预测与敏感性测算。',
      '将研究结论与仓位风控纪律结合，在证券实战竞赛中获得优胜奖。'
    ]
  },
  {
    id: 6,
    slug: 'ai-assisted-plane-game',
    title: 'Python 飞机大战',
    shortTitle: 'AI 辅助面向对象开发实践',
    summary: '基于 Pygame 与 Cursor 协作开发的桌面小游戏，实现完整游戏循环、碰撞检测与模块化重构。',
    description:
      '基于 Python 与 Pygame 完成的编程实践项目，借助 Cursor 辅助模块拆解与代码重构，实现战机控制、弹幕、碰撞判定、波次节奏与得分反馈。',
    image: '/project-plane.webp',
    techStack: ['Python', 'Pygame', 'Cursor'],
    category: '实践项目',
    status: '已完成',
    time: '2025',
    role: '独立开发',
    highlight: '面向对象重构 · 完整碰撞与得分系统',
    metrics: ['面向对象模块化设计', '完整碰撞检测与关卡节奏', 'AI 辅助调试实践'],
    details: [
      '采用面向对象结构拆分战机、敌机、子弹与道具模块，便于扩展。',
      '完成碰撞检测、得分统计与难度递进逻辑。',
      '沉淀 AI 辅助编码与重构的实战经验。'
    ]
  }
]

export const heroStats: ProfileStat[] = [
  { value: '3.92', label: '专业绩点' },
  { value: '前 1%', label: '综合测评' },
  { value: `${projects.length}`, label: '实践项目' },
  { value: `${awards.length}`, label: '竞赛荣誉' }
]
