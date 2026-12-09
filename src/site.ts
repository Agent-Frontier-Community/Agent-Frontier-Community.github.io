// 站点级配置：改这里即可更新全站的名称、议题与链接。

export const site = {
  zh: '知行',
  en: 'AgentFrontier',
  title: '知行 · AgentFrontier',
  description:
    '知行 · AgentFrontier 是一个关注 AI Agent 的开放学术社区：以「说文」讲论文，以「笔谈」写观点，以「争鸣」让不同路线当面讨论。',
  github: 'https://github.com/Agent-Frontier-Community',
};

// 三个栏目：中文名、英文名、地址与一句话介绍。改名只需要改这里。
export const sections = {
  talks: {
    zh: '说文', en: 'Talks', href: '/talks/', tag: '论文报告',
    desc: '每周请一位朋友，来讲讲他们在 Agent 方向的新工作。不论身份，有好工作就来讲。',
  },
  blog: {
    zh: '笔谈', en: 'Blog', href: '/blog/', tag: '观点文章',
    desc: '一个开放的平台，写下大家对 Agent 的观点。',
  },
  counterpoints: {
    zh: '争鸣', en: 'Counterpoints', href: '/counterpoints/', tag: '路线对谈',
    desc: '请来走不同路线的人，围绕同一个问题当面讨论，把各自的观点摆出来。',
  },
} as const;

// 首页展示的方向。顺序即展示顺序。
export const topics = [
  'Embodied Agent',
  'Computer-Use Agent',
  'Science Agent',
  'Medical Agent',
  'Coding Agent',
  'Multi-Agent',
  'Agent Safety',
];

// 社区入口：只有填了 href 的才会显示。准备好一个，填一个。
export const channels = [
  { name: 'GitHub', href: site.github },
  { name: '微信公众号', href: '' },
  { name: 'Bilibili', href: '' },
  { name: '邮件联系', href: '' }, // 形如 mailto:xxx@xxx
].filter((c) => c.href);

const TZ = 'Asia/Shanghai';

// 日期写成 2026-12-18，配合等宽字体显示。
export function fmtDate(d: Date) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(d);
}

export function fmtTime(d: Date) {
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(d);
}

export function fmtWeekday(d: Date) {
  return new Intl.DateTimeFormat('zh-CN', { timeZone: TZ, weekday: 'short' }).format(d);
}

export const epNo = (n: number) => `EP.${String(n).padStart(2, '0')}`;
