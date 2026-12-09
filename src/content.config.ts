import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One file per note in src/content/notes/. The file name is the URL slug.
const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    /** Optional one-liner shown on the index. */
    excerpt: z.string().optional(),
    /** true: written but not published. */
    draft: z.boolean().default(false),
    /** Optional tags. */
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { notes };
