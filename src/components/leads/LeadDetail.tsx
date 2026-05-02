import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Languages,
  Clock,
  ArrowRightLeft,
  CalendarPlus,
  CheckCircle2,
  XCircle,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import type { Lead } from '@/lib/mockData';
import { relativeTime } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';
import ScoreBadge from '../ui/ScoreBadge';
import Badge from '../ui/Badge';

const QUALIFIER_LABELS_EN: Record<keyof Lead['qualifiers'], string> = {
  inIllinois: 'Physically located in Illinois',
  decisionMaker: 'Is decision-maker',
  hasAssetData: 'Has asset data to insure',
  acceptsHumanCall: 'Accepts call from human agent',
  notDNC: 'Not on DNC list',
};

const QUALIFIER_LABELS_ES: Record<keyof Lead['qualifiers'], string> = {
  inIllinois: 'Está físicamente en Illinois',
  decisionMaker: 'Es decision-maker',
  hasAssetData: 'Tiene datos del bien a asegurar',
  acceptsHumanCall: 'Acepta hablar con agente humano',
  notDNC: 'Sin flag de DNC',
};

export default function LeadDetail({ lead, onClose }: { lead: Lead | null; onClose: () => void }) {
  const { t, lang } = useI18n();
  const QUALIFIER_LABELS = lang === 'es' ? QUALIFIER_LABELS_ES : QUALIFIER_LABELS_EN;

  // Lock body scroll when mobile sheet is open (only on small screens)
  useEffect(() => {
    if (!lead) return;
    const isSmallScreen = window.matchMedia('(max-width: 1279px)').matches;
    if (isSmallScreen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [lead]);

  return (
    <AnimatePresence>
      {lead && (
        <>
          {/* Mobile / tablet: bottom-sheet style overlay */}
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-neutral-950/40 backdrop-blur-sm xl:hidden"
          />
          <motion.aside
            key="sheet"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="card fixed inset-x-0 bottom-0 z-50 flex h-[85vh] flex-col overflow-hidden rounded-t-2xl rounded-b-none xl:hidden"
          >
            <Inner
              lead={lead}
              onClose={onClose}
              QUALIFIER_LABELS={QUALIFIER_LABELS}
              t={t}
              lang={lang}
              isSheet
            />
          </motion.aside>

          {/* Desktop: side panel */}
          <motion.aside
            key="sidepanel"
            initial={{ x: 480, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 480, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="card sticky top-24 ml-4 hidden h-[calc(100vh-7rem)] w-[420px] shrink-0 flex-col overflow-hidden xl:flex"
          >
            <Inner
              lead={lead}
              onClose={onClose}
              QUALIFIER_LABELS={QUALIFIER_LABELS}
              t={t}
              lang={lang}
            />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Inner({
  lead,
  onClose,
  QUALIFIER_LABELS,
  t,
  lang,
  isSheet = false,
}: {
  lead: Lead;
  onClose: () => void;
  QUALIFIER_LABELS: Record<keyof Lead['qualifiers'], string>;
  t: (k: string, p?: Record<string, string | number>) => string;
  lang: 'en' | 'es';
  isSheet?: boolean;
}) {
  return (
    <>
      {isSheet && (
        <div className="flex justify-center pt-2.5">
          <span className="h-1 w-10 rounded-full bg-neutral-300 dark:bg-neutral-700" />
        </div>
      )}
      <div className="flex items-start justify-between border-b border-neutral-200/60 p-5 dark:border-neutral-800/60">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold">{lead.name}</h2>
            <Badge variant="neutral">{lead.language}</Badge>
          </div>
          <p className="num mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
            {lead.id} · {relativeTime(lead.createdAt, lang)}
          </p>
        </div>
        <button onClick={onClose} className="btn-ghost h-8 w-8 p-0" aria-label="Close">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        <div className="flex items-center justify-between rounded-2xl bg-gradient-to-br from-brand-500/10 to-transparent p-4">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              {t('leads.detail.score')}
            </div>
            <div className="num mt-1 text-3xl font-bold tracking-tight">{lead.score}</div>
          </div>
          <ScoreBadge status={lead.status} size="md" />
        </div>

        <div className="mt-5 space-y-2 text-sm">
          <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
            <Phone className="h-4 w-4 text-neutral-400" />
            <span className="num">{lead.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
            <Mail className="h-4 w-4 text-neutral-400" />
            <span className="truncate">{lead.email}</span>
          </div>
          <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
            <MapPin className="h-4 w-4 text-neutral-400" />
            <span className="num">
              {lead.zip} · {lead.city}, IL
            </span>
          </div>
          <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
            <Languages className="h-4 w-4 text-neutral-400" />
            <span>{lead.language === 'ES' ? t('leads.detail.spanish') : t('leads.detail.english')}</span>
          </div>
          <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
            <Clock className="h-4 w-4 text-neutral-400" />
            <span>
              {t('leads.detail.lastContact')} {relativeTime(lead.lastContactAt, lang)}
            </span>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            {t('leads.detail.aiSummary')}
          </h3>
          <div className="rounded-xl bg-neutral-50 p-3 text-sm leading-relaxed dark:bg-neutral-900/60">
            <Sparkles className="mb-1.5 inline h-3.5 w-3.5 text-brand-500" />
            <span className="ml-1.5">{lead.summary}</span>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            {t('leads.detail.requiredQualifiers')}
          </h3>
          <ul className="space-y-2">
            {(Object.keys(lead.qualifiers) as (keyof Lead['qualifiers'])[]).map((k) => (
              <li key={k} className="flex items-center gap-2 text-xs">
                {lead.qualifiers[k] ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 text-brand-500" />
                )}
                <span
                  className={
                    lead.qualifiers[k]
                      ? 'text-neutral-700 dark:text-neutral-300'
                      : 'text-neutral-500 line-through dark:text-neutral-500'
                  }
                >
                  {QUALIFIER_LABELS[k]}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {lead.boosters.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              {t('leads.detail.boosters')}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {lead.boosters.map((b) => (
                <Badge key={b} variant="success">
                  + {b}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {lead.disqualifiers.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              {t('leads.detail.disqualifiers')}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {lead.disqualifiers.map((d) => (
                <Badge key={d} variant="danger">
                  − {d}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-neutral-200/60 pt-5 dark:border-neutral-800/60">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              {t('leads.detail.product')}
            </div>
            <div className="mt-0.5 text-sm font-medium">{lead.product}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              {t('leads.detail.source')}
            </div>
            <div className="mt-0.5 text-sm font-medium">{lead.source}</div>
          </div>
          {lead.premium && (
            <div>
              <div className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                {t('leads.detail.premium')}
              </div>
              <div className="num mt-0.5 text-sm font-medium">${lead.premium}/mo</div>
            </div>
          )}
          {lead.renewalDays && (
            <div>
              <div className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                {t('leads.detail.renewsIn')}
              </div>
              <div className="num mt-0.5 text-sm font-medium">
                {lead.renewalDays} {t('leads.detail.daysShort')}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-2 border-t border-neutral-200/60 p-4 dark:border-neutral-800/60">
        <button className="btn-primary flex-1">
          <ArrowRightLeft className="h-4 w-4" />
          {t('common.warmTransfer')}
        </button>
        <button className="btn-outline">
          <CalendarPlus className="h-4 w-4" />
          {t('common.schedule')}
        </button>
      </div>
    </>
  );
}
