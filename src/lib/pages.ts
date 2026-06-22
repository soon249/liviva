import type { Locale } from "./dictionaries";

/* ---------------- Neutral structured data ---------------- */

export const OFFICES: { city: Record<Locale, string>; lines: string[]; tag: Record<Locale, string> }[] = [
  {
    city: { zh: "柔佛新山 · 总部", en: "Johor Bahru · Headquarters", ms: "Johor Bahru · Ibu Pejabat" },
    tag: { zh: "总部", en: "HQ", ms: "Ibu Pejabat" },
    lines: ["Wisma LIVIVA, #20, Block B, Permas Mall,", "Jalan Permas Utara, Bandar Baru Permas Jaya,", "81750 Johor Bahru, Johor."],
  },
  {
    city: { zh: "吉隆坡 · 商务中心", en: "Kuala Lumpur · Business Centre", ms: "Kuala Lumpur · Pusat Perniagaan" },
    tag: { zh: "KL", en: "KL", ms: "KL" },
    lines: ["2-3, Jalan Merbah 1, Bandar Puchong Jaya,", "47170 Puchong, Selangor."],
  },
  {
    city: { zh: "槟城 · 商务中心", en: "Penang · Business Centre", ms: "Pulau Pinang · Pusat Perniagaan" },
    tag: { zh: "槟城", en: "PG", ms: "PG" },
    lines: ["No. 2, Lebuh Pantai, George Town,", "10300 George Town, Pulau Pinang."],
  },
];

export const CLIENTS = [
  "Agricode Green",
  "德美塑胶包装",
  "三星出入口",
  "商豪集团",
  "Dosca Brush",
  "Permas F&B",
  "JB Logistics",
  "Skudai Manufacturing",
  "Pasir Gudang Steel",
  "Tebrau Trading",
  "Mount Austin Retail",
  "Iskandar Construction",
];

/* ---------------- Service details (aligned with SERVICE_SLUGS) ---------------- */

export type ServiceDetail = {
  code: string;
  title: string;
  tagline: string;
  intro: string;
  benefits: string[];
  audience: string[];
};

