import { SITE_NAME, AUTHOR } from '../data/site';
import { getTopic } from '../data/topics';
import { localePath, useDictionary, type Lang } from '../i18n';
import type { ArticleEntry } from './content';
import { getArticleThumbnail } from './thumbnail';

export type JsonLd = Record<string, unknown>;

// Markdown to a single line of text, good enough for a meta description
function toPlainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\](\([^)]*\)|\[[^\]]*\])/g, ' ')
    .replace(/^\[[^\]]+\]:.*$/gm, ' ')
    .replace(/\[([^\]]*)\](\([^)]*\)|\[[^\]]*\])/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^\s*(#{1,6}|>|[-*+]|\d+\.)\s+/gm, '')
    .replace(/[*`_~|]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Korean BOJ titles only carry the number, so add the problem name people search for
export function getSeoTitle(article: ArticleEntry, lang: Lang): string {
  const number = article.data.title.match(/^BOJ\s*(\d+)/)?.[1];
  const problem = article.body?.match(/^\s*\[([^\]]+)\]\[/)?.[1];
  return lang === 'ko' && number && problem ? `백준 ${number} ${problem} 풀이` : article.data.title;
}

export function getSeoDescription(article: ArticleEntry): string {
  const { description } = article.data;
  if (description.length >= 40) return description;
  const body = toPlainText(article.body ?? '');
  const text = body.startsWith(description) ? body : `${description} ${body}`.trim();
  return text.length > 150 ? `${text.slice(0, 147).trimEnd()}...` : text;
}

// Share image: the article image when social sites can read it, otherwise the topic card
export function getShareImage(article: ArticleEntry): string {
  const { data, body } = article;
  const { src } = getArticleThumbnail(data.cover, data.coverAlt, body, data.title);
  if (src && /\.(png|jpe?g|gif|webp)$/i.test(src)) return src;
  return data.category ? `/og/${data.category}.png` : '/og-default.png';
}

const person = (lang: Lang, site: URL): JsonLd => ({
  '@type': 'Person',
  name: AUTHOR[lang],
  url: new URL(localePath(lang, '/about'), site).href,
  sameAs: [AUTHOR.github]
});

export function articleJsonLd(article: ArticleEntry, lang: Lang, site: URL): JsonLd[] {
  const { data } = article;
  const url = (path: string) => new URL(localePath(lang, path), site).href;
  const pageUrl = url(`/articles/${article.id}`);
  const crumbs = [
    { name: SITE_NAME, item: url('/') },
    ...(data.category
      ? [{ name: getTopic(data.category, lang).label, item: url(`/topics/${data.category}`) }]
      : []),
    { name: data.title, item: pageUrl }
  ];

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: getSeoTitle(article, lang),
      description: getSeoDescription(article),
      image: new URL(getShareImage(article), site).href,
      datePublished: data.publishedAt.toISOString(),
      dateModified: (data.updatedAt ?? data.publishedAt).toISOString(),
      inLanguage: lang,
      keywords: data.tags.join(', '),
      mainEntityOfPage: pageUrl,
      author: person(lang, site)
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, ...crumb }))
    }
  ];
}

export function homeJsonLd(lang: Lang, site: URL): JsonLd[] {
  return [{
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: new URL(localePath(lang), site).href,
    description: useDictionary(lang).siteDescription,
    inLanguage: lang,
    author: person(lang, site)
  }];
}

export function profileJsonLd(lang: Lang, site: URL): JsonLd[] {
  return [{ '@context': 'https://schema.org', '@type': 'ProfilePage', inLanguage: lang, mainEntity: person(lang, site) }];
}
