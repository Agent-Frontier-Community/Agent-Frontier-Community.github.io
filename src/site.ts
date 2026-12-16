// 站点级配置：改这里即可更新全站的名称、议题与链接。

export const site = {
  zh: '知行',
  en: 'AgentFrontier',
  title: '知行 · AgentFrontier',
  description:
    '知行 · AgentFrontier 是一个专注智能体（AI Agent）前沿研究与实践的开放社区，共探智能体前沿，连接学术研究与产业实践。',
  github: 'https://github.com/Agent-Frontier-Community',
};

// 三个栏目：中文名、英文名、地址与一句话介绍。改名只需要改这里。
export const sections = {
  talks: {
    zh: '说文', en: 'Talks', href: '/talks/', tag: '论文报告',
    desc: '每周请一位朋友，来讲讲他们在 Agent 方向的新工作。不论身份，有好工作就来讲。',
  },
  blog: {
    zh: '笔谈', en: 'Blog', href: '/blog/', tag: '解读与观点',
    desc: '论文解读、技术观察、人物访谈，以及大家对 Agent 的观点。欢迎投稿。',
  },
  counterpoints: {
    zh: '争鸣', en: 'Counterpoints', href: '/counterpoints/', tag: '路线对谈',
    desc: '请来走不同路线的人，围绕同一个问题当面讨论，把各自的观点摆出来。',
  },
} as const;

// 成立公告，首屏按钮指向这里；留空则不显示按钮。
export const launchPost = '/blog/launch/';

// 首页「社区提供什么」。section 对应承载这项内容的栏目，没有对应栏目的不填。
export const offers: { title: string; desc: string; section?: keyof typeof sections }[] = [
  {
    title: '前沿学术报告', section: 'talks',
    desc: '请一线研究者讲最新的工作，聊研究背后的动机、思考、方法与未来方向。',
  },
  {
    title: '前沿资讯与深度解读', section: 'blog',
    desc: '论文推荐与解读、会议动态、开源项目介绍、专题综述与技术观察。',
  },
  {
    title: '学术争鸣与观点交锋', section: 'counterpoints',
    desc: '围绕有争议的问题与技术路线，请持不同观点的人当面讨论，厘清分歧。',
  },
  {
    title: '人物访谈与思想交流', section: 'blog',
    desc: '和学者、工程师、创业者聊他们如何发现问题、选择方向、面对困难。',
  },
  {
    title: '社群交流与资源连接',
    desc: '线上社群、专题讨论与研究兴趣小组，寻找研究伙伴、反馈与合作机会。',
  },
  {
    title: '线下活动与交流合作',
    desc: '逐步探索线下活动，与高校、科研机构、企业和开源组织联合开展。',
  },
];

// 首页「加入我们」的几种方式。
export const joins = [
  { title: '报告邀请与自荐', desc: '有研究成果、开源项目、技术实践或行业经验想分享，来做一次报告。' },
  { title: '内容投稿', desc: '论文解读、技术观点、研究心得、项目实践或行业观察，都欢迎投稿。' },
  { title: '社区交流', desc: '获取最新活动信息、参与技术讨论、认识更多同行。' },
  { title: '志愿者与社区共建', desc: '参与活动组织、嘉宾邀请、内容创作、视觉设计、视频制作或社区运营。' },
  { title: '机构与活动合作', desc: '高校、实验室、科研机构与企业，可以一起做学术交流、联合活动和技术分享。' },
];

// 争鸣计划讨论的议题，在第一期上线前显示在争鸣栏目页。
export const debateTopics = [
  '基座模型与具身智能的发展路径',
  '世界模型的必要性与局限性',
  '多智能体协作的能力边界',
  '智能体自主学习与进化',
];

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

// 页头页脚的外部链接：只有填了 href 的才会显示。
export const channels = [
  { name: 'GitHub', href: site.github },
  { name: '邮件联系', href: '' }, // 形如 mailto:xxx@xxx
].filter((c) => c.href);

// 联系方式里的二维码，图片由 scripts/make-qr.py 生成到 public/qr/。
// logo 在 public/brands/；color 是品牌色，用于卡片边框。
// href：手机上点一下可以直接打开的填；expires：过了这个时间，这个码自动从网站上消失。
export const contacts: {
  name: string; logo: string; color: string; qr: string; hint: string; href?: string; note?: string; expires?: string;
}[] = [
  { name: '公众号', logo: 'wechat.svg', color: '#07c160', qr: 'wechat-mp', hint: '微信扫码关注' },
  { name: '小红书', logo: 'xiaohongshu.png', color: '#ff2442', qr: 'xiaohongshu', hint: '小红书扫码关注', href: 'http://xhslink.com/m/61pZVu3QgPP' },
  { name: 'B站', logo: 'bilibili.svg', color: '#fb7299', qr: 'bilibili', hint: 'B站扫码关注', href: 'https://b23.tv/4cpyc3Y' },
  {
    name: '飞书群', logo: 'feishu.svg', color: '#3370ff', qr: 'feishu-group', hint: '飞书扫码入群',
    href: 'https://applink.feishu.cn/client/chat/chatter/add_by_link?link_token=9d0p2a2a-4974-4682-92b2-d114f30f3331&qr_code=true',
  },
  {
    name: '微信群', logo: 'wechat.svg', color: '#07c160', qr: 'wechat-group', hint: '微信扫码入群',
    note: '12 月 23 日前有效', expires: '2026-12-23T00:00:00+08:00',
  },
];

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
