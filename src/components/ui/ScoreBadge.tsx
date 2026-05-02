import { cn } from '@/lib/utils';
import type { LeadStatus } from '@/lib/mockData';

const styles: Record<LeadStatus, string> = {
  HOT: 'bg-brand-600 text-white shadow-[0_0_0_3px_rgba(220,38,38,0.15)]',
  WARM: 'bg-amber-500 text-white shadow-[0_0_0_3px_rgba(245,158,11,0.15)]',
  COLD: 'bg-sky-500 text-white shadow-[0_0_0_3px_rgba(14,165,233,0.15)]',
  DQ: 'bg-neutral-400 text-white dark:bg-neutral-700 dark:text-neutral-300',
};

const labels: Record<LeadStatus, string> = {
  HOT: 'HOT',
  WARM: 'WARM',
  COLD: 'COLD',
  DQ: 'DQ',
};

export default function ScoreBadge({
  status,
  score,
  size = 'sm',
}: {
  status: LeadStatus;
  score?: number;
  size?: 'sm' | 'md';
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-semibold uppercase tracking-wide',
        size === 'sm' ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-xs',
        styles[status]
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
      {labels[status]}
      {score !== undefined && <span className="num font-mono opacity-90">· {score}</span>}
    </span>
  );
}
