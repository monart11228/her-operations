import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per course in src/content/courses/
const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    code: z.string(),            // e.g. "MG316" — also used in URLs (lowercase)
    title: z.string(),
    term: z.string().optional(), // e.g. "Spring 2027"
    summary: z.string(),
    order: z.number().default(99),
    active: z.boolean().default(true),
    weeks: z.array(z.object({ week: z.number(), topic: z.string() })).default([]),
  }),
});

// One Markdown file per news commentary post in src/content/news/
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    courses: z.array(z.string()).default([]),   // e.g. ["mg316"]
    week: z.number().optional(),                // ties the post to a course week
    topics: z.array(z.string()).default([]),    // e.g. ["Queueing", "Capacity"]
    source: z.object({ name: z.string(), url: z.string().url() }).optional(),
    question: z.string().optional(),            // discussion question for class
    draft: z.boolean().default(false),
  }),
});

// One Markdown file per interactive tool / creative piece in src/content/lab/
// The tool itself lives in public/lab/<slug>/index.html (or links elsewhere).
const lab = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lab' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    kind: z.enum(['Simulator', 'Calculator', 'Visual explainer', 'Game', 'Slides', 'Other']).default('Other'),
    courses: z.array(z.string()).default([]),
    url: z.string(),             // "/lab/queue-calculator/" or an external link
    date: z.coerce.date(),
  }),
});

export const collections = { courses, news, lab };
