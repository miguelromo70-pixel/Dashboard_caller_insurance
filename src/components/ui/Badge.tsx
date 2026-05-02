import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type Variant = 'default' | 'success' | 'warn' | 'info' | 'danger' | 'neutral';

const variants: Record<Variant, string> = {
  default: 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800/80 dark:text-neutral-300',
  success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
  warn: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
  info: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400',
  danger: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400',
  neutral: 'bg-neutral-200/60 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300',
};

export default function Badge({
  children,
  variant = 'default',
  className,
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
