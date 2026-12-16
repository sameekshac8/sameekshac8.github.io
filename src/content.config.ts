// Defines what a piece of writing must contain. Astro checks every file in
// src/content/writing against this, so a typo in a date or kind fails the build
// instead of quietly breaking a page.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    kind: z.enum(['essay', 'poem', 'story', 'shayari', 'review']),
    summary: z.string().optional(),
    // For shayari: each verse in up to four forms. All optional except one.
    verses: z.array(z.object({
      urdu: z.string().optional(),
      hindi: z.string().optional(),
      roman: z.string().optional(),     // transliteration
      english: z.string().optional(),   // translation
    })).optional(),
    poet: z.string().optional(),        // if the verse isn't yours
    draft: z.boolean().default(false),  // drafts show while you run `npm run dev`, never on the live site
  }),
});

export const collections = { writing };
