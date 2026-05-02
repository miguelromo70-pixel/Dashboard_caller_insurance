import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Clock, CalendarDays, LayoutGrid } from 'lucide-react';
import { useState } from 'react';
import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { APPOINTMENTS } from '@/lib/mockData';
import { cn } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';

const HOURS = Array.from({ length: 11 }, (_, i) => 8 + i);
const DAYS = Array.from({ length: 5 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return d;
});

const weekdays_en = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const weekdays_es = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const months_en = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const months_es = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

const productColor = {
  Auto: 'bg-brand-100 text-brand-700 border-brand-200 dark:bg-brand-500/15 dark:text-brand-400 dark:border-brand-500/30',
  Home: 'bg-sky-100 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-400 dark:border-sky-500/30',
  Bundle: 'bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-500/15 dark:text-violet-400 dark:border-violet-500/30',
};

export default function CalendarPage() {
  const { t, lang } = useI18n();
  const weekdays = lang === 'es' ? weekdays_es : weekdays_en;
  const months = lang === 'es' ? months_es : months_en;
  const today = new Date();
  // On mobile we show an agenda by default; on desktop the week grid
  const [mode, setMode] = useState<'week' | 'agenda'>(() => {
    if (typeof window === 'undefined') return 'week';
    return window.matchMedia('(min-width: 1024px)').matches ? 'week' : 'agenda';
  });

  const sortedAppointments = [...APPOINTMENTS].sort((a, b) => a.start.getTime() - b.start.getTime());

  return (
    <>
      <PageHeader
        title={t('calendar.title')}
        subtitle={t('calendar.subtitle')}
        actions={
          <>
            <div className="hidden items-center gap-1 lg:flex">
              <button className="btn-ghost h-9 w-9 p-0">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="num min-w-[140px] text-center text-sm font-medium">
                {months[today.getMonth()]} {today.getFullYear()}
              </span>
              <button className="btn-ghost h-9 w-9 p-0">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <button className="btn-primary">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">{t('calendar.new')}</span>
            </button>
          </>
        }
      />

      {/* Mobile mode switch */}
      <div className="mb-4 flex items-center gap-1.5 lg:hidden">
        <button
          onClick={() => setMode('agenda')}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition',
            mode === 'agenda'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
              : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800/60'
          )}
        >
          <CalendarDays className="h-3.5 w-3.5" />
          Agenda
        </button>
        <button
          onClick={() => setMode('week')}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition',
            mode === 'week'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
              : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800/60'
          )}
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          Week
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_320px]">
        {/* Main view: week grid (desktop) or agenda (mobile) */}
        <div>
          {mode === 'week' ? (
            <Card className="overflow-x-auto p-0">
              <div className="min-w-[680px]">
                <div className="grid grid-cols-[60px_repeat(5,1fr)] border-b border-neutral-200/60 dark:border-neutral-800/60">
                  <div />
                  {DAYS.map((d, i) => {
                    const isToday = d.toDateString() === today.toDateString();
                    return (
                      <div
                        key={i}
                        className={cn(
                          'border-l border-neutral-200/60 p-3 text-center dark:border-neutral-800/60',
                          isToday && 'bg-brand-50/40 dark:bg-brand-500/5'
                        )}
                      >
                        <div className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                          {weekdays[(d.getDay() + 6) % 7]}
                        </div>
                        <div
                          className={cn(
                            'num mt-1 text-lg font-semibold',
                            isToday && 'text-brand-600 dark:text-brand-400'
                          )}
                        >
                          {d.getDate()}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-[60px_repeat(5,1fr)]">
                  {HOURS.map((hour) => (
                    <div key={hour} className="contents">
                      <div className="num border-t border-neutral-200/60 p-2 text-right text-[10px] text-neutral-400 dark:border-neutral-800/60">
                        {hour}:00
                      </div>
                      {DAYS.map((d, di) => {
                        const apts = APPOINTMENTS.filter(
                          (a) => a.start.toDateString() === d.toDateString() && a.start.getHours() === hour
                        );
                        return (
                          <div
                            key={di}
                            className="relative min-h-[64px] border-l border-t border-neutral-200/60 p-1 dark:border-neutral-800/60"
                          >
                            {apts.map((a, i) => (
                              <motion.div
                                key={a.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1 + i * 0.05 }}
                                className={cn(
                                  'mb-1 cursor-pointer rounded-lg border px-2 py-1 text-[11px] leading-tight transition hover:scale-[1.02]',
                                  productColor[a.product],
                                  a.status === 'Cancelled' && 'line-through opacity-50'
                                )}
                              >
                                <div className="num font-semibold">
                                  {a.start.getHours()}:{a.start.getMinutes().toString().padStart(2, '0')}
                                </div>
                                <div className="truncate font-medium">{a.leadName}</div>
                                <div className="truncate text-[10px] opacity-75">
                                  {a.product} · {a.agent.split(' ')[0]}
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ) : (
            // Agenda list (mobile-friendly)
            <Card className="p-3 sm:p-4">
              <div className="space-y-2.5">
                {sortedAppointments.map((a, i) => {
                  const dateLabel = a.start.toLocaleDateString(lang === 'es' ? 'es-US' : 'en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                  });
                  return (
                    <motion.button
                      key={a.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="flex w-full items-start gap-3 rounded-2xl border border-neutral-200/70 bg-white p-3 text-left transition hover:border-neutral-300 dark:border-neutral-800/70 dark:bg-surface-dark-3 dark:hover:border-neutral-700"
                    >
                      <div
                        className={cn(
                          'flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border text-center',
                          productColor[a.product]
                        )}
                      >
                        <span className="num text-[10px] font-medium uppercase">
                          {a.start.toLocaleDateString(lang === 'es' ? 'es-US' : 'en-US', { month: 'short' })}
                        </span>
                        <span className="num text-base font-bold leading-none">{a.start.getDate()}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-semibold">{a.leadName}</span>
                          <span className="num shrink-0 text-[11px] text-neutral-500 dark:text-neutral-400">
                            {a.start.getHours()}:{a.start.getMinutes().toString().padStart(2, '0')}
                          </span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-neutral-500 dark:text-neutral-400">
                          {dateLabel} · {a.duration}m · {a.agent}
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <Badge variant="default">{a.product}</Badge>
                          <Badge variant="neutral">{a.language}</Badge>
                          {a.status === 'Tentative' && <Badge variant="warn">{a.status}</Badge>}
                          {a.status === 'Cancelled' && <Badge variant="danger">{a.status}</Badge>}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="text-sm font-semibold">{t('calendar.upcoming.title')}</h3>
            <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
              {t('calendar.upcoming.subtitle')}
            </p>
            <div className="mt-4 space-y-3">
              {sortedAppointments.slice(0, 5).map((a, i) => (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className="flex items-start gap-3 border-l-2 pl-3"
                  style={{
                    borderColor:
                      a.product === 'Auto' ? '#dc2626' : a.product === 'Home' ? '#0ea5e9' : '#8b5cf6',
                  }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-medium">{a.leadName}</span>
                      <span className="num shrink-0 text-[11px] text-neutral-500 dark:text-neutral-400">
                        {a.start.toLocaleDateString(lang === 'es' ? 'es-US' : 'en-US', { weekday: 'short' })}{' '}
                        {a.start.getHours()}:{a.start.getMinutes().toString().padStart(2, '0')}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-1.5">
                      <Badge variant="default">{a.product}</Badge>
                      <Badge variant="neutral">{a.language}</Badge>
                    </div>
                    <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-neutral-500 dark:text-neutral-400">
                      <Clock className="h-3 w-3" />
                      {a.duration}m · {a.agent}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-sm font-semibold">{t('calendar.availability.title')}</h3>
            <div className="mt-3 space-y-2.5">
              {[
                { name: 'Roberto Vega', booked: 4, total: 8, color: 'bg-brand-500' },
                { name: 'Jennifer Park', booked: 6, total: 8, color: 'bg-amber-500' },
                { name: 'Andrés Solís', booked: 2, total: 8, color: 'bg-emerald-500' },
              ].map((a) => (
                <div key={a.name}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">{a.name}</span>
                    <span className="num text-neutral-500 dark:text-neutral-400">
                      {a.booked}/{a.total}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800/60">
                    <div
                      className={cn('h-full rounded-full', a.color)}
                      style={{ width: `${(a.booked / a.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
