export type Locale = "zh" | "en" | "ms";

export const LOCALES: { code: Locale; label: string; short: string }[] = [
  { code: "zh", label: "简体中文", short: "中" },
  { code: "en", label: "English", short: "EN" },
  { code: "ms", label: "Bahasa Malaysia", short: "MY" },
];

type NavChild = { label: string; href: string; desc?: string };
type NavItem = { label: string; href: string; mega?: boolean; children?: NavChild[] };

export type Dict = {
  nav: NavItem[];
  cta: { assess: string; services: string; contact: string; learn: string; readMore: string };
  hero: {
    badge: string;
    titleA: string;
    titleAccent: string;
    titleB: string;
    subtitle: string;
  };
  stats: { value: string; label: string }[];
  services: { sectionTitle: string; sectionSub: string; items: { code: string; title: string; desc: string }[] };
  method: { title: string; sub: string; points: { title: string; desc: string }[] };
  testimonials: { sectionTitle: string; sectionSub: string; items: { quote: string; name: string; role: string }[] };
  banks: { title: string; sub: string };
  news: { sectionTitle: string; sectionSub: string; items: { date: string; tag: string; title: string }[] };
  finalCta: { title: string; sub: string };
  footer: { tagline: string; contactTitle: string; address: string; hours: string; rights: string; quickLinks: string };
};

export const SERVICE_SLUGS = [
  "7-strategies",
  "risk-management",
  "tax-planning",
  "business-coaching",
  "peak-performance",
  "financial-planning",
  "trademark",
] as const;

const nav = (labels: {
  home: string; about: string; services: string; success: string; franchise: string; news: string; contact: string;
  aboutUs: string; team: string; vmv: string; awards: string;
  clients: string; testimonials: string; stories: string;
  join: string; recruit: string; career: string; franchisees: string; blueprints: string;
  newsRelease: string; events: string; funTime: string; weCare: string; videos: string; articles: string;
}): NavItem[] => [
  { label: labels.home, href: "/" },
  {
    label: labels.about,
    href: "/about",
    children: [
      { label: labels.aboutUs, href: "/about" },
      { label: labels.team, href: "/team" },
      { label: labels.vmv, href: "/about#vmv" },
      { label: labels.awards, href: "/about#awards" },
    ],
  },
  {
    label: labels.services,
    href: "/services",
    mega: true,
    children: [],
  },
  {
    label: labels.success,
    href: "/success",
    mega: true,
    children: [
      { label: labels.clients, href: "/success#clients", desc: "" },
      { label: labels.testimonials, href: "/success#testimonials", desc: "" },
      { label: labels.stories, href: "/success#stories", desc: "" },
    ],
  },
  {
    label: labels.franchise,
    href: "/franchise",
    children: [
      { label: labels.join, href: "/franchise" },
      { label: labels.recruit, href: "/franchise#recruit" },
      { label: labels.career, href: "/franchise#career" },
      { label: labels.franchisees, href: "/franchise#franchisees" },
      { label: labels.blueprints, href: "/franchise#blueprints" },
    ],
  },
  {
    label: labels.news,
    href: "/news",
    children: [
      { label: labels.newsRelease, href: "/news#release" },
      { label: labels.events, href: "/news#events" },
      { label: labels.funTime, href: "/news#funtime" },
      { label: labels.weCare, href: "/news#care" },
      { label: labels.videos, href: "/news#videos" },
      { label: labels.articles, href: "/news#articles" },
    ],
  },
  { label: labels.contact, href: "/contact" },
];

