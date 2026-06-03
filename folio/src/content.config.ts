import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// The single validated contract for all long-form content. Schema is the one
// place content shape is enforced; index listings, [slug] renderers, and
// BaseHead metadata all read from these.

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    ogImage: z.string().optional(),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    client: z.string(),
    pagesBefore: z.number(),
    pagesAfter: z.number(),
    summary: z.string(),
    heroColor: z.enum(['home', 'work', 'studio', 'journal', 'begin']),
    ogImage: z.string().optional(),
  }),
});

export const collections = { journal, caseStudies };
