// The web on the home page, built automatically from things I've made.
// Every node opens something. You never edit this file to add a node:
// publish an essay, poem, note or project and it appears on its own.
//
//   section nodes (hollow): Projects, Verse, Marginalia
//   piece nodes (filled): each essay, poem, note or project, linked to its section
//
// To make it a web rather than separate clusters, each piece is also linked to the
// piece I made just before it, whatever section that was in: a thread through time.
//
// Only recent pieces show, so the web stays a picture of what's on my mind now.
import { getCollection } from 'astro:content';
import { projects } from './projects';
import { visible } from '../lib/dates';

export const RECENT_MONTHS = 6;     // change this to show more or less of the past

export interface WebNode {
  id: string;
  label: string;
  kind: 'section' | 'piece';
  href: string;
}

const cutoff = new Date();
cutoff.setMonth(cutoff.getMonth() - RECENT_MONTHS);
const recent = (d: Date) => d >= cutoff;
const short = (s: string) => (s.length > 22 ? s.slice(0, 20).trimEnd() + '…' : s);

export async function buildWeb() {
  const nodes: WebNode[] = [];
  const links: [string, string][] = [];
  const dated: { id: string; date: Date }[] = [];

  type Piece = { id: string; label: string; href: string; date?: Date };
  function section(id: string, label: string, href: string, pieces: Piece[]) {
    if (pieces.length === 0) return;          // a section with nothing recent stays off the web
    nodes.push({ id, label, kind: 'section', href });
    for (const p of pieces) {
      const pid = `${id}/${p.id}`;
      nodes.push({ id: pid, label: short(p.label), kind: 'piece', href: p.href });
      links.push([id, pid]);
      if (p.date) dated.push({ id: pid, date: p.date });
    }
  }

  section('projects', 'Projects', '/projects/',
    projects.filter((p) => !p.draft && p.href)
      .map((p) => ({ id: p.title, label: p.title, href: p.href! })));

  const verse = (await getCollection('verse', visible)).filter((p) => recent(p.data.date));
  section('verse', 'Verse', '/verse/', verse.map((p) => ({ id: p.id, label: p.data.title, href: `/verse/${p.id}/`, date: p.data.date })));

  // A note with no title is labelled with its opening words; one with no date always shows.
  const notes = (await getCollection('marginalia', visible)).filter((p) => !p.data.date || recent(p.data.date));
  section('marginalia', 'Marginalia', '/marginalia/',
    notes.map((p) => ({ id: p.id, label: p.data.title ?? p.data.excerpt, href: `/marginalia/#${p.id}`, date: p.data.date })));

  // The thread through time: oldest to newest, each piece linked to the one before it.
  dated.sort((a, b) => a.date.getTime() - b.date.getTime());
  for (let i = 1; i < dated.length; i++) links.push([dated[i - 1].id, dated[i].id]);

  // Join the sections in a loose ring so the web is one piece, not separate islands.
  const sections = nodes.filter((n) => n.kind === 'section');
  if (sections.length > 1) {
    sections.forEach((s, i) => {
      const next = sections[(i + 1) % sections.length];
      if (sections.length > 2 || i === 0) links.push([s.id, next.id]);
    });
  }

  return { nodes, links };
}
