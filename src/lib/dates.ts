// e.g. "Dec 16, 2026". timeZone UTC so the date never shifts by a day.
export const fmt = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

// Drafts only appear while you're previewing locally (npm run dev).
export const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;
