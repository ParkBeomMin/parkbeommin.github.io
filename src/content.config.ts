import { defineCollection } from 'astro:content';
import { z } from 'zod';
import { glob } from 'astro/loaders';
import { TOPIC_IDS } from './data/topics';

const articleCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.date(),
    updatedAt: z.date().optional(),
    type: z.literal('article'),
    category: z.enum(TOPIC_IDS).optional(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    readingTime: z.number().optional(),
  }).refine((data) => data.draft || data.category !== undefined, {
    // Published articles must belong to a topic, otherwise the build fails
    message: `category is required for published articles: ${TOPIC_IDS.join(', ')}`,
    path: ['category'],
  }),
});

// English versions share the file name of the Korean post; everything else is inherited from it
const articleEnCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles-en' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    coverAlt: z.string().optional(),
  }),
});

const thoughtCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/thoughts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    publishedAt: z.date(),
    updatedAt: z.date().optional(),
    type: z.literal('thought'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const bookCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/bookshelf' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    publishedAt: z.date(),
    updatedAt: z.date().optional(),
    type: z.literal('book'),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    draft: z.boolean().default(false),
    bookAuthor: z.string(),
    bookCover: z.string().optional(),
    readingTime: z.number().optional(),
  }),
});

export const collections = {
  articles: articleCollection,
  articlesEn: articleEnCollection,
  thoughts: thoughtCollection,
  bookshelf: bookCollection,
};
