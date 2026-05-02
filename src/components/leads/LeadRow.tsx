import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';
import type { Lead } from '@/lib/mockData';
import { relativeTime } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';
import ScoreBadge from '../ui/ScoreBadge';
import Badge from '../ui/Badge';

export default function LeadRow({
  lead,
  active,
  onClick,
  index,
}: {
  lead: Lead;
  active: boolean;
  onClick: () => void;
  index: number;
}) {
  const { lang, t } = useI18n();
  return (
    <motion.button
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.02, 0.4) }}
      onClick={onClick}
      className={`w-full rounded-2xl border px-5 py-4 text-left transition ${
        active
          ? 'border-brand-500/60 bg-brand-50/60 ring-2 ring-brand-500/20 dark:border-brand-500/40 dark:bg-brand-500/5'
          : 'border-neutral-200/80 bg-white hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-800/80 dark:bg-surface-dark-3 dark:hover:bg-neutral-800/40'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="truncate text-sm font-semibold">{lead.name}</span>
            <Badge variant="neutral">{lead.language}</Badge>
            <Badge variant="default">{lead.product}</Badge>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-neutral-500 dark:text-neutral-400">
            <span className="num inline-flex items-center gap-1">
              <Phone className="h-3 w-3" /> {lead.phone}
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail className="h-3 w-3" /> {lead.email}
            </span>
            <span className="num inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" /> {lead.zip} · {lead.city}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <ScoreBadge status={lead.status} score={lead.score} />
          <span className="num text-[10px] text-neutral-500 dark:text-neutral-400">
            {relativeTime(lead.createdAt, lang)}
          </span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
        <Badge variant="info">{lead.channel}</Badge>
        <Badge variant="default">{lead.source}</Badge>
        {lead.renewalDays && (
          <Badge variant="danger">{t('leads.detail.renewsIn')} {lead.renewalDays}d</Badge>
        )}
      </div>
    </motion.button>
  );
}
