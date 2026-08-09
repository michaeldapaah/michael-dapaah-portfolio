import type { Status } from '@/data/portfolio';

export function statusStyles(status: Status): string {
  switch (status) {
    case 'In Development':
      return 'bg-signal-500/15 text-signal-400 border border-signal-500/30';
    case 'Prototype / Development':
      return 'bg-signal-500/15 text-signal-400 border border-signal-500/30';
    case 'Product Design / Completed Design Work':
      return 'bg-accent-500/15 text-accent-400 border border-accent-500/30';
    case 'Built / Evolving':
      return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30';
    case 'Built':
      return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30';
    case 'Web Application':
      return 'bg-accent-500/10 text-accent-300 border border-accent-500/25';
    default:
      return 'border';
  }
}
