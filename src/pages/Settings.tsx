import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Sparkles,
  Languages,
  Phone,
  Webhook,
  Save,
  Plus,
  Trash2,
} from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { cn } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';

export default function Settings() {
  const { t } = useI18n();
  const [active, setActive] = useState('scoring');

  const SECTIONS = [
    { key: 'scoring', label: t('settings.section.scoring'), icon: Sparkles },
    { key: 'compliance', label: t('settings.section.compliance'), icon: ShieldCheck },
    { key: 'language', label: t('settings.section.language'), icon: Languages },
    { key: 'numbers', label: t('settings.section.numbers'), icon: Phone },
    { key: 'integrations', label: t('settings.section.integrations'), icon: Webhook },
  ];

  return (
    <>
      <PageHeader
        title={t('settings.title')}
        subtitle={t('settings.subtitle')}
        actions={
          <button className="btn-primary">
            <Save className="h-4 w-4" />
            {t('common.save')}
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[260px_1fr]">
        <Card className="h-fit p-2">
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              onClick={() => setActive(s.key)}
              className={cn(
                'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition',
                active === s.key
                  ? 'bg-brand-600 text-white'
                  : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800/60'
              )}
            >
              <s.icon className="h-4 w-4" />
              <span className="font-medium">{s.label}</span>
            </button>
          ))}
        </Card>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {active === 'scoring' && <ScoringSection />}
          {active === 'compliance' && <ComplianceSection />}
          {active === 'language' && <LanguageSection />}
          {active === 'numbers' && <NumbersSection />}
          {active === 'integrations' && <IntegrationsSection />}
        </motion.div>
      </div>
    </>
  );
}

