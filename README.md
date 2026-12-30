# My website

Live at **https://sameekshac8.github.io**. To post anything, see [HOW-TO-POST.md](HOW-TO-POST.md).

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
| The web on the home page | built automatically from your posts (`src/data/web.ts`, `RECENT_MONTHS`) |
| Projects list | `src/data/projects.ts` |
| Posts: verse, marginalia | a `.md` file in `src/content/<section>/` (see HOW-TO-POST.md) |
| What each post must contain | `src/content.config.ts` |
| Colors and fonts | the `:root` block in `src/styles/global.css` |
| Header, menu and footer | `src/layouts/Base.astro` |

Start a new post with `npm run new -- <essay|poem|shayari|story|marginalia> "Title"`.
Drafts show while you run `npm run dev` and never on the live site.

`old-starter/` is the previous plain-HTML version, kept locally for reference (not in git).
