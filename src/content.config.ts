import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const talks = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/talks' }),
  schema: z.object({
    no: z.number(),
    title: z.string(),
    speaker: z.string(),
    affiliation: z.string().optional(),
    speakerUrl: z.string().url().optional(),
    bio: z.string().optional(),
    host: z.string().optional(),
    date: z.coerce.date(),
    duration: z.number().default(60),
    topics: z.array(z.string()).default([]),
    summary: z.string(),
    register: z.string().url().optional(),
    live: z.string().url().optional(),
    video: z.string().url().optional(),
    slides: z.string().url().optional(),
    paper: z.string().url().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    authors: z.array(z.string()).default([]),
    kind: z.enum(['观点', '解读', '访谈', '公告']).default('观点'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const counterpoints = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/counterpoints' }),
  schema: z.object({
    no: z.number(),
    title: z.string(), // 争论的问题
    summary: z.string(),
    // 各方立场：至少两方，每方一句话的立场和参与者。
    sides: z
      .array(z.object({ stance: z.string(), people: z.array(z.string()).default([]) }))
      .min(2),
    host: z.string().optional(),
    date: z.coerce.date(),
    duration: z.number().default(90),
    topics: z.array(z.string()).default([]),
    register: z.string().url().optional(),
    live: z.string().url().optional(),
    video: z.string().url().optional(),
  }),
});

export const collections = { talks, blog, counterpoints };
