import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './data/journal' }),
  schema: z.object({
    title: z.string(),
    // Optional title and description for search results. The page heading keeps `title`.
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    excerpt: z.string(),
    category: z.string(),
    order: z.number(),
    readTime: z.string(),
    travelCredit: z.boolean().optional(),
    // Optional go-live time. The post stays out of the site until a build runs after this time
    // (the deploy workflow rebuilds every morning), e.g. 2026-12-21T06:00:00-05:00.
    publishAt: z.coerce.date().optional(),
    // Date first published (on LinkedIn for the 2025 posts), for posts without publishAt. Leave out when the date is not known.
    published: z.coerce.date().optional(),
    relatedLabel: z.string().optional(),
    relatedHref: z.string().optional(),
    starter: z.string().optional(),
    cover: z.string(),
    coverAlt: z.string(),
    author: z.object({ name: z.string(), role: z.string(), image: z.string() }),
    featured: z.boolean().optional(),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './data/legal' }),
  schema: z.object({
    title: z.string(),
    lines: z.array(z.string()),
    description: z.string(),
    intro: z.string(),
    updated: z.string(),
    order: z.number(),
    hidden: z.boolean().optional(),
  }),
});

export const collections = { journal, legal };
