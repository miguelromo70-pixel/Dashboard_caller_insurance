import { motion } from 'framer-motion';
import { ArrowDown, Info } from 'lucide-react';
import { FUNNEL } from '@/lib/mockData';
import Card from '../ui/Card';
import { useTheme } from '@/hooks/useTheme';
import { useI18n } from '@/lib/i18n';

const STAGE_COLORS = [
  { fill: '#dc2626', glow: 'rgba(220, 38, 38, 0.45)' },  // brand-600
  { fill: '#ef4444', glow: 'rgba(239, 68, 68, 0.40)' },  // brand-500
  { fill: '#f87171', glow: 'rgba(248, 113, 113, 0.35)' }, // brand-400
  { fill: '#fb923c', glow: 'rgba(251, 146, 60, 0.30)' }, // orange-400
  { fill: '#facc15', glow: 'rgba(250, 204, 21, 0.30)' }, // yellow-400
];

const STAGE_KEYS = ['funnel.contacted', 'funnel.responded', 'funnel.qualified', 'funnel.transferred', 'funnel.policies'];

export default function ConversionFunnel() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === 'dark';

  const max = FUNNEL[0].value;
  const totalHeight = 320;
  const stageHeight = totalHeight / FUNNEL.length;
  const maxWidth = 640;
  const minWidth = 220;

  // Compute trapezoid widths per stage based on value ratio
  const widths = FUNNEL.map((s) => {
    const ratio = s.value / max;
    return minWidth + (maxWidth - minWidth) * Math.pow(ratio, 0.55);
  });

  return (
    <Card delay={0.15} className="p-4 sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3 sm:mb-6">
        <div>
          <h3 className="text-sm font-semibold">{t('funnel.title')}</h3>
          <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
            {t('funnel.subtitle')}
          </p>
        </div>
        <div className="hidden items-center gap-1.5 rounded-lg bg-neutral-100 px-2 py-1 text-[10px] text-neutral-600 dark:bg-neutral-800/60 dark:text-neutral-400 sm:flex">
          <Info className="h-3 w-3" />
          {t('funnel.hover')}
        </div>
      </div>

      <div className="flex flex-col items-stretch gap-4 lg:flex-row lg:gap-6">
        {/* Funnel SVG */}
        <div className="relative flex-1">
          <svg
            viewBox={`0 0 ${maxWidth} ${totalHeight}`}
            className="h-auto w-full"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              {STAGE_COLORS.map((c, i) => (
                <linearGradient key={i} id={`funnel-grad-${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={c.fill} stopOpacity={0.95} />
                  <stop offset="100%" stopColor={c.fill} stopOpacity={0.7} />
                </linearGradient>
              ))}
              <filter id="funnel-glow">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {FUNNEL.map((stage, i) => {
              const w = widths[i];
              const wNext = i < FUNNEL.length - 1 ? widths[i + 1] : w * 0.85;
              const y = i * stageHeight;
              const cx = maxWidth / 2;

              const x1 = cx - w / 2;
              const x2 = cx + w / 2;
              const x3 = cx + wNext / 2;
              const x4 = cx - wNext / 2;
              const points = `${x1},${y} ${x2},${y} ${x3},${y + stageHeight - 4} ${x4},${y + stageHeight - 4}`;

              return (
                <motion.g
                  key={stage.stage}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <polygon
                    points={points}
                    fill={`url(#funnel-grad-${i})`}
                    stroke={isDark ? '#171717' : '#ffffff'}
                    strokeWidth="2"
                    style={{ filter: `drop-shadow(0 4px 12px ${STAGE_COLORS[i].glow})` }}
                  />
                  <text
                    x={cx}
                    y={y + stageHeight / 2 - 4}
                    textAnchor="middle"
                    className="fill-white font-semibold"
                    style={{ fontSize: 13 }}
                  >
                    {t(STAGE_KEYS[i])}
                  </text>
                  <text
                    x={cx}
                    y={y + stageHeight / 2 + 14}
                    textAnchor="middle"
                    className="fill-white/90"
                    style={{ fontSize: 16, fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}
                  >
                    {stage.value.toLocaleString()}
                  </text>
                </motion.g>
              );
            })}
          </svg>
        </div>

        {/* Stages legend / drop-off */}
        <div className="grid w-full shrink-0 grid-cols-2 gap-3 sm:grid-cols-3 lg:flex lg:w-[220px] lg:flex-col lg:justify-between lg:py-2">
          {FUNNEL.map((stage, i) => {
            const drop = i === 0 ? 0 : ((FUNNEL[i - 1].value - stage.value) / FUNNEL[i - 1].value) * 100;
            const conv = i === 0 ? 100 : (stage.value / FUNNEL[i - 1].value) * 100;
            return (
              <motion.div
                key={stage.stage}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="relative"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: STAGE_COLORS[i].fill }}
                  />
                  <span className="text-xs font-semibold">{t(STAGE_KEYS[i])}</span>
                </div>
                <div className="mt-0.5 flex items-baseline gap-2 pl-4">
                  <span className="num text-base font-semibold">
                    {stage.value.toLocaleString()}
                  </span>
                  {i > 0 && (
                    <span className="text-[10px] text-neutral-500 dark:text-neutral-400">
                      {conv.toFixed(0)}{t('funnel.passes')}
                    </span>
                  )}
                </div>
                {i > 0 && (
                  <div className="mt-1 inline-flex items-center gap-1 rounded-md bg-brand-50 px-1.5 py-0.5 text-[10px] font-medium text-brand-700 dark:bg-brand-500/10 dark:text-brand-400">
                    <ArrowDown className="h-3 w-3" />
                    {drop.toFixed(0)}% {t('funnel.dropoff')}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom KPIs */}
      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-neutral-200/60 pt-4 dark:border-neutral-800/60 sm:mt-6 sm:pt-5">
        <FunnelKpi
          label={t('funnel.closeRate')}
          value={`${((FUNNEL[FUNNEL.length - 1].value / FUNNEL[0].value) * 100).toFixed(1)}%`}
          hint={t('funnel.closeRate.hint')}
        />
        <FunnelKpi label={t('funnel.cpa')} value="$348" hint={t('funnel.cpa.hint')} />
        <FunnelKpi
          label={t('funnel.qualToClose')}
          value={`${((FUNNEL[FUNNEL.length - 1].value / FUNNEL[2].value) * 100).toFixed(1)}%`}
          hint={t('funnel.qualToClose.hint')}
        />
      </div>
    </Card>
  );
}

function FunnelKpi({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
        {label}
      </div>
      <div className="num mt-1 text-lg font-semibold">{value}</div>
      <div className="text-[10px] text-neutral-500 dark:text-neutral-400">{hint}</div>
    </div>
  );
}
