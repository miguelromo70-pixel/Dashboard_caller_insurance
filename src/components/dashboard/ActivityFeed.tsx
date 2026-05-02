import {
  PhoneIncoming,
  PhoneOutgoing,
  MessageSquare,
  Mail,
  ArrowRightLeft,
  CalendarCheck,
  Ban,
  type LucideIcon,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { ACTIVITY, type ActivityEvent } from '@/lib/mockData';
import { relativeTime } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';
import Card from '../ui/Card';

const iconMap: Record<ActivityEvent['type'], LucideIcon> = {
  call_in: PhoneIncoming,
  call_out: PhoneOutgoing,
  sms: MessageSquare,
  email: Mail,
  transfer: ArrowRightLeft,
  booked: CalendarCheck,
  dnc: Ban,
};

const colorMap: Record<ActivityEvent['type'], string> = {
  call_in: 'bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400',
  call_out: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400',
  sms: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
  email: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
  transfer: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400',
  booked: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
  dnc: 'bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-400',
};

export default function ActivityFeed() {
  const { t, lang } = useI18n();
  return (
    <Card delay={0.2} className="p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold">{t('activity.title')}</h3>
          <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
            {t('activity.subtitle')}
          </p>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          {t('common.live')}
        </div>
      </div>

      <ul className="space-y-3">
        {ACTIVITY.map((evt, i) => {
          const Icon = iconMap[evt.type];
          return (
            <motion.li
              key={evt.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + i * 0.04 }}
              className="flex items-start gap-3"
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${colorMap[evt.type]}`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-sm font-medium">{evt.leadName}</span>
                  <span className="num shrink-0 text-[11px] text-neutral-500 dark:text-neutral-400">
                    {relativeTime(evt.at, lang)}
                  </span>
                </div>
                <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">
                  {evt.detail}
                </p>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </Card>
  );
}
