import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Download } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useI18n } from '@/lib/i18n';
import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import { SOURCE_BREAKDOWN, TREND_14D } from '@/lib/mockData';
import { formatCurrency } from '@/lib/utils';

export default function Reports() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === 'dark';

  const grid = isDark ? '#262626' : '#e5e5e5';
  const axis = isDark ? '#737373' : '#a3a3a3';
  const tooltipStyle = {
    background: isDark ? '#171717' : '#ffffff',
    border: `1px solid ${isDark ? '#262626' : '#e5e5e5'}`,
    borderRadius: 12,
    fontSize: 12,
  };

  const totalSpend = 22410;
  const policiesIssued = 64;
  const cpa = totalSpend / policiesIssued;

  return (
    <>
      <PageHeader
        title={t('reports.title')}
        subtitle={t('reports.subtitle')}
        actions={
          <button className="btn-outline">
            <Download className="h-4 w-4" />
            {t('common.exportPdf')}
          </button>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: t('reports.kpi.spend'), value: formatCurrency(totalSpend), hint: t('reports.kpi.spend.hint') },
          { label: t('reports.kpi.policies'), value: policiesIssued, hint: t('reports.kpi.policies.hint') },
          { label: t('reports.kpi.cpa'), value: formatCurrency(cpa), hint: t('reports.kpi.cpa.hint') },
          { label: t('reports.kpi.ltv'), value: formatCurrency(2840), hint: t('reports.kpi.ltv.hint') },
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

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card delay={0.1} className="p-6">
          <h3 className="mb-4 text-sm font-semibold">{t('reports.cpl.title')}</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SOURCE_BREAKDOWN} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={grid} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" stroke={axis} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke={axis} fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: isDark ? '#262626' : '#f5f5f5' }} />
                <Bar dataKey="cpl" radius={[8, 8, 0, 0]}>
                  {SOURCE_BREAKDOWN.map((s) => (
                    <Cell key={s.name} fill={s.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card delay={0.15} className="p-6">
          <h3 className="mb-4 text-sm font-semibold">{t('reports.transfers.title')}</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TREND_14D} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={grid} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" stroke={axis} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke={axis} fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="transfers" stroke="#dc2626" strokeWidth={2.5} dot={false} name="Transfers" />
                <Line type="monotone" dataKey="hot" stroke="#f59e0b" strokeWidth={2} dot={false} name="HOT" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card delay={0.2} className="mt-4 overflow-hidden p-0">
        <div className="border-b border-neutral-200/60 p-5 dark:border-neutral-800/60">
          <h3 className="text-sm font-semibold">{t('reports.attribution.title')}</h3>
          <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
            {t('reports.attribution.subtitle')}
          </p>
        </div>
        <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="border-b border-neutral-200/60 bg-neutral-50/60 text-left text-[11px] uppercase tracking-wide text-neutral-500 dark:border-neutral-800/60 dark:bg-neutral-900/40 dark:text-neutral-400">
            <tr>
              <th className="px-5 py-3 font-medium">{t('reports.col.source')}</th>
              <th className="px-5 py-3 font-medium">{t('campaigns.field.leads')}</th>
              <th className="px-5 py-3 font-medium">{t('campaigns.field.qualified')}</th>
              <th className="px-5 py-3 font-medium">{t('campaigns.field.cpl')}</th>
              <th className="px-5 py-3 font-medium">{t('reports.col.policies')}</th>
              <th className="px-5 py-3 font-medium">CPA</th>
              <th className="px-5 py-3 font-medium">{t('reports.col.roi')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200/60 dark:divide-neutral-800/60">
            {SOURCE_BREAKDOWN.map((s) => {
              const qualified = Math.floor(s.leads * 0.32);
              const policies = Math.floor(qualified * 0.18);
              const cpa = s.cpl ? (s.cpl * s.leads) / Math.max(policies, 1) : 0;
              const roi = cpa > 0 ? 2840 / cpa : 0;
              return (
                <tr key={s.name} className="hover:bg-neutral-50/60 dark:hover:bg-neutral-900/30">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: s.color }}
                      />
                      <span className="font-medium">{s.name}</span>
                    </div>
                  </td>
                  <td className="num px-5 py-3">{s.leads}</td>
                  <td className="num px-5 py-3">{qualified}</td>
                  <td className="num px-5 py-3">{formatCurrency(s.cpl)}</td>
                  <td className="num px-5 py-3">{policies}</td>
                  <td className="num px-5 py-3">{formatCurrency(cpa)}</td>
                  <td className="num px-5 py-3 font-medium text-emerald-600 dark:text-emerald-400">
                    {roi.toFixed(1)}×
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        </div>
      </Card>
    </>
  );
}
