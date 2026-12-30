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
    title: 'web of belief',
    year: '2026',
    context: 'Personal research',
    summary: 'a java simulation based on Quine\'s idea that beliefs exist in the form of a "web".',
    tags: ['Java', 'R', 'Simulation', 'Philosophy'],
    href: '/projects/web-of-belief/',
    code: 'https://github.com/sameekshac8/web-of-belief',
    status: 'in progress',
    draft: true,            // to bring it back: delete this line and rename src/pages/projects/_web-of-belief.astro without the _
  },
  {
    title: 'Monoculture',
    year: '2026',
    context: 'Personal research',
    summary: 'Do recommendation algorithms make everyone’s taste in film the same? A simulation, designed and next in line.',
    tags: ['Simulation', 'Recommender systems', 'Film'],
    status: 'designing',
    draft: true,
  },
  {
    title: 'HDF Group client project',
    year: '2026',
    context: 'REVAMP, agentic AI club',
    // EDIT ME: one sentence on what you built and what came of it
    summary: 'Engineering work on an agentic AI project for The HDF Group, a REVAMP client.',
    tags: ['AI agents', 'Client work'],
    draft: true,
  },
  {
    title: 'roost',
    year: '2026',
    context: 'Personal',
    href: 'https://roost.roost-cu.workers.dev',
    summary: 'one stop solution for all things student housing in chambana',
    tags: ['Web app', 'Student housing'],
  },
  {
    title: 'This website',
    year: '2026',
    context: 'Personal',
    summary: 'Built with Astro and TypeScript. The web on the home page is laid out by a small physics simulation written from scratch.',
    tags: ['Astro', 'TypeScript', 'SVG'],
    href: '/',
    draft: true,
  },
];