export const SERVICE_DETAILS: Record<Locale, ServiceDetail[]> = {
  zh: [
    {
      code: "7S", title: "七大高效融资规划策略",
      tagline: "力威瓦独创的核心方法论",
      intro: "系统化的七大策略,帮助企业全面提升融资成功率,并把现金流与利润最大化。",
      benefits: ["提升银行与 DFI 的审批通过率", "优化财务报表与信用形象", "借力政府配套、软贷款与拨款", "现金流最大化与债务重组", "量身定制的融资蓝图"],
      audience: ["寻求扩张资金的中小企业", "被银行拒贷过的企业主", "希望降低融资成本的公司"],
    },
    {
      code: "BRM", title: "企业风险管理",
      tagline: "未雨绸缪,稳健经营",
      intro: "识别、评估并化解经营中的财务与运营风险,让企业在波动市场中保持韧性。",
      benefits: ["全面的风险评估与诊断", "应急与持续经营计划", "现金流与债务风险防控", "合规与治理优化", "关键人风险与保障安排"],
      audience: ["快速扩张中的企业", "依赖单一客户/供应商的公司", "希望提升抗风险能力的企业主"],
    },
    {
      code: "Tax", title: "审计·会计·税务规划",
      tagline: "合规、清晰、可融资",
      intro: "专业的账务、审计与税务筹划,既合规又能优化财务结构、为融资加分。",
      benefits: ["规范的账务与审计准备", "合法节税与税务筹划", "GST/SST 合规处理", "可融资的财务报表优化", "公司秘书与申报支持"],
      audience: ["账务不规范的中小企业", "准备申请贷款的公司", "需要税务优化的企业主"],
    },
    {
      code: "BC", title: "商业教练",
      tagline: "陪伴式辅导,突破瓶颈",
      intro: "由资深教练陪伴企业家,厘清战略、提升执行力,突破成长瓶颈。",
      benefits: ["一对一战略陪跑", "商业模式与增长诊断", "团队与领导力提升", "目标拆解与执行追踪", "顶级 CEO 战略营"],
      audience: ["遇到增长瓶颈的企业主", "二代接班人", "希望系统化管理的团队"],
    },
    {
      code: "PPD", title: "巅峰表现发展",
      tagline: "激发团队与领导者的最佳状态",
      intro: "通过培训与激励课程,提升团队执行力、心态与领导力,让组织发挥最大潜能。",
      benefits: ["定制化企业培训", "激励与心态建设", "领导力与沟通提升", "互动式学习体验", "可衡量的成长成果"],
      audience: ["希望提升团队战力的企业", "管理层与销售团队", "正在转型的组织"],
    },
    {
      code: "FP", title: "财务规划",
      tagline: "企业与个人的全方位理财",
      intro: "为企业主与个人提供资产配置、风险保障与传承规划,实现财富稳健增长。",
      benefits: ["个人与企业资产规划", "风险保障与保险配置", "退休与传承安排", "现金流与投资规划", "企业主财务健检"],
      audience: ["企业主与高管", "希望财富传承的家族", "需要系统理财的个人"],
    },
    {
      code: "TM", title: "商标与专利注册",
      tagline: "保护品牌与知识产权",
      intro: "协助企业完成商标与专利注册,保护品牌资产,巩固长期竞争优势。",
      benefits: ["商标检索与注册", "专利申请支持", "品牌资产保护", "知识产权策略咨询", "跨境注册指引"],
      audience: ["拥有自有品牌的企业", "研发型公司", "计划扩张海外的企业"],
    },
  ],
  en: [
    {
      code: "7S", title: "7 Strategies of Financing Planning",
      tagline: "LIVIVA's signature methodology",
      intro: "A systematic seven-strategy framework that maximizes your financing success, cash flow and profit.",
      benefits: ["Higher approval rates with banks & DFIs", "Stronger financial statements & credit profile", "Leverage government schemes, soft loans & grants", "Cash flow maximization & debt restructuring", "A tailored financing blueprint"],
      audience: ["SMEs seeking expansion capital", "Owners previously rejected by banks", "Companies wanting lower financing costs"],
    },
    {
      code: "BRM", title: "Business Risk Management",
      tagline: "Plan ahead, operate resiliently",
      intro: "Identify, assess and mitigate financial and operational risks so your business stays resilient in volatile markets.",
      benefits: ["Comprehensive risk assessment", "Contingency & business continuity plans", "Cash flow & debt risk control", "Compliance & governance optimization", "Key-person risk & protection"],
      audience: ["Rapidly scaling businesses", "Companies reliant on single client/supplier", "Owners building resilience"],
    },
    {
      code: "Tax", title: "Audit, Accounting & Tax Planning",
      tagline: "Compliant, clear, financeable",
      intro: "Professional bookkeeping, audit and tax planning that stays compliant while strengthening your finances for financing.",
      benefits: ["Proper bookkeeping & audit readiness", "Legitimate tax savings & planning", "GST/SST compliance", "Financeable financial statements", "Company secretary & filing support"],
      audience: ["SMEs with disorganized accounts", "Companies preparing loan applications", "Owners needing tax optimization"],
    },
    {
      code: "BC", title: "Business Coaching",
      tagline: "Hands-on coaching to break through",
      intro: "Senior coaches partner with entrepreneurs to clarify strategy, lift execution and break growth bottlenecks.",
      benefits: ["One-on-one strategic coaching", "Business model & growth diagnosis", "Team & leadership development", "Goal breakdown & execution tracking", "Top CEO Strategic Camp"],
      audience: ["Owners hitting growth ceilings", "Second-generation successors", "Teams seeking systematization"],
    },
    {
      code: "PPD", title: "Peak Performance Development",
      tagline: "Unlock the best in teams & leaders",
      intro: "Training and motivation programs that elevate execution, mindset and leadership across your organization.",
      benefits: ["Customized corporate training", "Motivation & mindset building", "Leadership & communication", "Interactive learning experience", "Measurable growth outcomes"],
      audience: ["Companies boosting team performance", "Management & sales teams", "Organizations in transition"],
    },
    {
      code: "FP", title: "Financial Planning",
      tagline: "Holistic corporate & personal wealth",
      intro: "Asset allocation, protection and legacy planning for owners and individuals to grow wealth steadily.",
      benefits: ["Personal & corporate asset planning", "Risk protection & insurance", "Retirement & legacy arrangements", "Cash flow & investment planning", "Owner financial health-check"],
      audience: ["Business owners & executives", "Families planning succession", "Individuals needing structure"],
    },
    {
      code: "TM", title: "Trade Mark & Patent Registration",
      tagline: "Protect your brand & IP",
      intro: "We help register your trademarks and patents to protect brand assets and secure your long-term edge.",
      benefits: ["Trademark search & registration", "Patent application support", "Brand asset protection", "IP strategy advisory", "Cross-border registration guidance"],
      audience: ["Businesses with own brands", "R&D-driven companies", "Companies expanding overseas"],
    },
  ],
  ms: [
    {
      code: "7S", title: "7 Strategi Perancangan Pembiayaan",
      tagline: "Metodologi utama LIVIVA",
      intro: "Rangka kerja tujuh strategi yang memaksimumkan kejayaan pembiayaan, aliran tunai dan keuntungan anda.",
      benefits: ["Kadar kelulusan lebih tinggi dengan bank & DFI", "Penyata kewangan & profil kredit yang kukuh", "Manfaatkan skim kerajaan, pinjaman mudah & geran", "Pemaksimuman aliran tunai & penstrukturan hutang", "Pelan pembiayaan tersuai"],
      audience: ["PKS mencari modal pengembangan", "Pemilik yang pernah ditolak bank", "Syarikat mahu kos pembiayaan rendah"],
    },
    {
      code: "BRM", title: "Pengurusan Risiko Perniagaan",
      tagline: "Rancang awal, kekal mantap",
      intro: "Kenal pasti, nilai dan kurangkan risiko kewangan & operasi agar perniagaan kekal mantap dalam pasaran tidak menentu.",
      benefits: ["Penilaian risiko menyeluruh", "Pelan kontingensi & kesinambungan", "Kawalan risiko aliran tunai & hutang", "Pengoptimuman pematuhan & tadbir urus", "Risiko & perlindungan insan utama"],
      audience: ["Perniagaan berkembang pesat", "Syarikat bergantung pelanggan tunggal", "Pemilik membina daya tahan"],
    },
    {
      code: "Tax", title: "Audit, Perakaunan & Cukai",
      tagline: "Patuh, jelas, boleh dibiayai",
      intro: "Perakaunan, audit dan perancangan cukai profesional yang patuh sambil mengukuhkan kewangan untuk pembiayaan.",
      benefits: ["Perakaunan & kesediaan audit", "Penjimatan & perancangan cukai sah", "Pematuhan GST/SST", "Penyata kewangan boleh dibiayai", "Sokongan setiausaha syarikat"],
      audience: ["PKS dengan akaun tidak teratur", "Syarikat menyediakan permohonan pinjaman", "Pemilik perlukan pengoptimuman cukai"],
    },
    {
      code: "BC", title: "Bimbingan Perniagaan",
      tagline: "Bimbingan praktikal untuk menembusi halangan",
      intro: "Jurulatih kanan bekerjasama dengan usahawan untuk menjelaskan strategi dan meningkatkan pelaksanaan.",
      benefits: ["Bimbingan strategik satu-satu", "Diagnosis model & pertumbuhan", "Pembangunan pasukan & kepimpinan", "Pemecahan matlamat & jejak pelaksanaan", "Top CEO Strategic Camp"],
      audience: ["Pemilik menghadapi halangan pertumbuhan", "Pengganti generasi kedua", "Pasukan mahukan sistem"],
    },
    {
      code: "PPD", title: "Pembangunan Prestasi Puncak",
      tagline: "Lepaskan potensi pasukan & pemimpin",
      intro: "Program latihan dan motivasi yang meningkatkan pelaksanaan, minda dan kepimpinan organisasi anda.",
      benefits: ["Latihan korporat tersuai", "Pembinaan motivasi & minda", "Kepimpinan & komunikasi", "Pengalaman pembelajaran interaktif", "Hasil pertumbuhan boleh diukur"],
      audience: ["Syarikat meningkatkan prestasi pasukan", "Pengurusan & pasukan jualan", "Organisasi dalam peralihan"],
    },
    {
      code: "FP", title: "Perancangan Kewangan",
      tagline: "Kekayaan korporat & peribadi menyeluruh",
      intro: "Peruntukan aset, perlindungan dan perancangan warisan untuk pemilik dan individu menjana kekayaan.",
      benefits: ["Perancangan aset peribadi & korporat", "Perlindungan risiko & insurans", "Persaraan & pengaturan warisan", "Perancangan aliran tunai & pelaburan", "Pemeriksaan kesihatan kewangan pemilik"],
      audience: ["Pemilik perniagaan & eksekutif", "Keluarga merancang penggantian", "Individu perlukan struktur"],
    },
    {
      code: "TM", title: "Pendaftaran Cap Dagangan & Paten",
      tagline: "Lindungi jenama & harta intelek",
      intro: "Kami membantu mendaftar cap dagangan dan paten anda untuk melindungi aset jenama dan kelebihan jangka panjang.",
      benefits: ["Carian & pendaftaran cap dagangan", "Sokongan permohonan paten", "Perlindungan aset jenama", "Nasihat strategi IP", "Panduan pendaftaran rentas sempadan"],
      audience: ["Perniagaan berjenama sendiri", "Syarikat berasaskan R&D", "Syarikat berkembang ke luar negara"],
    },
  ],
};

