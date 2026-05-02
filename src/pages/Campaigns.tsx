import { motion } from 'framer-motion';
import { Plus, Upload, MoreHorizontal, TrendingUp, ChevronRight } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { CAMPAIGNS } from '@/lib/mockData';
import { cn, formatCurrency } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';

const statusVariant = {
  Active: 'success',
  Paused: 'warn',
  Draft: 'neutral',
} as const;

export default function Campaigns() {
  const { t } = useI18n();
  const inbound = CAMPAIGNS.filter((c) => c.type === 'Inbound');
  const outbound = CAMPAIGNS.filter((c) => c.type === 'Outbound');

  return (
    <>
      <PageHeader
        title={t('campaigns.title')}
        subtitle={t('campaigns.subtitle')}
        actions={
          <>
            <button className="btn-outline">
              <Upload className="h-4 w-4" />
              {t('common.uploadCsv')}
            </button>
            <button className="btn-primary">
              <Plus className="h-4 w-4" />
              {t('campaigns.new')}
            </button>
          </>
        }
      />

      <Section title={t('campaigns.section.inbound')} campaigns={inbound} />
      <div className="mt-8" />
      <Section title={t('campaigns.section.outbound')} campaigns={outbound} />
    </>
  );
}

function Section({
  title,
  campaigns,
}: {
  title: string;
  campaigns: typeof CAMPAIGNS;
}) {
  const { t } = useI18n();
  return (
    <div>
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
        {title}
      </h2>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {campaigns.map((c, i) => {
          const conversionRate = c.leads > 0 ? (c.qualified / c.leads) * 100 : 0;
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="p-5">
                <div className="flex items-start justify-between">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Badge variant={statusVariant[c.status]}>{c.status}</Badge>
                      <Badge variant="default">{c.channel}</Badge>
                    </div>
                    <h3 className="mt-2 truncate text-sm font-semibold">{c.name}</h3>
                  </div>
                  <button className="btn-ghost h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      {t('campaigns.field.leads')}
                    </div>
                    <div className="num mt-1 text-lg font-semibold">{c.leads.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      {t('campaigns.field.qualified')}
                    </div>
                    <div className="num mt-1 text-lg font-semibold">{c.qualified.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      {t('campaigns.field.cpl')}
                    </div>
                    <div className="num mt-1 text-lg font-semibold">
                      {c.cpl ? formatCurrency(c.cpl) : '—'}
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-neutral-500 dark:text-neutral-400">{t('campaigns.field.qualRate')}</span>
                    <span className="num font-medium">{conversionRate.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800/60">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${conversionRate}%` }}
                      transition={{ duration: 0.8, delay: 0.2 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className={cn(
                        'h-full rounded-full',
                        conversionRate > 40
                          ? 'bg-emerald-500'
                          : conversionRate > 20
                          ? 'bg-amber-500'
                          : 'bg-brand-500'
                      )}
                    />
                  </div>
                </div>

                {c.spend !== undefined && c.spend > 0 && (
                  <div className="mt-4 flex items-center justify-between border-t border-neutral-200/60 pt-3 text-xs dark:border-neutral-800/60">
                    <span className="text-neutral-500 dark:text-neutral-400">
                      {t('campaigns.field.spend')}: <span className="num font-medium text-neutral-700 dark:text-neutral-300">{formatCurrency(c.spend)}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <TrendingUp className="h-3 w-3" />
                      ROI 3.1×
                    </span>
                  </div>
                )}

                <button className="mt-4 inline-flex w-full items-center justify-between rounded-xl bg-neutral-50 px-3 py-2 text-xs font-medium hover:bg-neutral-100 dark:bg-neutral-900/40 dark:hover:bg-neutral-800/60">
                  {t('common.viewDetail')}
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
