# How to post on your own

Every piece of writing is one Markdown file in `src/content/writing/`. Add a file,
push it to GitHub, and about a minute later it's live. Pick whichever way you like.

---

## Way 1: straight from the GitHub website (no setup)

Good for posting from anywhere, even your phone.

1. Go to **github.com/sameekshac8/sameekshac8.github.io**.
2. Open the folders **src → content → writing**.
3. Click **Add file → Create new file**.
4. Name it, ending in `.md`, e.g. `the-weight-of-rain.md`. The name becomes the web
   address: `sameekshac8.github.io/writing/the-weight-of-rain/`. Lowercase, dashes, no spaces.
5. Paste this at the top and fill it in:

   ```markdown
   ---
   title: "The Weight of Rain"
   date: 2026-12-16
   kind: poem
   summary: "One line that shows in the list."
   ---

   Your writing goes here.
   ```

6. Click **Commit changes**, then **Commit changes** again.
7. Wait about a minute (watch the **Actions** tab turn green), then refresh your site.

To fix a typo later: open the file on GitHub, click the ✏️ pencil, edit, commit.

---

## Way 2: on your laptop, with a live preview

Better for longer pieces: you see exactly how it'll look before anyone else does.

In VS Code, open the `my-website` folder, then open the terminal (**Ctrl+`**).

```bash
npm run new -- "The Weight of Rain" poem     # creates the file, as a draft
npm run dev                                  # preview at http://localhost:4321
```

Edit the new file in `src/content/writing/`. The preview updates every time you save.
Drafts show in the preview but never on the live site. When it's ready, delete the
`draft: true` line, then publish:

```bash
git add -A
git commit -m "New poem: The Weight of Rain"
git push
```

Live in about a minute.

---

## The fields at the top

| Field | What to put |
|---|---|
| `title` | The title, in quotes |
| `date` | `YYYY-MM-DD` |
| `kind` | One of `essay`, `poem`, `story`, `shayari`, `review` |
| `summary` | Optional. One line shown under the title in the list |
| `draft: true` | Optional. Hides it from the live site |
| `poet` | Optional. For a verse that isn't yours |

If something is wrong (a misspelled `kind`, a date in the wrong format), the build
stops and the old site stays up. The **Actions** tab on GitHub shows a red ✗ and says
which file and which field.

## Writing in Markdown

```markdown
A blank line starts a new paragraph.

*italics*   **bold**   [a link](https://example.com)

## A heading

> A quote

- a list item
```

Poems and shayari keep every line break exactly as you type it.

## Shayari

Run `npm run new -- "Title" shayari`, or copy `example-shayari.md`. Each verse can have
any of these four, and only the ones you fill in will show:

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
| The web on the home page | `src/data/web.ts` |
| A project | `src/data/projects.ts` |
| Colors | the top of `src/styles/global.css` |

Same routine for all of them: edit, then commit and push (or commit on GitHub).
