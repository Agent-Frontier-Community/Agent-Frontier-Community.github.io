import { getCollection } from 'astro:content';

// “即将开始 / 往期”在构建时划分；部署工作流每天定时重建一次，保证状态不过期。
function split<T extends { data: { date: Date; duration: number } }>(all: T[]) {
  const now = Date.now();
  const end = (t: T) => t.data.date.getTime() + t.data.duration * 60_000;
  const upcoming = all.filter((t) => end(t) >= now).sort((a, b) => +a.data.date - +b.data.date);
  const past = all.filter((t) => end(t) < now).sort((a, b) => +b.data.date - +a.data.date);
  return { all, upcoming, past };
}

export async function getTalks() {
  return split(await getCollection('talks'));
}

export async function getCounterpoints() {
  return split(await getCollection('counterpoints'));
}

export async function getPosts() {
  const all = await getCollection('blog', (p) => !p.data.draft);
  return all.sort((a, b) => +b.data.date - +a.data.date);
}
