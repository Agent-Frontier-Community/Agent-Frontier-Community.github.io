// 站点级配置：改这里即可更新全站的名称、议题与链接。

export const site = {
  zh: '知行',
  en: 'AgentFrontier',
  title: '知行 · AgentFrontier',
  description:
    '知行 · AgentFrontier 是一个关注 AI Agent 的开放学术社区，定期举办 Talks，并以 Blog 为平台分享大家的观点。',
  github: 'https://github.com/Agent-Frontier-Community',
};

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

export function fmtDate(d: Date) {
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: TZ, year: 'numeric', month: 'long', day: 'numeric',
  }).format(d);
}

export function fmtTime(d: Date) {
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(d);
}

export function fmtWeekday(d: Date) {
  return new Intl.DateTimeFormat('zh-CN', { timeZone: TZ, weekday: 'long' }).format(d);
}

export const epNo = (n: number) => `第 ${n} 期`;
