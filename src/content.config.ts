import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const recipes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recipes' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    photo: image().optional(),
    servings: z.number(),
    prepMins: z.number(),
    cookMins: z.number(),
    belizeanName: z.string().optional(),
    ingredients: z.array(z.object({
      item: z.string(),
      ukSub: z.string().optional(),
      sourcedFrom: z.array(z.string()).optional(),
    })),
    steps: z.array(z.string()),
    tags: z.array(z.string()).default([]),
    updated: z.date(),
  }),
});

const suppliers = defineCollection({
  loader: file('./src/data/suppliers.yaml'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    type: z.enum(['shop', 'market', 'online']),
    sells: z.array(z.string()),
    region: z.string(),
    url: z.string().url().optional(),
    notes: z.string().optional(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    published: z.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { recipes, suppliers, posts };
