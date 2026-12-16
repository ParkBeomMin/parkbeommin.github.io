import type { APIContext } from 'astro';
import { localePath, type Lang } from '../i18n';
import {
  getPublishedArticles,
  getPublishedBooks,
  getPublishedThoughts,
  getTopicGroups
} from '../utils/content';

interface SitemapPage {
  path: string;
  langs: Lang[];
  lastmod?: Date;
}

interface Dated {
  data: { publishedAt: Date; updatedAt?: Date };
}

const modified = (entry: Dated) => entry.data.updatedAt ?? entry.data.publishedAt;
const newest = (entries: Dated[]) =>
  entries.length > 0 ? new Date(Math.max(...entries.map(entry => modified(entry).getTime()))) : undefined;

export async function GET(context: APIContext) {
  const [articles, englishArticles, thoughts, books, groups, englishGroups] = await Promise.all([
    getPublishedArticles(),
    getPublishedArticles('en'),
    getPublishedThoughts(),
    getPublishedBooks(),
    getTopicGroups(),
    getTopicGroups('en')
  ]);

  const translated = new Set(englishArticles.map(article => article.id));
  const translatedTopics = new Set(englishGroups.map(group => group.topic.id));
  const both: Lang[] = ['ko', 'en'];
  const latest = newest(articles);

  // Empty collection indexes are left out until they have content
  const pages: SitemapPage[] = [
    ...['/', '/articles/', '/timeline/'].map(path => ({ path, langs: both, lastmod: latest })),
    { path: '/about/', langs: both },
    ...groups.map(({ topic, articles: items }) => ({
      path: `/topics/${topic.id}/`,
      langs: translatedTopics.has(topic.id) ? both : (['ko'] as Lang[]),
      lastmod: newest(items)
    })),
    ...articles.map(item => ({
      path: `/articles/${item.id}/`,
      langs: translated.has(item.id) ? both : (['ko'] as Lang[]),
      lastmod: modified(item)
    })),
    ...(thoughts.length > 0 ? [{ path: '/thoughts/', langs: ['ko'] as Lang[], lastmod: newest(thoughts) }] : []),
    ...thoughts.map(item => ({ path: `/thoughts/${item.id}/`, langs: ['ko'] as Lang[], lastmod: modified(item) })),
    ...(books.length > 0 ? [{ path: '/bookshelf/', langs: ['ko'] as Lang[], lastmod: newest(books) }] : []),
    ...books.map(item => ({ path: `/bookshelf/${item.id}/`, langs: ['ko'] as Lang[], lastmod: modified(item) }))
  ];

  const absolute = (lang: Lang, path: string) => new URL(localePath(lang, path), context.site).href;

  const urls = pages.flatMap(({ path, langs, lastmod }) => {
    const alternates = langs.length > 1
      ? [
          ...langs.map(lang => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${absolute(lang, path)}"/>`),
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute('ko', path)}"/>`
        ]
      : [];
    return langs.map(lang => [
      '  <url>',
      `    <loc>${absolute(lang, path)}</loc>`,
      ...(lastmod ? [`    <lastmod>${lastmod.toISOString().split('T')[0]}</lastmod>`] : []),
      ...alternates,
      '  </url>'
    ].join('\n'));
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`;

  return new Response(sitemap, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
