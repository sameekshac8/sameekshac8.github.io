// Defines what each kind of post must contain. Astro checks every file against
// these, so a typo in a date or tag fails the build instead of quietly breaking a page.
//
//   src/content/verse/        -> Verse (everything you write: essays, poems, shayari, stories)
//   src/content/marginalia/   -> Marginalia (lines you've read or heard, and your thoughts)
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// A file whose name starts with _ is put away: kept here, but not on the site or in the preview.

// Shared by every collection: drafts show while you run `npm run dev`, never on the live site.
const draft = z.boolean().default(false);

const verse = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/verse' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    // poem and shayari keep every line break exactly as typed; the rest flow as paragraphs.
    kind: z.enum(['essay', 'poem', 'shayari', 'story', 'review', 'note']),
    summary: z.string().optional(),
    // For shayari: each verse in up to four forms. Use whichever you want.
    verses: z.array(z.object({
      urdu: z.string().optional(),
      hindi: z.string().optional(),
      roman: z.string().optional(),     // transliteration
      english: z.string().optional(),   // translation
    })).optional(),
    draft,
  }),
});

const marginalia = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/marginalia' }),
  schema: z.object({
    excerpt: z.string(),                // the lines you're writing about
    author: z.string(),                 // who wrote or said them
    title: z.string().optional(),       // the poem, book or essay they're from, if any
    link: z.string().url().optional(),  // makes the title a link
    date: z.coerce.date().optional(),   // notes without one go after the dated ones
    draft,
  }),
});

export const collections = { verse, marginalia };
