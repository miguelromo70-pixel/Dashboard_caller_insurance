import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { useTheme } from '@/hooks/useTheme';
import { SOURCE_BREAKDOWN } from '@/lib/mockData';
import { useI18n } from '@/lib/i18n';
import Card from '../ui/Card';

export default function SourceChart() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === 'dark';
  const total = SOURCE_BREAKDOWN.reduce((acc, s) => acc + s.leads, 0);

  return (
    <Card delay={0.1} className="p-6">
      <div className="mb-4">
        <h3 className="text-sm font-semibold">{t('source.title')}</h3>
        <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">{t('source.subtitle')}</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative h-[160px] w-[160px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={SOURCE_BREAKDOWN}
                dataKey="leads"
                nameKey="name"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={3}
                stroke="none"
              >
                {SOURCE_BREAKDOWN.map((s) => (
                  <Cell key={s.name} fill={s.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: isDark ? '#171717' : '#ffffff',
                  border: `1px solid ${isDark ? '#262626' : '#e5e5e5'}`,
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              {t('source.total')}
            </span>
            <span className="num text-xl font-semibold">{total.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex-1 space-y-2">
          {SOURCE_BREAKDOWN.map((s) => (
            <div key={s.name} className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                <span className="font-medium">{s.name}</span>
              </span>
              <span className="num text-neutral-500 dark:text-neutral-400">
                {s.leads} · ${s.cpl}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
