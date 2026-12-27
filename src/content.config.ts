import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const materials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/materials' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    locale: z.enum(['zh', 'en']),
    slugKey: z.string(),
    category: z.enum(['biography', 'documents', 'secondary', 'hangzhou', 'photographs', 'memoirs', 'sites']),
    date: z.string(),
    year: z.number().optional(),
    location: z.string().optional(),
    materialType: z.string(),
    source: z.string(),
    archiveId: z.string(),
    summary: z.string(),
    summaryOrigin: z.string(),
    image: z.string().optional(),
    imageCaption: z.string().optional(),
    isPlaceholder: z.boolean().default(true),
    featured: z.boolean().default(false),
    addedOrder: z.number().optional(),
  }),
});

export const collections = { materials };
