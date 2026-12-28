import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES } from './config';

/** One file per project and language: projects/en/<project>.md and projects/ro/<project>.md. */
const projects = defineCollection({
  loader: glob({ pattern: '{en,ro}/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      kind: z.string(),
      category: z.enum(CATEGORIES),
      /** Its place inside the category. */
      order: z.number(),
      stack: z.array(z.string()),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      /** What makes the project different, shown large under the first picture. */
      highlights: z.object({ title: z.string(), items: z.array(z.object({ title: z.string(), text: z.string() })) }).optional(),
      /** The first picture is also the one on the home page. */
      shots: z.array(z.object({ src: image(), alt: z.string(), caption: z.string() })).min(1),
    }),
});

export const collections = { projects };
