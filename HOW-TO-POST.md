# How to post on your own

Every post is one Markdown file. Add a file, push it to GitHub, and about a minute
later it's live. It also shows up on the home page web automatically.

| Where it shows | Folder | Web address |
|---|---|---|
| Verse (everything you write: essays, poems, shayari, stories) | `src/content/verse/` | `/verse/<file-name>/` |
| Marginalia (lines you've read or heard, and your thoughts) | `src/content/marginalia/` | all on `/marginalia/` |

File names: lowercase, dashes, no spaces, ending in `.md`, e.g. `the-weight-of-rain.md`.

---

## Way 1: straight from the GitHub website (no setup)

Good for posting from anywhere, even your phone.

1. Go to **github.com/sameekshac8/sameekshac8.github.io**.
2. Open **src → content →** the folder from the table above.
3. Click **Add file → Create new file**, and name it.
4. Paste the template for that section (below) and fill it in.
5. Click **Commit changes**, then **Commit changes** again.
6. Wait about a minute (the **Actions** tab turns green), then refresh your site.

To fix a typo later: open the file on GitHub, click the ✏️ pencil, edit, commit.

## Way 2: on your laptop, with a live preview

In VS Code, open the `my-website` folder, then the terminal (**Ctrl+`**).

```bash
npm run new -- poem "the weight of rain"     # or: essay, shayari, story, marginalia
npm run dev                                  # preview at http://localhost:4321
```

The new file starts as a draft: it shows in the preview, never on the live site.
When it's ready, delete the `draft: true` line, then:

```bash
git add -A
git commit -m "New poem: the weight of rain"
git push
```

---

## Templates

Everything between the `---` lines is the "front matter". Your writing goes below it.

**Verse: an essay** (or `kind: story`, `review`, `note`)

```markdown
---
title: "can machines think?"
date: 2026-12-16
kind: essay
summary: "Optional: one line under the title in the list."
---

Your writing.
```

**Verse: a poem** (line breaks stay exactly as you type them)

```markdown
---
title: "the weight of rain"
date: 2026-12-16
kind: poem
---

first line
&emsp;&emsp;an indented line
\- a line that starts with a dash
```

- `kind: poem` matters: it's what keeps your line breaks. Without the right kind, lines run together.
- To indent a line, start it with `&emsp;` (one wide space each). Don't use 4 spaces or a tab:
  that turns the line into typewriter-font code, and the build will stop and tell you.
- A line starting with `- `, `* ` or `1. ` would become a list. Put a backslash before it: `\- `.

**Marginalia** (a line you read or heard: poem, book, documentary, a friend, anything)

```markdown
---
excerpt: |
  Do I dare
  Disturb the universe?
author: T. S. Eliot
title: "The Love Song of J. Alfred Prufrock"
date: 2026-12-16
---

What you thought about it. As long as you like.
```

Every note shows in full on the Marginalia page, newest first: the date, the lines in
quotation marks, "— author in “title”" on the right, then your thoughts. Nothing opens
into its own page.

- `excerpt`: the lines. With `|` on the first line, line breaks stay as you type them
  (good for poems). For one line of prose, `excerpt: "the sentence"` works too.
  No quotation marks needed around it: the page adds them. Keep it to a few lines for
  anything still under copyright.
- `title` and `date` are optional. For something a friend said, just use `excerpt` and
  `author` (`author: a friend`). Notes with no date go after the dated ones.
- `link` (optional): add `link: https://...` and the title becomes a link to it.

---

## Rules that apply everywhere

- `date` is always `YYYY-MM-DD`.
- `draft: true` hides anything from the live site (it still shows in `npm run dev`).
- To put a post away completely without deleting it, start its file name with `_`,
  e.g. `_can-machines-think.md`. Remove the `_` to bring it back.
- If something is wrong (a missing field, a date in the wrong format), the build
  stops and the old site stays up. The **Actions** tab shows a red ✗ and names the
  file and field.

## The home page web

You never edit the web by hand. Anything you've published in the last 6 months shows up,
connected to its section; projects always show. To show more or less of the past, change
`RECENT_MONTHS` in `src/data/web.ts`. The site rebuilds itself every Monday, so old pieces
drop off even in weeks you don't post.

## Writing in Markdown

```markdown
A blank line starts a new paragraph.

*italics*   **bold**   [a link](https://example.com)

## A heading

> A quote

- a list item
```

## Shayari

Run `npm run new -- shayari "Title"` to start one in Verse. Each verse can have any of
these four, and only the ones you fill in will show:

```yaml
verses:
  - urdu: "ہزاروں خواہشیں ایسی کہ ہر خواہش پہ دم نکلے"
    hindi: "हज़ारों ख़्वाहिशें ऐसी कि हर ख़्वाहिश पे दम निकले"
    roman: "hazāroñ ḳhvāhisheñ aisī ki har ḳhvāhish pe dam nikle"
    english: "A thousand desires, each one worth dying for"
```

For a second line inside one verse, write `\n` where the line breaks.

## Other things you can change yourself

| To change | Edit this file |
|---|---|
| The quote or the song | `src/data/home.ts` |
| A project | `src/data/projects.ts` |
| Colors | the top of `src/styles/global.css` |

---

## If something breaks

First, the good news: **a mistake can't take the live site down.** If a post has a
problem, the build stops and the old version of the site stays up until you fix it.

**How you'll know:** GitHub emails you "Run failed", and the **Actions** tab shows a red ✗.
Click the red run, then **build**, and scroll to the red text. It names the file, and
usually the line and what to change.

| What you see | What it means | Fix |
|---|---|---|
| `kind: Invalid enum value` | A misspelled kind | Copy it exactly from the template |
| `date: Invalid date` | Date in the wrong format | `YYYY-MM-DD`, e.g. `2026-12-16` |
| `Required` next to a field | A field is missing | Add it (e.g. Marginalia needs `excerpt` and `author`) |
| No error, but a line is cut short | A ` #` inside the `---` block hides everything after it | Put the value in double quotes |
| `...starts with 4 spaces or a tab...` | An indented poem line | Use `&emsp;` instead of spaces |
| `...would turn it into a bullet or numbered list` | A poem line starting with `-`, `*` or `1.` | Put `\` before it |
| `bad indentation` / `can not read a block mapping` | The spacing in the `---` block is off | Line it up exactly like the templates: two spaces, never tabs |
| A title with `:` in it fails | YAML reads the colon as a new field | Put the title in double quotes |

Fix the file (on GitHub: open it, ✏️ pencil, edit, commit). The site rebuilds and the red ✗
turns green.

**Things that need no fixing by you:**
- `npm audit` says there are vulnerabilities: these are in the tools that build the site,
  which never run on the live site. Ignore them. Don't run `npm audit fix --force`; it
  upgrades things in ways that can break the build.
- Don't upgrade Astro unless something forces you to.

**Slower things that wear out (every year or two):**
- **Publishing fails with "deprecated" in the message,** about `actions/checkout`,
  `withastro/action` or `actions/deploy-pages`. GitHub retires old versions. Open
  `.github/workflows/deploy.yml` and raise the number after the `@` by one (e.g. `@v4` → `@v5`).
  Check the newest version on each one's GitHub page (search its name) if unsure.
- **The weekly rebuild stops.** GitHub pauses scheduled runs in a repository after 60 days
  with no commits, and emails you first. Posting anything restarts the clock; or go to
  **Actions → Deploy to GitHub Pages → Enable workflow**.
- **The song's play button stops working.** Spotify changed their player. Everything else
  is unaffected. Remove the song from `src/data/home.ts` (or swap in a YouTube link, which
  also works).

**On your laptop:**
- **A change doesn't show up in the preview:** stop it (Ctrl+C in the terminal) and run
  `npm run dev` again. If that doesn't do it, delete the folder `node_modules/.vite` first.
- **`npm run dev` fails after a long break:** run `npm install` once, then try again.

**Keeping it light:**
- Resize photos to about 1500px wide before adding them to `public/`. A photo straight from
  a phone can be bigger than the entire rest of the site.
- Keep Marginalia excerpts to a few lines for poems still under copyright.
- If the home page web gets crowded (around 30 recent pieces), lower `RECENT_MONTHS`.
