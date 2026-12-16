// Creates a new piece of writing, ready to fill in.
// Usage: npm run new -- "The title" poem
//   kinds: essay, poem, story, shayari, review
import { existsSync, writeFileSync } from 'node:fs';

const [title, kind = 'essay'] = process.argv.slice(2);
const kinds = ['essay', 'poem', 'story', 'shayari', 'review'];

if (!title) {
  console.error('Give it a title:  npm run new -- "The title" poem');
  process.exit(1);
}
if (!kinds.includes(kind)) {
  console.error(`Kind must be one of: ${kinds.join(', ')}`);
  process.exit(1);
}

// "The Weight of Rain!" -> "the-weight-of-rain" (this becomes the web address)
const slug = title.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
const path = `src/content/writing/${slug}.md`;
if (existsSync(path)) {
  console.error(`${path} already exists.`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const verses = kind === 'shayari'
  ? `verses:
  - urdu: ""
    hindi: ""
    roman: ""
    english: ""
`
  : '';

writeFileSync(path, `---
title: "${title.replace(/"/g, '\\"')}"
date: ${today}
kind: ${kind}
summary: ""
${verses}draft: true
---

Write here.
`);
console.log(`Created ${path}\nIt's a draft: delete the "draft: true" line when it's ready to publish.`);
