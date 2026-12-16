import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_NAME } from '../data/site';
import { localePath, useDictionary, type Lang } from '../i18n';
import { getPublishedArticles, getPublishedBooks, getPublishedThoughts } from './content';

export async function feedResponse(context: APIContext, lang: Lang) {
  const [articles, thoughts, books] = await Promise.all([
    getPublishedArticles(lang),
    lang === 'ko' ? getPublishedThoughts() : [],
    lang === 'ko' ? getPublishedBooks() : []
  ]);

  const items = [
    ...articles.map(item => ({ data: item.data, link: localePath(lang, `/articles/${item.id}`) })),
    ...thoughts.map(item => ({ data: item.data, link: `/thoughts/${item.id}/` })),
    ...books.map(item => ({ data: item.data, link: `/bookshelf/${item.id}/` }))
  ].sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());

  return rss({
    title: SITE_NAME,
    description: useDictionary(lang).siteDescription,
    site: context.site!,
    items: items.map(({ data, link }) => ({
      title: data.title,
      description: data.description || data.title,
      pubDate: data.publishedAt,
      link,
      categories: data.tags
    })),
    customData: `<language>${lang === 'en' ? 'en-us' : 'ko-kr'}</language>`
  });
}
