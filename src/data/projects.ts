// The projects page is built from this list. Newest first.
// `draft: true` keeps a project off the site until it's ready.

export interface Project {
  title: string;
  year: string;
  context: string;          // Personal, a class, a club...
  summary: string;          // one or two sentences
  tags: string[];
  href?: string;            // a page on this site, or an outside link
  code?: string;            // link to the source code
  status?: string;          // e.g. "in progress"
  draft?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Web of Belief',
    year: '2026',
    context: 'Personal research',
    summary:
      "A Java simulation of Quine's idea that beliefs form a web. I argued with 240,000 simulated minds to see which beliefs change, which snap back, and why.",
    tags: ['Java', 'R', 'Simulation', 'Philosophy'],
    href: '/projects/web-of-belief/',
    code: 'https://github.com/sameekshac8/web-of-belief',
    status: 'in progress',
  },
  {
    title: 'Monoculture',
    year: '2026',
    context: 'Personal research',
    summary: 'Do recommendation algorithms make everyone’s taste in film the same? A simulation, designed and next in line.',
    tags: ['Simulation', 'Recommender systems', 'Film'],
    status: 'designing',
  },
  {
    title: 'HDF Group client project',
    year: '2026',
    context: 'REVAMP, agentic AI club',
    // EDIT ME: one sentence on what you built and what came of it
    summary: 'Engineering work on an agentic AI project for The HDF Group, a REVAMP client.',
    tags: ['AI agents', 'Client work'],
  },
  {
    title: 'Roost',
    year: '2026',
    context: 'Personal',
    summary: 'A one-stop solution for all things student housing in Champaign-Urbana.',
    tags: ['Web app', 'Student housing'],
  },
  {
    title: 'This website',
    year: '2026',
    context: 'Personal',
    summary: 'Built with Astro and TypeScript. The web on the home page is laid out by a small physics simulation written from scratch.',
    tags: ['Astro', 'TypeScript', 'SVG'],
    href: '/',
  },
];
