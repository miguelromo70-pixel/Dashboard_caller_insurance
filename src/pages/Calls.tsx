import { useState } from 'react';
import { motion } from 'framer-motion';
import { PhoneIncoming, PhoneOutgoing, Play, FileText, Filter } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import ScoreBadge from '@/components/ui/ScoreBadge';
import Badge from '@/components/ui/Badge';
import { CALLS } from '@/lib/mockData';
import { relativeTime, cn } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';

function formatDuration(s: number) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

export default function Calls() {
  const { t, lang } = useI18n();
  const [direction, setDirection] = useState<'all' | 'inbound' | 'outbound'>('all');
  const calls = CALLS.filter((c) => direction === 'all' || c.direction === direction);

  const stats = { today: 84, avgDuration: 184, transferRate: 23.4, voicemailRate: 41.2 };

  return (
    <>
      <PageHeader
        title={t('calls.title')}
        subtitle={t('calls.subtitle')}
        actions={
          <button className="btn-outline">
            <Filter className="h-4 w-4" />
            {t('common.filters')}
          </button>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: t('calls.stats.today'), value: stats.today, hint: t('calls.stats.today.hint') },
          { label: t('calls.stats.avg'), value: formatDuration(stats.avgDuration), hint: t('calls.stats.avg.hint') },
          { label: t('calls.stats.transfer'), value: `${stats.transferRate}%`, hint: t('calls.stats.transfer.hint') },
          { label: t('calls.stats.voicemail'), value: `${stats.voicemailRate}%`, hint: t('calls.stats.voicemail.hint') },
        ].map((s, i) => (
          <Card key={s.label} delay={i * 0.05} className="p-4">
            <div className="text-[11px] uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
              {s.label}
            </div>
            <div className="num mt-1 text-2xl font-semibold">{s.value}</div>
            <div className="mt-0.5 text-[11px] text-neutral-500 dark:text-neutral-400">{s.hint}</div>
          </Card>
        ))}
      </div>

      <div className="card-glow card mb-4 flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-600" />
          </span>
          <div>
            <div className="text-sm font-medium">{t('calls.live.title')}</div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400">{t('calls.live.subtitle')}</div>
          </div>
        </div>
        <button className="btn-outline">{t('calls.live.cta')}</button>
      </div>

      <div className="mb-3 flex gap-1.5">
        {[
          { key: 'all', label: t('calls.tab.all') },
          { key: 'inbound', label: t('calls.tab.inbound') },
          { key: 'outbound', label: t('calls.tab.outbound') },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setDirection(tab.key as typeof direction)}
            className={cn(
              'rounded-xl px-3 py-1.5 text-xs font-medium transition',
              direction === tab.key
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800/60'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-sm">
          <thead className="border-b border-neutral-200/60 bg-neutral-50/60 text-left text-[11px] uppercase tracking-wide text-neutral-500 dark:border-neutral-800/60 dark:bg-neutral-900/40 dark:text-neutral-400">
            <tr>
              <th className="px-5 py-3 font-medium">{t('calls.col.lead')}</th>
              <th className="px-5 py-3 font-medium">{t('calls.col.direction')}</th>
              <th className="px-5 py-3 font-medium">{t('calls.col.language')}</th>
              <th className="px-5 py-3 font-medium">{t('calls.col.duration')}</th>
              <th className="px-5 py-3 font-medium">{t('calls.col.score')}</th>
              <th className="px-5 py-3 font-medium">{t('calls.col.outcome')}</th>
              <th className="px-5 py-3 font-medium">{t('calls.col.when')}</th>
              <th className="px-5 py-3 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200/60 dark:divide-neutral-800/60">
            {calls.map((c, i) => (
              <motion.tr
                key={c.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.02 }}
                className="hover:bg-neutral-50/60 dark:hover:bg-neutral-900/30"
              >
                <td className="px-5 py-3 font-medium">{c.leadName}</td>
                <td className="px-5 py-3">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-medium',
                      c.direction === 'inbound'
                        ? 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400'
                        : 'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400'
                    )}
                  >
                    {c.direction === 'inbound' ? (
                      <PhoneIncoming className="h-3 w-3" />
                    ) : (
                      <PhoneOutgoing className="h-3 w-3" />
                    )}
                    {c.direction}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <Badge variant="neutral">{c.language}</Badge>
                </td>
                <td className="num px-5 py-3 text-neutral-600 dark:text-neutral-300">
                  {formatDuration(c.duration)}
                </td>
                <td className="px-5 py-3">
                  <ScoreBadge status={c.status} score={c.score} />
                </td>
                <td className="px-5 py-3 text-neutral-600 dark:text-neutral-300">{c.outcome}</td>
                <td className="num px-5 py-3 text-[11px] text-neutral-500 dark:text-neutral-400">
                  {relativeTime(c.at, lang)}
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button className="btn-ghost h-8 w-8 p-0" title="Play recording">
                      <Play className="h-4 w-4" />
                    </button>
                    <button className="btn-ghost h-8 w-8 p-0" title="View transcript">
                      <FileText className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        </div>
      </Card>
    </>
  );
}
