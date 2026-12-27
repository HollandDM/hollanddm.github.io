import { getCollection } from 'astro:content';

export const title = 'Hoàng’s notebook';
export const description = 'Notes on programming languages, compilers, and the tools I build to understand them.';

export async function posts() {
  const entries = await getCollection('posts');
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });
}
