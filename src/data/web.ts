// The web on the home page: what I think about, and how it connects.
// "idea" nodes are interests; "piece" nodes are things you can click and read.
// Add a node, then link it to at least one other node by id.

export interface WebNode {
  id: string;
  label: string;
  kind: 'idea' | 'piece';
  href?: string;     // pieces link somewhere
}

export const nodes: WebNode[] = [
  // ideas
  { id: 'belief', label: 'how beliefs change', kind: 'idea' },
  { id: 'quine', label: 'Quine', kind: 'idea' },
  { id: 'mind', label: 'philosophy of mind', kind: 'idea' },
  { id: 'sim', label: 'simulation', kind: 'idea' },
  { id: 'java', label: 'Java', kind: 'idea' },
  { id: 'speed', label: 'fast code', kind: 'idea' },
  { id: 'questions', label: 'questions I ask friends', kind: 'idea' },
  { id: 'film', label: 'film', kind: 'idea' },
  { id: 'cinematography', label: 'cinematography', kind: 'idea' },
  { id: 'taste', label: 'taste', kind: 'idea' },
  { id: 'food', label: 'food', kind: 'idea' },
  { id: 'poetry', label: 'poetry', kind: 'idea' },
  { id: 'shayari', label: 'Urdu & Hindi shayari', kind: 'idea' },
  { id: 'stories', label: 'short stories', kind: 'idea' },
  { id: 'agents', label: 'AI agents', kind: 'idea' },

  // pieces
  { id: 'wob', label: 'Web of Belief', kind: 'piece', href: '/projects/web-of-belief/' },
  { id: 'mono', label: 'Monoculture', kind: 'piece', href: '/projects/' },
  { id: 'writing', label: 'Writing', kind: 'piece', href: '/writing/' },
  { id: 'projects', label: 'Projects', kind: 'piece', href: '/projects/' },
];

// [from, to]: an undirected link
export const links: [string, string][] = [
  ['wob', 'belief'], ['wob', 'quine'], ['wob', 'sim'], ['wob', 'java'], ['wob', 'speed'],
  ['quine', 'belief'], ['quine', 'mind'], ['mind', 'belief'], ['mind', 'agents'],
  ['sim', 'java'], ['java', 'speed'], ['sim', 'mono'],
  ['mono', 'film'], ['mono', 'taste'], ['film', 'cinematography'], ['film', 'taste'],
  ['taste', 'food'], ['questions', 'belief'], ['questions', 'mind'],
  ['writing', 'poetry'], ['writing', 'shayari'], ['writing', 'stories'], ['writing', 'mind'],
  ['writing', 'film'], ['writing', 'food'], ['poetry', 'shayari'], ['stories', 'questions'],
  ['projects', 'wob'], ['projects', 'mono'], ['projects', 'agents'],
];