export const dictionaries: Record<Locale, Dict> = {
  zh: {
    nav: nav({
      home: "首页", about: "关于我们", services: "服务", success: "成功案例", franchise: "加盟", news: "新闻动态", contact: "联系我们",
      aboutUs: "公司简介", team: "我们的团队", vmv: "愿景·使命·价值", awards: "荣誉奖项",
      clients: "合作客户", testimonials: "客户见证", stories: "成功故事",
      join: "立即加入", recruit: "加盟招募", career: "职业机会", franchisees: "加盟商分布", blueprints: "抗疫七大蓝图",
      newsRelease: "新闻发布", events: "活动·研讨会", funTime: "欢乐时光", weCare: "因为我们关怀", videos: "视频", articles: "文章",
    }),
    cta: { assess: "免费预审", services: "了解服务", contact: "联系我们", learn: "了解更多", readMore: "阅读更多" },
    hero: {
      badge: "马来西亚领先的中小企业融资顾问",
      titleA: "助力中小企业",
      titleAccent: "释放融资潜能",
      titleB: "加速成长",
      subtitle:
        "自 2008 年起,力威瓦顾问集团以「现金流最大化系统」协助数千家中小企业,借力政府配套、伊斯兰方案与各类贷款,实现利润与现金流的最大化。",
    },
    stats: [
      { value: "18+", label: "年专业经验" },
      { value: "数千", label: "服务的中小企业" },
      { value: "40+", label: "合作金融机构" },
      { value: "3", label: "全国服务中心" },
    ],
    services: {
      sectionTitle: "我们的服务",
      sectionSub: "一站式商业与融资顾问,涵盖企业成长每个阶段的需求。",
      items: [
        { code: "7S", title: "七大高效融资规划策略", desc: "独创方法论,系统化提升企业融资成功率与现金流。" },
        { code: "BRM", title: "企业风险管理", desc: "识别与化解经营风险,保障企业稳健发展。" },
        { code: "Tax", title: "审计·会计·税务规划", desc: "合规的账务与税务筹划,优化企业财务结构。" },
        { code: "BC", title: "商业教练", desc: "陪伴式辅导,助企业家突破成长瓶颈。" },
        { code: "PPD", title: "巅峰表现发展", desc: "提升团队与领导者的执行力与状态。" },
        { code: "FP", title: "财务规划", desc: "企业与个人的全方位理财与资产规划。" },
        { code: "TM", title: "商标与专利注册", desc: "保护品牌与知识产权,巩固竞争优势。" },
      ],
    },
    method: {
      title: "现金流最大化系统",
      sub: "我们的核心方法论,让融资真正服务于企业成长。",
      points: [
        { title: "周转金 & 项目融资", desc: "工作资本、过桥贷款、合约融资等灵活方案。" },
        { title: "政府与伊斯兰配套", desc: "借力本地及海外政府计划、软贷款与拨款。" },
        { title: "产业与机械购置", desc: "助企业拥有自有厂房与设备,沉淀长期资产。" },
        { title: "再融资优化", desc: "重组现有债务,降低成本、释放现金流。" },
      ],
    },
    testimonials: {
      sectionTitle: "客户怎么说",
      sectionSub: "来自各行各业企业家的真实反馈。",
      items: [
        { quote: "借力力威瓦的专业,我们成功取得政府融资配套作为周转,得以承接更多海外订单。", name: "Kevin Wan", role: "董事经理 · Agricode Green Sdn. Bhd." },
        { quote: "他们的团队帮我们解决了资金周转难题,让我们能专注把业绩做得更好。", name: "Steven", role: "董事经理 · 德美塑胶包装（马）有限公司" },
        { quote: "顾问纠正了我们的观念,协助申请到无需产业抵押的政府贷款!", name: "Kathy Wu", role: "董事长 · 三星出入口商有限公司" },
        { quote: "创业 30 年终于拥有自己的工厂,还同时取得低息周转贷款,帮了大忙。", name: "Albert Lee", role: "主席 · 商豪集团" },
        { quote: "金融风暴时多家银行拒贷,是力威瓦协助我们成功申请政府贷款渡过难关。", name: "C.M. Tan", role: "执行董事 · Dosca 头刷有限公司" },
      ],
    },
    banks: { title: "受信于主要金融机构", sub: "与马来西亚众多银行及发展金融机构（DFI）紧密合作。" },
    news: {
      sectionTitle: "新闻与活动",
      sectionSub: "了解力威瓦的最新动态与公益足迹。",
      items: [
        { date: "2026年6月21日", tag: "因为我们关怀", title: "2026 双亲节爱心布施慈善活动 · 关怀 168 位长者" },
        { date: "2023", tag: "活动", title: "元宵慈善捞生长寿宴 · 创下大马纪录" },
        { date: "2017", tag: "新闻发布", title: "荣获星洲企业楷模卓越服务奖与百强金鹰奖" },
      ],
    },
    finalCta: { title: "准备好加速你的企业成长了吗?", sub: "填写免费预审,我们的专业顾问团队将尽快与你联系。" },
    footer: {
      tagline: "您首选的商业、财务与巅峰表现教练。",
      contactTitle: "联系方式",
      address: "Wisma LIVIVA, #20, Block B, Permas Mall, Jalan Permas Utara, 81750 Johor Bahru, Johor.",
      hours: "营业时间:周一至周五 9:30 - 18:30",
      rights: "版权所有 © 2008-2026 LIVIVA CONSULTANTS (M) SDN BHD",
      quickLinks: "快速链接",
    },
  },
  en: {
    nav: nav({
      home: "Home", about: "About", services: "Services", success: "Success & Stories", franchise: "Franchise", news: "News & Events", contact: "Contact",
      aboutUs: "About Us", team: "Our Team", vmv: "Vision · Mission · Value", awards: "Awards",
      clients: "Our Clients", testimonials: "Testimonials", stories: "Success Stories",
      join: "Join Us Now", recruit: "Recruitment", career: "Career", franchisees: "Our Franchisees", blueprints: "7 Blueprints",
      newsRelease: "News Release", events: "Events & Seminars", funTime: "Fun Time", weCare: "Because We Care", videos: "Videos", articles: "Articles",
    }),
    cta: { assess: "Free Pre-Assessment", services: "Our Services", contact: "Contact Us", learn: "Learn More", readMore: "Read More" },
    hero: {
      badge: "Malaysia's Leading SME Financing Advisory",
      titleA: "Empowering SMEs to",
      titleAccent: "Unlock Financing Potential",
      titleB: "& Accelerate Growth",
      subtitle:
        "Since 2008, LIVIVA Advisory Group has helped thousands of SMEs maximize profit and cash flow through our Cash Flow Maximization System, leveraging government schemes, Islamic financing, and tailored loans.",
    },
    stats: [
      { value: "18+", label: "Years of Expertise" },
      { value: "1000s", label: "SMEs Served" },
      { value: "40+", label: "Financial Partners" },
      { value: "3", label: "Service Centres" },
    ],
    services: {
      sectionTitle: "Our Services",
      sectionSub: "One-stop business & financing advisory for every stage of growth.",
      items: [
        { code: "7S", title: "7 Strategies of Financing Planning", desc: "Our proprietary method to systematically boost financing success and cash flow." },
        { code: "BRM", title: "Business Risk Management", desc: "Identify and mitigate risks to keep your business resilient." },
        { code: "Tax", title: "Audit, Accounting & Tax Planning", desc: "Compliant bookkeeping and tax strategy to optimize your finances." },
        { code: "BC", title: "Business Coaching", desc: "Hands-on coaching to break through growth bottlenecks." },
        { code: "PPD", title: "Peak Performance Development", desc: "Elevate the execution and mindset of leaders and teams." },
        { code: "FP", title: "Financial Planning", desc: "Holistic corporate and personal wealth planning." },
        { code: "TM", title: "Trade Mark & Patent Registration", desc: "Protect your brand and IP to secure your edge." },
      ],
    },
    method: {
      title: "Cash Flow Maximization System",
      sub: "Our core methodology that makes financing truly serve growth.",
      points: [
        { title: "Working Capital & Project Financing", desc: "Flexible solutions: working capital, bridging loans, contract financing." },
        { title: "Government & Islamic Schemes", desc: "Leverage local and overseas schemes, soft loans and grants." },
        { title: "Property & Machinery Acquisition", desc: "Own your factory and equipment to build long-term assets." },
        { title: "Refinancing Optimization", desc: "Restructure debt to cut costs and free up cash flow." },
      ],
    },
    testimonials: {
      sectionTitle: "What Clients Say",
      sectionSub: "Real feedback from entrepreneurs across industries.",
      items: [
        { quote: "With LIVIVA's expertise, we secured a government financing scheme for working capital and could accept more overseas orders.", name: "Kevin Wan", role: "Managing Director · Agricode Green Sdn. Bhd." },
        { quote: "Their team solved our cash flow challenges so we could focus on growing the business.", name: "Steven", role: "Managing Director · Food Packaging Mfr." },
        { quote: "The consultants corrected our thinking and helped us obtain a government loan with no property collateral!", name: "Kathy Wu", role: "Chairman · Industrial Steel Trading" },
        { quote: "After 30 years in business we finally own our factory, plus a low-interest working capital loan.", name: "Albert Lee", role: "Chairman · Shang Hao Group" },
        { quote: "When banks rejected us during the crisis, LIVIVA helped us secure a government loan to pull through.", name: "C.M. Tan", role: "Executive Director · Dosca Brush Sdn. Bhd." },
      ],
    },
    banks: { title: "Trusted by Major Financial Institutions", sub: "Working closely with leading banks and Development Financial Institutions (DFIs) in Malaysia." },
    news: {
      sectionTitle: "News & Events",
      sectionSub: "Stay up to date with LIVIVA's latest happenings and community work.",
      items: [
        { date: "21 Jun 2026", tag: "Because We Care", title: "Parents' Day Charity Drive 2026 · Caring for 168 senior citizens" },
        { date: "2023", tag: "Event", title: "Charity 'Yee Sang' Longevity Banquet · Malaysia Book of Records" },
        { date: "2017", tag: "News Release", title: "Winner of Sin Chew Business Excellence & Golden Eagle Awards" },
      ],
    },
    finalCta: { title: "Ready to accelerate your business growth?", sub: "Complete a free pre-assessment and our advisory team will reach out shortly." },
    footer: {
      tagline: "Your preferred business, financial & peak performance coach.",
      contactTitle: "Contact",
      address: "Wisma LIVIVA, #20, Block B, Permas Mall, Jalan Permas Utara, 81750 Johor Bahru, Johor.",
      hours: "Business Hours: Mon - Fri 9:30am - 6:30pm",
      rights: "© 2008-2026 LIVIVA CONSULTANTS (M) SDN BHD. All rights reserved.",
      quickLinks: "Quick Links",
    },
  },
  ms: {
    nav: nav({
      home: "Utama", about: "Tentang", services: "Perkhidmatan", success: "Kejayaan", franchise: "Francais", news: "Berita & Acara", contact: "Hubungi",
      aboutUs: "Tentang Kami", team: "Pasukan Kami", vmv: "Visi · Misi · Nilai", awards: "Anugerah",
      clients: "Pelanggan", testimonials: "Testimoni", stories: "Kisah Kejayaan",
      join: "Sertai Kami", recruit: "Pengambilan", career: "Kerjaya", franchisees: "Francaisi Kami", blueprints: "7 Pelan Tindakan",
      newsRelease: "Siaran Berita", events: "Acara & Seminar", funTime: "Masa Riadah", weCare: "Kerana Kami Prihatin", videos: "Video", articles: "Artikel",
    }),
    cta: { assess: "Penilaian Awal Percuma", services: "Perkhidmatan", contact: "Hubungi Kami", learn: "Ketahui Lagi", readMore: "Baca Lagi" },
    hero: {
      badge: "Penasihat Pembiayaan PKS Terkemuka Malaysia",
      titleA: "Memperkasa PKS untuk",
      titleAccent: "Membuka Potensi Pembiayaan",
      titleB: "& Mempercepat Pertumbuhan",
      subtitle:
        "Sejak 2008, LIVIVA Advisory Group telah membantu ribuan PKS memaksimumkan keuntungan dan aliran tunai melalui Sistem Pemaksimuman Aliran Tunai, dengan memanfaatkan skim kerajaan, pembiayaan Islamik dan pinjaman tersuai.",
    },
    stats: [
      { value: "18+", label: "Tahun Kepakaran" },
      { value: "Ribuan", label: "PKS Dibantu" },
      { value: "40+", label: "Rakan Kewangan" },
      { value: "3", label: "Pusat Khidmat" },
    ],
    services: {
      sectionTitle: "Perkhidmatan Kami",
      sectionSub: "Khidmat nasihat perniagaan & pembiayaan sehenti untuk setiap peringkat pertumbuhan.",
      items: [
        { code: "7S", title: "7 Strategi Perancangan Pembiayaan", desc: "Kaedah eksklusif kami untuk meningkatkan kejayaan pembiayaan dan aliran tunai." },
        { code: "BRM", title: "Pengurusan Risiko Perniagaan", desc: "Kenal pasti dan kurangkan risiko agar perniagaan kekal mantap." },
        { code: "Tax", title: "Audit, Perakaunan & Cukai", desc: "Perakaunan patuh dan strategi cukai untuk optimumkan kewangan." },
        { code: "BC", title: "Bimbingan Perniagaan", desc: "Bimbingan praktikal untuk menembusi halangan pertumbuhan." },
        { code: "PPD", title: "Pembangunan Prestasi Puncak", desc: "Tingkatkan pelaksanaan dan minda pemimpin serta pasukan." },
        { code: "FP", title: "Perancangan Kewangan", desc: "Perancangan kekayaan korporat dan peribadi menyeluruh." },
        { code: "TM", title: "Pendaftaran Cap Dagangan & Paten", desc: "Lindungi jenama dan harta intelek anda." },
      ],
    },
    method: {
      title: "Sistem Pemaksimuman Aliran Tunai",
      sub: "Metodologi teras kami yang menjadikan pembiayaan benar-benar memacu pertumbuhan.",
      points: [
        { title: "Modal Kerja & Pembiayaan Projek", desc: "Penyelesaian fleksibel: modal kerja, pinjaman jambatan, pembiayaan kontrak." },
        { title: "Skim Kerajaan & Islamik", desc: "Manfaatkan skim tempatan dan luar negara, pinjaman mudah dan geran." },
        { title: "Perolehan Hartanah & Jentera", desc: "Miliki kilang dan peralatan untuk membina aset jangka panjang." },
        { title: "Pengoptimuman Pembiayaan Semula", desc: "Susun semula hutang untuk kurangkan kos dan bebaskan aliran tunai." },
      ],
    },
    testimonials: {
      sectionTitle: "Kata Pelanggan",
      sectionSub: "Maklum balas sebenar daripada usahawan pelbagai industri.",
      items: [
        { quote: "Dengan kepakaran LIVIVA, kami berjaya memperoleh skim pembiayaan kerajaan untuk modal kerja dan menerima lebih banyak pesanan luar negara.", name: "Kevin Wan", role: "Pengarah Urusan · Agricode Green Sdn. Bhd." },
        { quote: "Pasukan mereka menyelesaikan cabaran aliran tunai kami supaya kami boleh fokus mengembangkan perniagaan.", name: "Steven", role: "Pengarah Urusan · Pembungkusan Makanan" },
        { quote: "Perunding membetulkan pemikiran kami dan membantu kami memperoleh pinjaman kerajaan tanpa cagaran hartanah!", name: "Kathy Wu", role: "Pengerusi · Perdagangan Besi Industri" },
        { quote: "Selepas 30 tahun, akhirnya kami memiliki kilang sendiri serta pinjaman modal kerja kadar rendah.", name: "Albert Lee", role: "Pengerusi · Kumpulan Shang Hao" },
        { quote: "Apabila bank menolak kami semasa krisis, LIVIVA membantu kami mendapatkan pinjaman kerajaan.", name: "C.M. Tan", role: "Pengarah Eksekutif · Dosca Brush Sdn. Bhd." },
      ],
    },
    banks: { title: "Dipercayai Institusi Kewangan Utama", sub: "Bekerjasama rapat dengan bank dan Institusi Kewangan Pembangunan (DFI) terkemuka di Malaysia." },
    news: {
      sectionTitle: "Berita & Acara",
      sectionSub: "Ikuti perkembangan terkini dan kerja komuniti LIVIVA.",
      items: [
        { date: "21 Jun 2026", tag: "Kerana Kami Prihatin", title: "Kempen Amal Hari Ibu Bapa 2026 · Menyantuni 168 warga emas" },
        { date: "2023", tag: "Acara", title: "Jamuan 'Yee Sang' Amal · Malaysia Book of Records" },
        { date: "2017", tag: "Siaran Berita", title: "Pemenang Anugerah Kecemerlangan Sin Chew & Golden Eagle" },
      ],
    },
    finalCta: { title: "Bersedia mempercepat pertumbuhan perniagaan anda?", sub: "Lengkapkan penilaian awal percuma dan pasukan kami akan menghubungi anda." },
    footer: {
      tagline: "Jurulatih perniagaan, kewangan & prestasi puncak pilihan anda.",
      contactTitle: "Hubungi",
      address: "Wisma LIVIVA, #20, Block B, Permas Mall, Jalan Permas Utara, 81750 Johor Bahru, Johor.",
      hours: "Waktu Operasi: Isnin - Jumaat 9:30 pagi - 6:30 petang",
      rights: "© 2008-2026 LIVIVA CONSULTANTS (M) SDN BHD. Hak cipta terpelihara.",
      quickLinks: "Pautan Pantas",
    },
  },
};

// Populate the Services mega-menu with localized titles + slugs.
(Object.keys(dictionaries) as Locale[]).forEach((loc) => {
  const d = dictionaries[loc];
  const servicesItem = d.nav.find((n) => n.mega && n.href === "/services");
  if (servicesItem) {
    servicesItem.children = d.services.items.map((it, i) => ({
      label: it.title,
      href: `/services/${SERVICE_SLUGS[i]}`,
      desc: it.code,
    }));
  }
});
