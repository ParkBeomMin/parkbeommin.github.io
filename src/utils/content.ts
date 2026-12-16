import { getCollection, type CollectionEntry } from 'astro:content';
import { TOPIC_IDS, getTopic, type Topic, type TopicId } from '../data/topics';
import { useDictionary, type Lang } from '../i18n';

export type ArticleEntry = CollectionEntry<'articles'>;
export type ThoughtEntry = CollectionEntry<'thoughts'>;
export type BookEntry = CollectionEntry<'bookshelf'>;

const TAGS_EN: Record<string, string> = { 인증: 'auth', 아키텍처: 'architecture' };

// Get published articles sorted by date. English lists only contain translated posts.
export async function getPublishedArticles(lang: Lang = 'ko'): Promise<ArticleEntry[]> {
  let articles = await getCollection('articles', ({ data }) => !data.draft);
  if (lang === 'en') {
    const translations = new Map((await getCollection('articlesEn')).map(entry => [entry.id, entry]));
    articles = articles.flatMap(article => {
      const translated = translations.get(article.id);
      if (!translated) return [];
      const tags = article.data.tags.map(tag => TAGS_EN[tag] ?? tag);
      return [{ ...article, body: translated.body, data: { ...article.data, ...translated.data, tags } }];
    });
  }
  return articles.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

// Get published thoughts sorted by date
export async function getPublishedThoughts(): Promise<ThoughtEntry[]> {
  const thoughts = await getCollection('thoughts', ({ data }) => !data.draft);
  return thoughts.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

// Get published books sorted by date
export async function getPublishedBooks(): Promise<BookEntry[]> {
  const books = await getCollection('bookshelf', ({ data }) => !data.draft);
  return books.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

// Get featured article
export async function getFeaturedArticle(lang: Lang = 'ko'): Promise<ArticleEntry | null> {
  const articles = await getPublishedArticles(lang);
  return articles.find(article => article.data.featured) || null;
}

// Get latest articles excluding featured
export async function getLatestArticles(limit = 6, lang: Lang = 'ko'): Promise<ArticleEntry[]> {
  const articles = await getPublishedArticles(lang);
  const featured = await getFeaturedArticle(lang);
  
  if (featured) {
    return articles.filter(article => article.id !== featured.id).slice(0, limit);
  }
  
  return articles.slice(0, limit);
}

// Get published articles of one topic, newest first
export async function getArticlesByTopic(topicId: TopicId, lang: Lang = 'ko'): Promise<ArticleEntry[]> {
  const articles = await getPublishedArticles(lang);
  return articles.filter(article => article.data.category === topicId);
}

// Get every topic with its articles, skipping empty topics
export async function getTopicGroups(lang: Lang = 'ko'): Promise<{ topic: Topic; articles: ArticleEntry[] }[]> {
  const articles = await getPublishedArticles(lang);
  return TOPIC_IDS
    .map(id => ({
      topic: getTopic(id, lang),
      articles: articles.filter(article => article.data.category === id)
    }))
    .filter(group => group.articles.length > 0);
}

// Which optional collections have content. Cached in builds because every page header asks.
let optionalSections: Promise<{ thoughts: boolean; books: boolean }> | undefined;

export function getOptionalSections() {
  if (!optionalSections || import.meta.env.DEV) {
    optionalSections = Promise.all([getPublishedThoughts(), getPublishedBooks()])
      .then(([thoughts, books]) => ({ thoughts: thoughts.length > 0, books: books.length > 0 }));
  }
  return optionalSections;
}

// Format date for display
export function formatDate(date: Date, lang: Lang = 'ko'): string {
  // Fixed time zone so local and CI builds print the same day
  return date.toLocaleDateString(useDictionary(lang).locale, {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

// Format date for schema/ISO
export function formatDateISO(date: Date): string {
  return date.toISOString();
}

// Calculate reading time
export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200; // Average reading speed
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

// Extract excerpt from content
export function extractExcerpt(content: string, maxLength = 150): string {
  const plainText = content
    .replace(/#{1,6}\s/g, '') // Remove markdown headers
    .replace(/\*\*(.*?)\*\*/g, '$1') // Remove bold formatting
    .replace(/\*(.*?)\*/g, '$1') // Remove italic formatting
    .replace(/`(.*?)`/g, '$1') // Remove inline code formatting
    .replace(/\[(.*?)\]\(.*?\)/g, '$1') // Remove links, keep text
    .replace(/\n/g, ' ') // Replace newlines with spaces
    .trim();
    
  if (plainText.length <= maxLength) {
    return plainText;
  }
  
  return plainText.substring(0, maxLength).replace(/\s+\S*$/, '') + '...';
}

// Get all unique tags
export async function getAllTags(): Promise<string[]> {
  const [articles, thoughts, books] = await Promise.all([
    getPublishedArticles(),
    getPublishedThoughts(),
    getPublishedBooks()
  ]);
  
  const allTags = [
    ...articles.flatMap(item => item.data.tags),
    ...thoughts.flatMap(item => item.data.tags),
    ...books.flatMap(item => item.data.tags)
  ];
  
  return [...new Set(allTags)].sort();
}

// Get content by tag
export async function getContentByTag(tag: string) {
  const [articles, thoughts, books] = await Promise.all([
    getPublishedArticles(),
    getPublishedThoughts(),
    getPublishedBooks()
  ]);
  
  return {
    articles: articles.filter(item => item.data.tags.includes(tag)),
    thoughts: thoughts.filter(item => item.data.tags.includes(tag)),
    books: books.filter(item => item.data.tags.includes(tag))
  };
}
