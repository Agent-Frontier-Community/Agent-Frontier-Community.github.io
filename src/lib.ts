import { getCollection } from 'astro:content';

// “即将开始 / 往期”在构建时划分；部署工作流每天定时重建一次，保证状态不过期。
export async function getTalks() {
  const all = await getCollection('talks');
  const now = Date.now();
  const end = (t: (typeof all)[number]) => t.data.date.getTime() + t.data.duration * 60_000;
  const upcoming = all.filter((t) => end(t) >= now).sort((a, b) => +a.data.date - +b.data.date);
  const past = all.filter((t) => end(t) < now).sort((a, b) => +b.data.date - +a.data.date);
  return { all, upcoming, past };
}

export async function getPosts() {
  const all = await getCollection('blog', (p) => !p.data.draft);
  return all.sort((a, b) => +b.data.date - +a.data.date);
}
