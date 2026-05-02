import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';
import Card from '../ui/Card';

interface Props {
  label: string;
  value: string | number;
  delta?: number;
  hint?: string;
  icon: LucideIcon;
  accent?: 'red' | 'amber' | 'sky' | 'emerald' | 'neutral';
  delay?: number;
}

const accentMap = {
  red: 'from-brand-500/15 to-transparent text-brand-600 dark:text-brand-400',
  amber: 'from-amber-500/15 to-transparent text-amber-600 dark:text-amber-400',
  sky: 'from-sky-500/15 to-transparent text-sky-600 dark:text-sky-400',
  emerald: 'from-emerald-500/15 to-transparent text-emerald-600 dark:text-emerald-400',
  neutral: 'from-neutral-500/10 to-transparent text-neutral-600 dark:text-neutral-300',
};

export default function KpiCard({
  label,
  value,
  delta,
  hint,
  icon: Icon,
  accent = 'red',
  delay = 0,
}: Props) {
  const { t } = useI18n();
  const positive = (delta ?? 0) >= 0;
  return (
    <Card delay={delay} className="relative overflow-hidden p-5">
      <div
        className={cn(
          'pointer-events-none absolute inset-0 bg-gradient-to-br',
          accentMap[accent]
        )}
      />
      <div className="relative flex items-start justify-between">
        <div>
          <div className="text-xs font-medium uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
            {label}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.1 }}
            className="num mt-2 text-3xl font-semibold tracking-tight"
          >
            {value}
          </motion.div>
          {hint && (
            <div className="mt-1 text-[11px] text-neutral-500 dark:text-neutral-400">{hint}</div>
          )}
        </div>
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-xl',
            accentMap[accent].split(' ').slice(-2).join(' '),
            'bg-white/60 dark:bg-neutral-900/60'
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {delta !== undefined && (
        <div className="relative mt-4 flex items-center gap-1.5 text-xs">
          <span
            className={cn(
              'inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-medium',
              positive
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400'
                : 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
            )}
          >
            {positive ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}
            {positive ? '+' : ''}
            {delta}%
          </span>
          <span className="text-neutral-500 dark:text-neutral-400">{t('overview.kpi.deltaWeek')}</span>
        </div>
      )}
    </Card>
  );
}
