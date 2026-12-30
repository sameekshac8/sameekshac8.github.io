// Creates a new post, ready to fill in.
// Usage: npm run new -- <where> "The title"
//   where: essay, poem, shayari, story, marginalia
//   e.g.   npm run new -- poem "the weight of rain"
import { existsSync, writeFileSync } from 'node:fs';

const [where, title] = process.argv.slice(2);
const today = new Date().toISOString().slice(0, 10);

const templates = {
  essay: { dir: 'verse', front: `date: ${today}\nkind: essay` },
  story: { dir: 'verse', front: `date: ${today}\nkind: story` },
  poem: { dir: 'verse', front: `date: ${today}\nkind: poem` },
  shayari: { dir: 'verse', front: `date: ${today}\nkind: shayari\nverses:\n  - urdu: ""\n    hindi: ""\n    roman: ""\n    english: ""` },
  marginalia: { dir: 'marginalia', front: `excerpt: |\n  the lines you're writing about\nauthor: ""\ndate: ${today}` },
};

if (!templates[where] || !title) {
  console.error('Usage:  npm run new -- <where> "The title"');
  console.error(`  where is one of: ${Object.keys(templates).join(', ')}`);
  process.exit(1);
}

// "The Weight of Rain!" -> "the-weight-of-rain" (this becomes the web address)
const slug = title.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
const { dir, front } = templates[where];
const path = `src/content/${dir}/${slug}.md`;
if (existsSync(path)) {
  console.error(`${path} already exists.`);
  process.exit(1);
}

writeFileSync(path, `---
title: "${title.replace(/"/g, '\\"')}"
${front}
draft: true
---

Write here.
`);
console.log(`Created ${path}\nIt's a draft: delete the "draft: true" line when it's ready to publish.`);
