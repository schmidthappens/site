import rss from '@astrojs/rss';
import { site, articles } from '../data/site';

export function GET(context) {
  return rss({
    title: `${site.name}: writing`,
    description: site.description,
    site: context.site,
    items: articles.map((a) => ({
      title: a.title,
      description: a.summary,
      pubDate: new Date(a.date + 'T08:00:00Z'),
      link: `/articles/${a.slug}/`,
      categories: [a.topic],
    })),
    customData: '<language>en-gb</language>',
  });
}
