import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTheme } from '@/hooks/useTheme';
import { TREND_14D } from '@/lib/mockData';
import { useI18n } from '@/lib/i18n';
import Card from '../ui/Card';

export default function TrendChart() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === 'dark';

  return (
    <Card delay={0.05} className="col-span-2 row-span-2 p-6 lg:col-span-2">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold">{t('trend.title')}</h3>
          <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
            {t('trend.subtitle')}
          </p>
        </div>
        <div className="flex gap-3 text-[11px] text-neutral-500 dark:text-neutral-400">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-brand-600" /> HOT
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" /> WARM
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-sky-500" /> COLD
          </span>
        </div>
      </div>

      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={TREND_14D} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="hotGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#dc2626" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#dc2626" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="warmGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="coldGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={isDark ? '#262626' : '#e5e5e5'} strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="day"
              stroke={isDark ? '#737373' : '#a3a3a3'}
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke={isDark ? '#737373' : '#a3a3a3'}
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                background: isDark ? '#171717' : '#ffffff',
                border: `1px solid ${isDark ? '#262626' : '#e5e5e5'}`,
                borderRadius: 12,
                fontSize: 12,
              }}
              cursor={{ stroke: isDark ? '#404040' : '#d4d4d4', strokeDasharray: '3 3' }}
            />
            <Area type="monotone" dataKey="cold" stroke="#0ea5e9" strokeWidth={2} fill="url(#coldGrad)" />
            <Area type="monotone" dataKey="warm" stroke="#f59e0b" strokeWidth={2} fill="url(#warmGrad)" />
            <Area type="monotone" dataKey="hot" stroke="#dc2626" strokeWidth={2.5} fill="url(#hotGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