/* ---------------- Page UI content ---------------- */

export type PageContent = {
  about: {
    title: string; subtitle: string; paragraphs: string[];
    vmvTitle: string;
    vmv: { label: string; title: string; text: string }[];
    awardsTitle: string; awardsSub: string; awards: { year: string; title: string }[];
  };
  team: { title: string; subtitle: string; viewProfile: string; close: string };
  servicesIndex: { title: string; subtitle: string };
  serviceLabels: { benefits: string; audience: string; all: string; cta: string; ctaSub: string };
  franchise: {
    title: string; subtitle: string;
    whyTitle: string; why: { title: string; text: string }[];
    blueprintsTitle: string; blueprintsSub: string;
    stepsTitle: string; steps: { title: string; text: string }[];
    franchiseesTitle: string; franchiseesSub: string;
    careerTitle: string; careerSub: string;
  };
  success: {
    title: string; subtitle: string;
    clientsTitle: string; clientsSub: string;
    industriesTitle: string; industries: string[];
    storiesTitle: string; storiesSub: string;
  };
  news: {
    title: string; subtitle: string; all: string;
    categories: { key: string; label: string; desc: string }[];
    items: { category: string; date: string; title: string; excerpt: string }[];
  };
  contact: {
    title: string; subtitle: string;
    infoTitle: string; hours: string; hunting: string; fax: string; email: string; callCentre: string;
    formTitle: string; formSub: string;
    steps: string[];
    fields: Record<string, string>;
    regTypes: string[];
    yes: string; no: string;
    next: string; back: string; submit: string;
    successTitle: string; successText: string;
    required: string;
  };
  common: { home: string; backHome: string; notFound: string };
};