function ScoringSection() {
  const requireds = [
    'Physically located in Illinois (valid ZIP)',
    'Is decision-maker or will coordinate with one',
    'Has basic data of the asset to insure',
    'Accepts a call from a human agent',
    'No DNC flag and no unresolved language barrier',
  ];
  const boosters = [
    { label: 'Renews in next 60 days', weight: 'high' },
    { label: 'Bundle Auto + Home', weight: 'high' },
    { label: 'Multiple vehicles or higher-value property', weight: 'medium' },
    { label: 'No DUI or recent at-fault accidents', weight: 'medium' },
    { label: 'Mentioned premium increase or bad service', weight: 'high' },
    { label: 'Has mortgage and lender requires insurance', weight: 'high' },
    { label: 'Actively comparing with another quote', weight: 'medium' },
  ];
  const dq = [
    'Outside Illinois',
    'Recent DUI or license suspension',
    'No driver license',
    'Just "asking", no timeline',
    'Asked to be removed from list',
  ];

  return (
    <div className="space-y-4">
      <Card className="p-6">
        <h3 className="text-sm font-semibold">Required qualifiers</h3>
        <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
          All must be met to perform a warm transfer
        </p>
        <ul className="mt-4 space-y-2">
          {requireds.map((r) => (
            <li
              key={r}
              className="flex items-center justify-between rounded-xl bg-neutral-50 px-3 py-2.5 text-sm dark:bg-neutral-900/40"
            >
              <span>{r}</span>
              <button className="btn-ghost h-7 w-7 p-0">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
        <button className="btn-outline mt-3 w-full">
          <Plus className="h-4 w-4" />
          Add qualifier
        </button>
      </Card>

      <Card className="p-6">
        <h3 className="text-sm font-semibold">Quality boosters</h3>
        <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
          Raise lead priority · review weights every quarter
        </p>
        <ul className="mt-4 space-y-2">
          {boosters.map((b) => (
            <li
              key={b.label}
              className="flex items-center justify-between rounded-xl bg-neutral-50 px-3 py-2.5 text-sm dark:bg-neutral-900/40"
            >
              <span>{b.label}</span>
              <Badge variant={b.weight === 'high' ? 'danger' : 'warn'}>
                Weight: {b.weight}
              </Badge>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-6">
        <h3 className="text-sm font-semibold">Disqualifiers</h3>
        <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
          Any one blocks the transfer
        </p>
        <ul className="mt-4 space-y-2">
          {dq.map((d) => (
            <li
              key={d}
              className="flex items-center justify-between rounded-xl bg-brand-50/50 px-3 py-2.5 text-sm dark:bg-brand-500/5"
            >
              <span>{d}</span>
              <Badge variant="danger">Blocks</Badge>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-6">
        <h3 className="text-sm font-semibold">Score thresholds</h3>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'HOT', from: '78–100', desc: 'Immediate warm transfer', color: 'bg-brand-600' },
            { label: 'WARM', from: '55–77', desc: 'Schedule in 1-3 days', color: 'bg-amber-500' },
            { label: 'COLD', from: '30–54', desc: 'Nurture drip', color: 'bg-sky-500' },
            { label: 'DQ', from: '0–29', desc: 'Manual review / DNC', color: 'bg-neutral-500' },
          ].map((tier) => (
            <div key={tier.label} className="rounded-xl border border-neutral-200/60 p-3 dark:border-neutral-800/60">
              <div className="flex items-center gap-2">
                <span className={cn('h-2 w-2 rounded-full', tier.color)} />
                <span className="text-sm font-semibold">{tier.label}</span>
              </div>
              <div className="num mt-1 text-xs text-neutral-500 dark:text-neutral-400">{tier.from}</div>
              <div className="mt-1 text-xs">{tier.desc}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function ComplianceSection() {
  return (
    <div className="space-y-4">
      <Card className="p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">TCPA compliance</h3>
            <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
              Lists with documented opt-in · STOP on every SMS · DNC and time windows respected
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          <SettingToggle label="Require opt-in proof when uploading CSV" defaultOn />
          <SettingToggle label="Include 'Reply STOP to opt out' on every SMS" defaultOn />
          <SettingToggle label="Respect federal Do-Not-Call registry" defaultOn />
          <SettingToggle label="Respect Illinois state DNC registry" defaultOn />
          <SettingToggle label="Block sends outside 8am-9pm local time" defaultOn />
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-sm font-semibold">DNC list</h3>
        <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
          124 numbers added · automatic when leads reply STOP
        </p>
        <div className="mt-4 flex gap-2">
          <button className="btn-outline flex-1">Import DNC</button>
          <button className="btn-outline flex-1">Export list</button>
        </div>
      </Card>
    </div>
  );
}

function LanguageSection() {
  return (
    <Card className="p-6">
      <h3 className="text-sm font-semibold">Language detection</h3>
      <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
        The bot greets bilingually and adjusts based on the lead's first reply
      </p>
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {[
          { lang: 'English', greeting: 'Hi, this is the Caller Insurance assistant. How can I help?' },
          { lang: 'Spanish', greeting: 'Hola, soy el asistente de Seguros Chicago. ¿En qué te ayudo?' },
        ].map((l) => (
          <div key={l.lang} className="rounded-xl border border-neutral-200/60 p-4 dark:border-neutral-800/60">
            <Badge variant="info">{l.lang}</Badge>
            <textarea
              className="input mt-3 w-full resize-none"
              rows={3}
              defaultValue={l.greeting}
            />
          </div>
        ))}
      </div>
    </Card>
  );
}

function NumbersSection() {
  return (
    <Card className="p-6">
      <h3 className="text-sm font-semibold">Assigned numbers</h3>
      <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
        DID per campaign for attribution
      </p>
      <div className="mt-5 space-y-2">
        {[
          { number: '(312) 555-0142', campaign: 'Auto Insurance · ES · Google', status: 'Active' },
          { number: '(312) 555-0188', campaign: 'Bundle · EN · Meta', status: 'Active' },
          { number: '(312) 555-0203', campaign: 'Home Insurance · ES · Google', status: 'Active' },
          { number: '(773) 555-0091', campaign: 'Outbound calls', status: 'Active' },
        ].map((n) => (
          <div
            key={n.number}
            className="flex items-center justify-between rounded-xl bg-neutral-50 px-4 py-3 dark:bg-neutral-900/40"
          >
            <div>
              <div className="num text-sm font-semibold">{n.number}</div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">{n.campaign}</div>
            </div>
            <Badge variant="success">{n.status}</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}

function IntegrationsSection() {
  return (
    <Card className="p-6">
      <h3 className="text-sm font-semibold">Integrations</h3>
      <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
        Connectors for CRM, telephony and attribution
      </p>
      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
        {[
          { name: 'Main CRM', status: 'Connected' },
          { name: 'Twilio · Voice & SMS', status: 'Connected' },
          { name: 'Google Ads · Attribution', status: 'Connected' },
          { name: 'Meta Ads · Conversions API', status: 'Pending' },
          { name: 'Calendly · Scheduling', status: 'Connected' },
          { name: 'Outbound webhook', status: 'Not configured' },
        ].map((i) => (
          <div
            key={i.name}
            className="flex items-center justify-between rounded-xl border border-neutral-200/60 p-4 dark:border-neutral-800/60"
          >
            <span className="text-sm font-medium">{i.name}</span>
            <Badge
              variant={
                i.status === 'Connected' ? 'success' : i.status === 'Pending' ? 'warn' : 'neutral'
              }
            >
              {i.status}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}

function SettingToggle({ label, defaultOn = false }: { label: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-xl bg-neutral-50 px-4 py-3 dark:bg-neutral-900/40">
      <span className="text-sm">{label}</span>
      <button
        type="button"
        onClick={() => setOn(!on)}
        className={cn(
          'relative h-6 w-11 rounded-full transition',
          on ? 'bg-brand-600' : 'bg-neutral-300 dark:bg-neutral-700'
        )}
      >
        <motion.span
          animate={{ x: on ? 22 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-1 h-4 w-4 rounded-full bg-white shadow"
        />
      </button>
    </label>
  );
}
