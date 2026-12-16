# My website

Live at **https://sameekshac8.github.io**. To post writing, see [HOW-TO-POST.md](HOW-TO-POST.md).

Built with [Astro](https://astro.build) and TypeScript.

## Run it

```bash
npm install      # first time only
npm run dev      # preview at http://localhost:4321, updates as you save
npm run build    # the finished site goes in dist/
```

## Where things live

| To change | Edit |
|---|---|
| Quote and song on the home page | `src/data/home.ts` |
| The web on the home page | `src/data/web.ts` (nodes and links) |
| Projects list | `src/data/projects.ts` |
| A piece of writing | add a `.md` file to `src/content/writing/` |
| Colors and fonts | the `:root` block in `src/styles/global.css` |
| Header and footer | `src/layouts/Base.astro` |

## Adding writing

Create `src/content/writing/my-piece.md`. Its address will be `/writing/my-piece/`.

```markdown
---
title: "The title"
date: 2026-12-15
kind: essay            # essay, poem, story, shayari or review
summary: One line for the list.
draft: true            # remove when it's ready to go live
---

The text, in Markdown.
```

For shayari, run `npm run new -- "Title" shayari`: verses go in the `verses` list, in Urdu,
Devanagari, transliteration and translation (any you like).

Drafts show while you run `npm run dev` and never on the live site.

`old-starter/` is the previous plain-HTML version, kept locally for reference (not in git).