export const PAGES: Record<Locale, PageContent> = {
  zh: {
    about: {
      title: "关于力威瓦",
      subtitle: "马来西亚领先的一站式商业与融资顾问集团,自 2008 年起助力企业成长。",
      paragraphs: [
        "力威瓦顾问集团（LIVIVA Advisory Group）成立于 2008 年,是受政府批准的特许经营企业（特许经营法 1998),并获得国内贸易及消费人事务部认可。",
        "我们获各大金融机构与发展金融机构（DFI）以及广大中小企业认可为专业且持牌的商业与融资顾问。总部设于柔佛新山,并在吉隆坡、槟城与沙巴设有 SME 中心。",
        "凭借「现金流最大化系统」,我们已成功协助数千家中小企业借力政府配套、伊斯兰方案、软贷款与拨款,实现利润与现金流的最大化。",
      ],
      vmvTitle: "愿景 · 使命 · 价值",
      vmv: [
        { label: "愿景", title: "世界级顾问公司", text: "成为为企业与个人提供一站式财务咨询与商业解决方案的世界级顾问公司。" },
        { label: "使命", title: "最实用的解决方案", text: "为客户提供最合适、最实用的方案,最大化其能力,助组织发挥最大潜能。" },
        { label: "价值", title: "客户利益至上", text: "致力培养各级团队领导力,永远把客户利益放在首位,持续改进、学习与分享。" },
      ],
      awardsTitle: "荣誉奖项",
      awardsSub: "多年来获得的认可与殊荣。",
      awards: [
        { year: "2017", title: "星洲企业楷模卓越服务奖" },
        { year: "2017", title: "大马百强卓越企业金鹰奖" },
        { year: "2017", title: "年度最具希望特许经营品牌" },
        { year: "2023", title: "元宵慈善捞生长寿宴 · 大马纪录" },
      ],
    },
    team: { title: "我们的团队", subtitle: "经验丰富的顾问、律师与会计专才,为你的企业保驾护航。", viewProfile: "查看简介", close: "关闭" },
    servicesIndex: { title: "我们的服务", subtitle: "一站式商业与融资顾问,涵盖企业成长的每个阶段。" },
    serviceLabels: { benefits: "核心价值", audience: "适合对象", all: "全部服务", cta: "想了解这项服务?", ctaSub: "填写免费预审,我们的顾问将尽快与你联系。" },
    franchise: {
      title: "加入力威瓦加盟事业",
      subtitle: "全国首个商业与融资顾问加盟计划,以可负担的投资开启你的专业创业舞台。",
      whyTitle: "为什么选择我们",
      why: [
        { title: "13 年验证平台", text: "历经 13 年验证的线上业务网络与系统支持。" },
        { title: "50+ 营销工具", text: "超过 50 种电子营销工具,助你快速获客。" },
        { title: "完整培训", text: "有效的顾问培训计划与随时待命的精诚团队。" },
        { title: "成长使命", text: "协助大马中小企业生存、维持并发展业务。" },
      ],
      blueprintsTitle: "抗疫七大蓝图（7B）",
      blueprintsSub: "「中小企业抗疫七大蓝图」与「七大高效融资策略」,助加盟商在危机中协助企业突围。",
      stepsTitle: "加盟流程",
      steps: [
        { title: "01 咨询了解", text: "联系我们,了解加盟模式与回报。" },
        { title: "02 评估匹配", text: "双向评估,确认理念与目标一致。" },
        { title: "03 签约培训", text: "完成签约并参加系统化培训。" },
        { title: "04 启动经营", text: "借力平台与团队,正式开展业务。" },
      ],
      franchiseesTitle: "加盟商分布",
      franchiseesSub: "我们的加盟商网络正遍布全马，欢迎你成为其中一员。",
      careerTitle: "职业机会",
      careerSub: "如果你热爱帮助企业成长,欢迎加入我们的专业团队。",
    },
    success: {
      title: "成功案例与客户见证",
      subtitle: "真实的客户故事,见证力威瓦如何助力企业突破成长。",
      clientsTitle: "合作客户",
      clientsSub: "我们服务过各行各业的中小企业。",
      industriesTitle: "服务行业",
      industries: ["制造业", "食品包装", "进出口贸易", "建筑工程", "物流运输", "零售", "科技研发", "农业生技"],
      storiesTitle: "客户见证",
      storiesSub: "来自企业家的真实反馈。",
    },
    news: {
      title: "新闻与活动",
      subtitle: "了解力威瓦的最新动态、活动与公益足迹。",
      all: "全部",
      categories: [
        { key: "release", label: "新闻发布", desc: "公司最新公告与媒体报道" },
        { key: "events", label: "活动·研讨会", desc: "讲座、研讨会与工作坊" },
        { key: "funtime", label: "欢乐时光", desc: "团队活动与文化点滴" },
        { key: "care", label: "因为我们关怀", desc: "公益与回馈社会" },
        { key: "videos", label: "视频", desc: "精选影片与访谈" },
        { key: "articles", label: "文章", desc: "SME 融资知识与洞见" },
      ],
      items: [
        { category: "care", date: "2026年6月21日", title: "2026 双亲节爱心布施慈善活动", excerpt: "携手善心人士走进四家安老院,为 168 位长者送上关怀与祝福。" },
        { category: "events", date: "2023", title: "元宵慈善捞生长寿宴 · 创大马纪录", excerpt: "最多长者参与的慈善捞生,获马来西亚纪录大全认证。" },
        { category: "release", date: "2017", title: "荣获星洲企业楷模卓越服务奖", excerpt: "力威瓦专业服务获业界肯定。" },
        { category: "release", date: "2017", title: "荣获大马百强卓越企业金鹰奖", excerpt: "跻身大马百强卓越企业行列。" },
        { category: "articles", date: "持续更新", title: "《成功融资》SME 融资指南", excerpt: "大马首本最实用的中小企业融资指南书。" },
        { category: "funtime", date: "全年", title: "团队培训与精诚活动", excerpt: "持续投入团队成长与企业文化建设。" },
      ],
    },
    contact: {
      title: "联系我们",
      subtitle: "填写免费预审,我们的专业顾问团队将尽快与你联系。",
      infoTitle: "联系方式",
      hours: "营业时间:9:30 - 18:30",
      hunting: "热线:07-386 9999",
      fax: "传真:07-386 9828",
      email: "Email:enquiry@liviva.com",
      callCentre: "SME 服务中心:1700 81 9828",
      formTitle: "在线预审 / 反馈表单",
      formSub: "填写以下信息以享受我们的预审顾问服务。",
      steps: ["基本资料", "企业信息", "融资需求"],
      fields: {
        name: "姓名", contact: "联系电话", email: "电子邮箱", address: "地址",
        company: "公司名称", regType: "注册类型", nature: "业务性质", products: "产品/服务",
        years: "经营年限", sales: "月均销售额", bankIn: "月均银行流水(贷方)",
        purpose: "贷款用途", amount: "贷款金额", ctos: "是否有 CTOS / CCRIS 问题?", message: "留言",
      },
      regTypes: ["独资", "合伙", "私人有限公司（Sdn Bhd）", "有限公司（Bhd）", "其他"],
      yes: "是", no: "否",
      next: "下一步", back: "上一步", submit: "提交预审",
      successTitle: "提交成功!",
      successText: "感谢你的填写,我们的顾问将尽快与你联系。",
      required: "必填项",
    },
    common: { home: "首页", backHome: "返回首页", notFound: "找不到页面" },
  },
  en: {
    about: {
      title: "About LIVIVA",
      subtitle: "Malaysia's leading one-stop business & financing advisory group, growing SMEs since 2008.",
      paragraphs: [
        "LIVIVA Advisory Group was established in 2008 and is a government-approved franchisor under the Franchise Act 1998, endorsed by the Ministry of Domestic Trade and Consumer Affairs.",
        "We are recognized by major Financial Institutions and Development Financial Institutions (DFIs) — and most importantly SMEs — as a professional, licensed business and financing consultant. Our HQ is in Johor Bahru, with SME centres in Kuala Lumpur, Penang and Sabah.",
        "Through our Cash Flow Maximization System, we have helped thousands of SMEs leverage government schemes, Islamic financing, soft loans and grants to maximize profit and cash flow.",
      ],
      vmvTitle: "Vision · Mission · Value",
      vmv: [
        { label: "Vision", title: "World-class consultancy", text: "To be the world-class consultancy providing one-stop financial advisory & business solutions for enterprises and individuals." },
        { label: "Mission", title: "Most practical solutions", text: "To deliver the most suitable and practical solutions that maximize our clients' capabilities and potential." },
        { label: "Value", title: "Clients first", text: "We develop leadership at every level, always put clients' interests first, and pursue continuous improvement, learning and sharing." },
      ],
      awardsTitle: "Awards & Recognition",
      awardsSub: "Honors earned over the years.",
      awards: [
        { year: "2017", title: "Sin Chew Business Service Excellence Award" },
        { year: "2017", title: "Malaysia 100 Golden Eagle Award" },
        { year: "2017", title: "Emerging Franchisor of The Year" },
        { year: "2023", title: "Charity 'Yee Sang' · Malaysia Book of Records" },
      ],
    },
    team: { title: "Our Team", subtitle: "Experienced consultants, lawyers and accountants safeguarding your business.", viewProfile: "View Profile", close: "Close" },
    servicesIndex: { title: "Our Services", subtitle: "One-stop business & financing advisory for every stage of growth." },
    serviceLabels: { benefits: "Key Benefits", audience: "Who It's For", all: "All Services", cta: "Interested in this service?", ctaSub: "Complete a free pre-assessment and our advisors will reach out shortly." },
    franchise: {
      title: "Join the LIVIVA Franchise",
      subtitle: "Malaysia's first business & financing advisory franchise — start your professional venture with an affordable investment.",
      whyTitle: "Why Choose Us",
      why: [
        { title: "13-Year Proven Platform", text: "A 13-year result-proven online business portal and system support." },
        { title: "50+ Marketing Tools", text: "Over 50 electronic marketing tools to win clients fast." },
        { title: "Complete Training", text: "Effective consultant training and an on-call synergy team." },
        { title: "Growth Mission", text: "Help Malaysian SMEs survive, sustain and grow their business." },
      ],
      blueprintsTitle: "7 Blueprints (7B)",
      blueprintsSub: "The \"7 Blueprints to fight against the pandemic\" and \"7 Strategies of Highly Effective Financing Planning\" empower franchisees to help businesses break through.",
      stepsTitle: "How to Join",
      steps: [
        { title: "01 Enquire", text: "Contact us to learn the model and returns." },
        { title: "02 Assess Fit", text: "A two-way assessment to align vision and goals." },
        { title: "03 Sign & Train", text: "Complete the agreement and systematic training." },
        { title: "04 Launch", text: "Leverage our platform and team to start operating." },
      ],
      franchiseesTitle: "Our Franchisees",
      franchiseesSub: "Our franchisee network is growing nationwide — become part of it.",
      careerTitle: "Career Opportunities",
      careerSub: "If you love helping businesses grow, join our professional team.",
    },
    success: {
      title: "Success & Stories",
      subtitle: "Real client stories showing how LIVIVA helps businesses break through.",
      clientsTitle: "Our Clients",
      clientsSub: "We have served SMEs across many industries.",
      industriesTitle: "Industries Served",
      industries: ["Manufacturing", "Food Packaging", "Import & Export", "Construction", "Logistics", "Retail", "Tech & R&D", "Agri-Biotech"],
      storiesTitle: "Testimonials",
      storiesSub: "Real feedback from entrepreneurs.",
    },
    news: {
      title: "News & Events",
      subtitle: "Stay up to date with LIVIVA's latest happenings, events and community work.",
      all: "All",
      categories: [
        { key: "release", label: "News Release", desc: "Latest announcements & media coverage" },
        { key: "events", label: "Events & Seminars", desc: "Talks, seminars and workshops" },
        { key: "funtime", label: "Fun Time", desc: "Team activities and culture" },
        { key: "care", label: "Because We Care", desc: "Charity and giving back" },
        { key: "videos", label: "Videos", desc: "Featured videos and interviews" },
        { key: "articles", label: "Articles", desc: "SME financing knowledge & insights" },
      ],
      items: [
        { category: "care", date: "21 Jun 2026", title: "Parents' Day Charity Drive 2026", excerpt: "Visiting four elderly homes with kind donors to care for 168 senior citizens." },
        { category: "events", date: "2023", title: "Charity 'Yee Sang' Banquet · Malaysia Book of Records", excerpt: "The most senior citizens in a charity 'Yee Sang' session, endorsed by MBR." },
        { category: "release", date: "2017", title: "Sin Chew Business Service Excellence Award", excerpt: "LIVIVA's professional service recognized by the industry." },
        { category: "release", date: "2017", title: "Malaysia 100 Golden Eagle Award", excerpt: "Ranked among Malaysia's 100 excellent enterprises." },
        { category: "articles", date: "Ongoing", title: "SME's Financing Guide Book", excerpt: "Malaysia's first most practical SME financing guide." },
        { category: "funtime", date: "Year-round", title: "Team Training & Synergy Activities", excerpt: "Continuous investment in team growth and company culture." },
      ],
    },
    contact: {
      title: "Contact Us",
      subtitle: "Complete a free pre-assessment and our advisory team will reach out shortly.",
      infoTitle: "Contact",
      hours: "Business Hours: 9:30am - 6:30pm",
      hunting: "Hunting Line: 07-386 9999",
      fax: "Fax: 07-386 9828",
      email: "Email: enquiry@liviva.com",
      callCentre: "SME Call Centre: 1700 81 9828",
      formTitle: "Online Enquiry / Feedback Form",
      formSub: "Fill in the details below to enjoy our pre-assessment advisory service.",
      steps: ["Basic Info", "Business Info", "Financing Needs"],
      fields: {
        name: "Name", contact: "Contact No.", email: "Email", address: "Address",
        company: "Company Name", regType: "Type of Registration", nature: "Nature of Business", products: "Products / Services",
        years: "Years in Business", sales: "Avg. Monthly Sales", bankIn: "Avg. Monthly Bank Credit",
        purpose: "Purpose of Loan", amount: "Loan Amount", ctos: "Any CTOS / CCRIS issue?", message: "Message",
      },
      regTypes: ["Sole Proprietor", "Partnership", "Sdn Bhd", "Bhd", "Others"],
      yes: "Yes", no: "No",
      next: "Next", back: "Back", submit: "Submit Pre-Assessment",
      successTitle: "Submitted!",
      successText: "Thank you. Our advisors will contact you as soon as possible.",
      required: "Required",
    },
    common: { home: "Home", backHome: "Back to Home", notFound: "Page not found" },
  },
  ms: {
    about: {
      title: "Tentang LIVIVA",
      subtitle: "Kumpulan khidmat nasihat perniagaan & pembiayaan sehenti terkemuka Malaysia sejak 2008.",
      paragraphs: [
        "LIVIVA Advisory Group ditubuhkan pada tahun 2008 dan merupakan pemfrancais yang diluluskan kerajaan di bawah Akta Francais 1998, disahkan oleh Kementerian Perdagangan Dalam Negeri dan Hal Ehwal Pengguna.",
        "Kami diiktiraf oleh Institusi Kewangan utama dan Institusi Kewangan Pembangunan (DFI) — dan yang terpenting PKS — sebagai perunding perniagaan & pembiayaan profesional berlesen. Ibu pejabat kami di Johor Bahru, dengan pusat PKS di Kuala Lumpur, Pulau Pinang dan Sabah.",
        "Melalui Sistem Pemaksimuman Aliran Tunai, kami telah membantu ribuan PKS memanfaatkan skim kerajaan, pembiayaan Islamik, pinjaman mudah dan geran untuk memaksimumkan keuntungan dan aliran tunai.",
      ],
      vmvTitle: "Visi · Misi · Nilai",
      vmv: [
        { label: "Visi", title: "Perunding bertaraf dunia", text: "Menjadi syarikat perunding bertaraf dunia yang menyediakan penyelesaian kewangan & perniagaan sehenti." },
        { label: "Misi", title: "Penyelesaian paling praktikal", text: "Menyampaikan penyelesaian paling sesuai dan praktikal yang memaksimumkan keupayaan dan potensi pelanggan." },
        { label: "Nilai", title: "Pelanggan diutamakan", text: "Kami membangunkan kepimpinan di setiap peringkat, sentiasa mengutamakan pelanggan, dan penambahbaikan berterusan." },
      ],
      awardsTitle: "Anugerah & Pengiktirafan",
      awardsSub: "Penghormatan yang diterima selama ini.",
      awards: [
        { year: "2017", title: "Anugerah Kecemerlangan Perkhidmatan Sin Chew" },
        { year: "2017", title: "Malaysia 100 Golden Eagle Award" },
        { year: "2017", title: "Pemfrancais Baharu Terbaik Tahun Ini" },
        { year: "2023", title: "'Yee Sang' Amal · Malaysia Book of Records" },
      ],
    },
    team: { title: "Pasukan Kami", subtitle: "Perunding, peguam dan akauntan berpengalaman memelihara perniagaan anda.", viewProfile: "Lihat Profil", close: "Tutup" },
    servicesIndex: { title: "Perkhidmatan Kami", subtitle: "Khidmat nasihat perniagaan & pembiayaan sehenti untuk setiap peringkat pertumbuhan." },
    serviceLabels: { benefits: "Manfaat Utama", audience: "Untuk Siapa", all: "Semua Perkhidmatan", cta: "Berminat dengan perkhidmatan ini?", ctaSub: "Lengkapkan penilaian awal percuma dan perunding kami akan menghubungi anda." },
    franchise: {
      title: "Sertai Francais LIVIVA",
      subtitle: "Francais khidmat nasihat perniagaan & pembiayaan pertama Malaysia — mulakan usaha anda dengan pelaburan berpatutan.",
      whyTitle: "Mengapa Pilih Kami",
      why: [
        { title: "Platform Terbukti 13 Tahun", text: "Portal perniagaan dalam talian terbukti selama 13 tahun." },
        { title: "50+ Alat Pemasaran", text: "Lebih 50 alat pemasaran elektronik untuk menarik pelanggan." },
        { title: "Latihan Lengkap", text: "Latihan perunding berkesan dan pasukan sinergi sedia membantu." },
        { title: "Misi Pertumbuhan", text: "Bantu PKS Malaysia bertahan, mengekal dan mengembangkan perniagaan." },
      ],
      blueprintsTitle: "7 Pelan Tindakan (7B)",
      blueprintsSub: "\"7 Pelan Tindakan melawan pandemik\" dan \"7 Strategi Perancangan Pembiayaan\" memperkasa francaisi membantu perniagaan.",
      stepsTitle: "Cara Menyertai",
      steps: [
        { title: "01 Pertanyaan", text: "Hubungi kami untuk memahami model dan pulangan." },
        { title: "02 Penilaian", text: "Penilaian dua hala untuk menyelaraskan visi dan matlamat." },
        { title: "03 Tandatangan & Latihan", text: "Lengkapkan perjanjian dan latihan bersistem." },
        { title: "04 Mula", text: "Manfaatkan platform dan pasukan kami untuk beroperasi." },
      ],
      franchiseesTitle: "Francaisi Kami",
      franchiseesSub: "Rangkaian francaisi kami berkembang di seluruh negara — sertai kami.",
      careerTitle: "Peluang Kerjaya",
      careerSub: "Jika anda suka membantu perniagaan berkembang, sertai pasukan profesional kami.",
    },
    success: {
      title: "Kejayaan & Kisah",
      subtitle: "Kisah pelanggan sebenar menunjukkan bagaimana LIVIVA membantu perniagaan menembusi halangan.",
      clientsTitle: "Pelanggan Kami",
      clientsSub: "Kami telah membantu PKS dalam pelbagai industri.",
      industriesTitle: "Industri Dibantu",
      industries: ["Pembuatan", "Pembungkusan Makanan", "Import & Eksport", "Pembinaan", "Logistik", "Runcit", "Teknologi & R&D", "Agri-Bioteknologi"],
      storiesTitle: "Testimoni",
      storiesSub: "Maklum balas sebenar daripada usahawan.",
    },
    news: {
      title: "Berita & Acara",
      subtitle: "Ikuti perkembangan terkini, acara dan kerja komuniti LIVIVA.",
      all: "Semua",
      categories: [
        { key: "release", label: "Siaran Berita", desc: "Pengumuman terkini & liputan media" },
        { key: "events", label: "Acara & Seminar", desc: "Ceramah, seminar dan bengkel" },
        { key: "funtime", label: "Masa Riadah", desc: "Aktiviti pasukan dan budaya" },
        { key: "care", label: "Kerana Kami Prihatin", desc: "Amal dan sumbangan masyarakat" },
        { key: "videos", label: "Video", desc: "Video pilihan dan temu bual" },
        { key: "articles", label: "Artikel", desc: "Pengetahuan & wawasan pembiayaan PKS" },
      ],
      items: [
        { category: "care", date: "21 Jun 2026", title: "Kempen Amal Hari Ibu Bapa 2026", excerpt: "Melawat empat rumah orang tua bersama penderma untuk menyantuni 168 warga emas." },
        { category: "events", date: "2023", title: "Jamuan 'Yee Sang' Amal · Malaysia Book of Records", excerpt: "Warga emas teramai dalam sesi 'Yee Sang' amal, disahkan MBR." },
        { category: "release", date: "2017", title: "Anugerah Kecemerlangan Perkhidmatan Sin Chew", excerpt: "Khidmat profesional LIVIVA diiktiraf industri." },
        { category: "release", date: "2017", title: "Malaysia 100 Golden Eagle Award", excerpt: "Tersenarai antara 100 perusahaan cemerlang Malaysia." },
        { category: "articles", date: "Berterusan", title: "Buku Panduan Pembiayaan PKS", excerpt: "Buku panduan pembiayaan PKS paling praktikal pertama di Malaysia." },
        { category: "funtime", date: "Sepanjang tahun", title: "Latihan Pasukan & Aktiviti Sinergi", excerpt: "Pelaburan berterusan dalam pertumbuhan pasukan dan budaya syarikat." },
      ],
    },
    contact: {
      title: "Hubungi Kami",
      subtitle: "Lengkapkan penilaian awal percuma dan pasukan kami akan menghubungi anda.",
      infoTitle: "Hubungi",
      hours: "Waktu Operasi: 9:30 pagi - 6:30 petang",
      hunting: "Talian: 07-386 9999",
      fax: "Faks: 07-386 9828",
      email: "Emel: enquiry@liviva.com",
      callCentre: "Pusat Panggilan PKS: 1700 81 9828",
      formTitle: "Borang Pertanyaan / Maklum Balas",
      formSub: "Isikan butiran di bawah untuk menikmati khidmat penilaian awal kami.",
      steps: ["Maklumat Asas", "Maklumat Perniagaan", "Keperluan Pembiayaan"],
      fields: {
        name: "Nama", contact: "No. Telefon", email: "Emel", address: "Alamat",
        company: "Nama Syarikat", regType: "Jenis Pendaftaran", nature: "Jenis Perniagaan", products: "Produk / Perkhidmatan",
        years: "Tempoh Beroperasi", sales: "Purata Jualan Bulanan", bankIn: "Purata Kredit Bank Bulanan",
        purpose: "Tujuan Pinjaman", amount: "Jumlah Pinjaman", ctos: "Ada masalah CTOS / CCRIS?", message: "Mesej",
      },
      regTypes: ["Milikan Tunggal", "Perkongsian", "Sdn Bhd", "Bhd", "Lain-lain"],
      yes: "Ya", no: "Tidak",
      next: "Seterusnya", back: "Kembali", submit: "Hantar Penilaian",
      successTitle: "Berjaya Dihantar!",
      successText: "Terima kasih. Perunding kami akan menghubungi anda secepat mungkin.",
      required: "Wajib diisi",
    },
    common: { home: "Utama", backHome: "Kembali ke Utama", notFound: "Halaman tidak dijumpai" },
  },
};
