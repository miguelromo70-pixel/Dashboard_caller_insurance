import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Languages, ArrowRightLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import ThemeToggle from '../ui/ThemeToggle';
import { useI18n } from '@/lib/i18n';

export default function AuthLayout({
  children,
  title,
  subtitle,
}: {
  children: ReactNode;
  title: string;
  subtitle?: string;
}) {
  const { t } = useI18n();
  const HIGHLIGHTS = [
    { icon: ArrowRightLeft, title: t('auth.brand.h1.title'), desc: t('auth.brand.h1.desc') },
    { icon: Languages, title: t('auth.brand.h2.title'), desc: t('auth.brand.h2.desc') },
    { icon: ShieldCheck, title: t('auth.brand.h3.title'), desc: t('auth.brand.h3.desc') },
  ];

  return (
    <div className="app-bg min-h-screen">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[1fr_minmax(420px,520px)]">
        {/* Brand panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden p-10 lg:flex xl:p-14">
          <div className="pointer-events-none absolute inset-0 bg-grid-light bg-[size:48px_48px] opacity-50 dark:bg-grid-dark" />
          <div className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-brand-600/30 blur-3xl dark:bg-brand-600/40" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-brand-500/20 blur-3xl dark:bg-brand-700/30" />

          <div className="relative flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-[0_8px_24px_-6px_rgba(220,38,38,0.6)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-base font-semibold tracking-tight">CallerAI</span>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                {t('brand.tagline')} · Lead AI
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-xl"
          >
            <h1 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
              {t('auth.brand.title.1')}{' '}
              <span className="bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
                {t('auth.brand.title.2')}
              </span>
            </h1>
            <p className="mt-4 text-base text-neutral-600 dark:text-neutral-400">
              {t('auth.brand.body')}
            </p>

            <div className="mt-10 space-y-4">
              {HIGHLIGHTS.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/70 text-brand-600 shadow-soft-light backdrop-blur dark:bg-neutral-900/70 dark:text-brand-400 dark:shadow-soft-dark">
                    <h.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{h.title}</div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">{h.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="relative text-xs text-neutral-500 dark:text-neutral-500">
            {t('auth.brand.footer', { year: new Date().getFullYear() })}
          </div>
        </div>

        {/* Form panel */}
        <div className="relative flex flex-col border-l border-neutral-200/80 bg-white/60 backdrop-blur-xl dark:border-neutral-800/80 dark:bg-surface-dark/70">
          <div className="flex items-center justify-end gap-2 px-6 py-4 lg:px-10">
            <ThemeToggle />
          </div>

          <div className="flex flex-1 items-center justify-center px-6 pb-12 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-sm"
            >
              <div className="lg:hidden mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white">
                  <Sparkles className="h-5 w-5" />
                </div>
                <span className="text-base font-semibold tracking-tight">CallerAI</span>
              </div>

              <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
              {subtitle && (
                <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">{subtitle}</p>
              )}

              <div className="mt-8">{children}</div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
