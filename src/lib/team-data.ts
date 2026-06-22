import type { Locale } from "./dictionaries";

export type TeamMember = {
  name: string;
  initials: string;
  photo: string;
  photoFull: string;
  role: Record<Locale, string>;
  credentials: string[];
};

export const TEAM: TeamMember[] = [
  {
    name: "YBhg. Dato' Jonas Lee Lin Wei DSAP",
    initials: "JL",
    photo: "/liviva/team/jonas-lee.png",
    photoFull: "/liviva/team-full/jonas-lee.jpg",
    role: { zh: "集团董事经理兼创办人", en: "Group Managing Director cum Founder", ms: "Pengarah Urusan Kumpulan & Pengasas" },
    credentials: [
      "Conferred Darjah Kebesaran Sultan Ahmad Shah Pahang (DSAP), 2016",
      "Author of best-selling 《成功融资 SME's Financing Guide》",
      "Certified Financial Planner (CFP)",
      "Bachelor of Business Administration (Hons), University Utara Malaysia (UUM)",
      "Certified NLP Practitioner by American Board of NLP",
      "Founder of \"7 Strategies of Highly Effective Business Financing Planning\"",
    ],
  },
  {
    name: "Jolin Goh Sok Chin",
    initials: "JG",
    photo: "/liviva/team/jolin-goh.jpg",
    photoFull: "/liviva/team-full/jolin-goh.jpg",
    role: { zh: "业务总监", en: "Business Director", ms: "Pengarah Perniagaan" },
    credentials: [
      "Associate Financial Planner (AFP)",
      "Bachelor of Business Administration (Hons, 1st Class), University Putra Malaysia (UPM)",
      "Master Producer of 《成功融资 SME's Financing Guide》",
      "Extensive banking & finance experience in Malaysia and Singapore",
      "In charge of all credit evaluation matters of the Company",
    ],
  },
  {
    name: "YBhg. Dato' Kelvin Kang Kiang Wei",
    initials: "KK",
    photo: "/liviva/team/kelvin-kang.png",
    photoFull: "/liviva/team-full/kelvin-kang.jpg",
    role: { zh: "集团法律顾问", en: "Group Legal Advisor", ms: "Penasihat Undang-undang Kumpulan" },
    credentials: [
      "Bachelor of Laws LLB (Hons), University of Wolverhampton",
      "Advocate and Solicitor of the High Court of Malaysia",
      "Legal Advisor for Chinese Chamber of Commerce & Industry Johor Bahru",
      "Legal Advisor for Malaysia Dato' Entrepreneurs' Association (MDEA)",
      "Specialized in corporate, banking & finance, conveyancing and litigation",
    ],
  },
  {
    name: "Mohamad Alias Bin Rasman",
    initials: "MA",
    photo: "/liviva/team/mohamad-alias.png",
    photoFull: "/liviva/team-full/mohamad-alias.jpg",
    role: { zh: "伊斯兰法律顾问", en: "Syariah Legal Advisor", ms: "Penasihat Undang-undang Syariah" },
    credentials: [
      "Bachelor of Legal Studies (BLS), UiTM Shah Alam",
      "Bachelor of Law LLB (Hons), UiTM Shah Alam",
      "Advocate and Solicitor of the High Court of Malaya",
      "Syariah Lawyer & Counsel",
      "Specialized in Islamic law & compliance (Faraidh, Hibah, Wasiat, Halal)",
    ],
  },
  {
    name: "YM Ungku Masmera Binti U. Farouk",
    initials: "UM",
    photo: "/liviva/team/ungku-masmera.jpg",
    photoFull: "/liviva/team-full/ungku-masmera.jpg",
    role: { zh: "法律顾问", en: "Legal Advisor", ms: "Penasihat Undang-undang" },
    credentials: [
      "Bachelor of Law (Hons), University Teknologi MARA",
      "Advocate and Solicitor of the High Court of Malaya",
      "Specialized in commercial & retail banking, conveyancing and real estate",
      "Familiar with conventional and Islamic financing documentation",
    ],
  },
  {
    name: "Delong Chai Teik Leng",
    initials: "DC",
    photo: "/liviva/team/delong-chai.jpg",
    photoFull: "/liviva/team-full/delong-chai.jpg",
    role: { zh: "顶级 CEO 教练", en: "Top CEO Coach", ms: "Jurulatih CEO Terkemuka" },
    credentials: [
      "Co-founder cum Coach of \"TOP CEO STRATEGIC CAMP\"",
      "Certified facilitator for 7 Habits of Highly Effective People",
      "Fellow of Life Management Institute, LOMA, USA",
      "Certified NLP Practitioner by American Board of NLP",
      "Creative motivation speaker and educator",
    ],
  },
  {
    name: "Khor Keng Lieh",
    initials: "KL",
    photo: "/liviva/team/khor-keng-lieh.png",
    photoFull: "/liviva/team-full/khor-keng-lieh.jpg",
    role: { zh: "特许会计师", en: "Chartered Accountant", ms: "Akauntan Bertauliah" },
    credentials: [
      "Chartered Accountant (CA), member of Malaysian Institute of Accountants (MIA)",
      "Member of ACCA",
      "Approved Company Secretary",
      "20+ years of experience in tax planning, accounting and auditing",
    ],
  },
  {
    name: "Christina Chan Chiew Peng",
    initials: "CC",
    photo: "/liviva/team/christina-chan.png",
    photoFull: "/liviva/team-full/christina-chan.png",
    role: { zh: "高级营销专员", en: "Senior Marketing Specialist", ms: "Pakar Pemasaran Kanan" },
    credentials: [
      "Executive Diploma in Business Administration (Marketing)",
      "20+ years of experience in SME advisory and financing solutions",
      "Specialized in Cash Flow Maximization and Government Schemes",
      "In charge of business development and corporate marketing",
    ],
  },
  {
    name: "Lily Loo Guat Chien",
    initials: "LL",
    photo: "/liviva/team/lily-loo.png",
    photoFull: "/liviva/team-full/lily-loo.png",
    role: { zh: "业务经理", en: "Business Manager", ms: "Pengurus Perniagaan" },
    credentials: [
      "BBA (Hons) Banking and Finance, Multimedia University",
      "Certified Executive Banker by Asian Institute of Chartered Bankers (AICB)",
      "Implements the \"7 Strategies\" to solve SME cash flow & financing problems",
      "In charge of credit evaluation matters",
    ],
  },
  {
    name: "Rachelle Hong Ming Ai",
    initials: "RH",
    photo: "/liviva/team/rachelle-hong.png",
    photoFull: "/liviva/team-full/rachelle-hong.png",
    role: { zh: "业务执行", en: "Business Executive", ms: "Eksekutif Perniagaan" },
    credentials: [
      "BSc (Hons) Finance and Investment, UCSI University",
      "Supports nationwide franchisees and the credit evaluation team",
      "In charge of admin, business and credit support matters",
    ],
  },
];
