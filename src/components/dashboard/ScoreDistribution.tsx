import { motion } from 'framer-motion';
import { computeKpis } from '@/lib/mockData';
import { useI18n } from '@/lib/i18n';
import Card from '../ui/Card';

export default function ScoreDistribution() {
  const { t } = useI18n();
  const k = computeKpis();
  const segs = [
    { label: 'HOT', value: k.hot, color: '#dc2626' },
    { label: 'WARM', value: k.warm, color: '#f59e0b' },
    { label: 'COLD', value: k.cold, color: '#0ea5e9' },
    { label: 'DQ', value: k.dq, color: '#737373' },
  ];

  return (
    <Card delay={0.18} className="p-6">
      <div className="mb-5">
        <h3 className="text-sm font-semibold">{t('scoredist.title')}</h3>
        <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
          {t('scoredist.subtitle')}
        </p>
      </div>

      <div className="mb-4 flex h-3 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800/60">
        {segs.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ width: 0 }}
            animate={{ width: `${(s.value / k.total) * 100}%` }}
            transition={{ duration: 0.7, delay: 0.2 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            style={{ background: s.color }}
            className="h-full"
          />
        ))}
      </div>

      <div className="grid grid-cols-4 gap-3">
        {segs.map((s) => (
          <div key={s.label} className="flex flex-col items-start gap-1">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.color }} />
              {s.label}
            </div>
            <div className="num text-xl font-semibold">{s.value}</div>
            <div className="text-[10px] text-neutral-500 dark:text-neutral-400">
              {((s.value / k.total) * 100).toFixed(0)}%
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
