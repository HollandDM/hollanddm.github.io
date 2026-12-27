import rss from '@astrojs/rss';
import { description, posts, title } from '../blog';

export async function GET({ site }) {
  return rss({
    title, description, site,
    items: (await posts()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: `/${id}/`,
    })),
  });
}
