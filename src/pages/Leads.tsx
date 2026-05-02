import { useMemo, useState } from 'react';
import { Search, Upload, Plus } from 'lucide-react';
import { LEADS, type LeadStatus, type Lead } from '@/lib/mockData';
import { useI18n } from '@/lib/i18n';
import PageHeader from '@/components/ui/PageHeader';
import LeadRow from '@/components/leads/LeadRow';
import LeadDetail from '@/components/leads/LeadDetail';
import { cn } from '@/lib/utils';

export default function Leads() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<'ALL' | LeadStatus>('ALL');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Lead | null>(() => {
    if (typeof window === 'undefined') return null;
    return window.matchMedia('(min-width: 1280px)').matches ? LEADS[0] : null;
  });

  const FILTERS: ({ key: 'ALL' | LeadStatus; label: string; color: string })[] = [
    { key: 'ALL', label: t('common.all'), color: 'bg-neutral-200 dark:bg-neutral-800' },
    { key: 'HOT', label: 'HOT', color: 'bg-brand-600' },
    { key: 'WARM', label: 'WARM', color: 'bg-amber-500' },
    { key: 'COLD', label: 'COLD', color: 'bg-sky-500' },
    { key: 'DQ', label: 'DQ', color: 'bg-neutral-500' },
  ];

  const filtered = useMemo(() => {
    return LEADS.filter((l) => {
      if (filter !== 'ALL' && l.status !== filter) return false;
      if (!query) return true;
      const q = query.toLowerCase();
      return (
        l.name.toLowerCase().includes(q) ||
        l.phone.includes(q) ||
        l.zip.includes(q) ||
        l.city.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q)
      );
    }).sort((a, b) => b.score - a.score);
  }, [filter, query]);

  const counts = useMemo(() => {
    return {
      ALL: LEADS.length,
      HOT: LEADS.filter((l) => l.status === 'HOT').length,
      WARM: LEADS.filter((l) => l.status === 'WARM').length,
      COLD: LEADS.filter((l) => l.status === 'COLD').length,
      DQ: LEADS.filter((l) => l.status === 'DQ').length,
    };
  }, []);

  return (
    <>
      <PageHeader
        title={t('leads.title')}
        subtitle={t('leads.subtitle.count', { n: filtered.length, total: LEADS.length })}
        actions={
          <>
            <button className="btn-outline">
              <Upload className="h-4 w-4" />
              {t('common.uploadCsv')}
            </button>
            <button className="btn-primary">
              <Plus className="h-4 w-4" />
              {t('header.newLead')}
            </button>
          </>
        }
      />

      <div className="flex">
        <div className="min-w-0 flex-1">
          <div className="card mb-4 flex flex-wrap items-center gap-3 p-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('leads.search')}
                className="input w-full pl-9"
              />
            </div>
            <div className="flex items-center gap-1.5">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-medium transition',
                    filter === f.key
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                      : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800/60'
                  )}
                >
                  <span className={cn('h-2 w-2 rounded-full', f.color)} />
                  {f.label}
                  <span className="num text-[10px] opacity-70">{counts[f.key]}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            {filtered.map((lead, i) => (
              <LeadRow
                key={lead.id}
                lead={lead}
                active={selected?.id === lead.id}
                onClick={() => setSelected(lead)}
                index={i}
              />
            ))}
            {filtered.length === 0 && (
              <div className="card p-10 text-center text-sm text-neutral-500 dark:text-neutral-400">
                {t('leads.empty')}
              </div>
            )}
          </div>
        </div>

        <LeadDetail lead={selected} onClose={() => setSelected(null)} />
      </div>
    </>
  );
}
