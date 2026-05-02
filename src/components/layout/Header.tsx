import { useState, useRef, useEffect } from 'react';
import {
  Bell, Search, Plus, Languages, LogOut, User, Settings as SettingsIcon, Check, Menu, X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import ThemeToggle from '../ui/ThemeToggle';
import { useAuth } from '@/hooks/useAuth';
import { useI18n, type Lang } from '@/lib/i18n';
import { cn } from '@/lib/utils';

interface Props {
  onOpenNav: () => void;
}

export default function Header({ onOpenNav }: Props) {
  const { user, signOut } = useAuth();
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const initials = user
    ? user.name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
    : 'MR';

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200/80 bg-white/70 backdrop-blur-xl dark:border-neutral-800/80 dark:bg-surface-dark/70">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:gap-4 lg:px-10">
        <button
          onClick={onOpenNav}
          className="btn-ghost h-9 w-9 p-0 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Desktop search */}
        <div className="relative hidden w-full max-w-md sm:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder={t('header.search')}
            className="input w-full pl-9"
          />
          <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 text-[10px] font-medium text-neutral-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400 md:inline-block">
            ⌘K
          </kbd>
        </div>

        {/* Mobile search toggle */}
        <button
          onClick={() => setSearchOpen((s) => !s)}
          className="btn-ghost h-9 w-9 p-0 sm:hidden"
          aria-label={t('common.search')}
        >
          {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
        </button>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangOpen((o) => !o)}
              className="btn-ghost"
              title="Language"
            >
              <Languages className="h-4 w-4" />
              <span className="text-xs font-medium uppercase">{lang}</span>
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="card absolute right-0 mt-2 w-44 overflow-hidden p-1.5"
                >
                  <LangOption code="en" label="English" current={lang} onPick={(l) => { setLang(l); setLangOpen(false); }} />
                  <LangOption code="es" label="Español" current={lang} onPick={(l) => { setLang(l); setLangOpen(false); }} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <ThemeToggle />

          <button
            className="btn-ghost relative hidden xs:inline-flex sm:inline-flex"
            aria-label={t('header.notifications')}
            title={t('header.notifications')}
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600" />
            </span>
          </button>

          <button className="btn-primary hidden md:inline-flex">
            <Plus className="h-4 w-4" />
            <span className="hidden lg:inline">{t('header.newLead')}</span>
          </button>
          <button className="btn-primary md:hidden h-9 w-9 p-0" aria-label={t('header.newLead')}>
            <Plus className="h-4 w-4" />
          </button>

          <div className="relative ml-1 sm:ml-2" ref={ref}>
            <button
              onClick={() => setOpen((o) => !o)}
              className="flex items-center gap-2 rounded-full p-1 transition hover:bg-neutral-100 dark:hover:bg-neutral-800/60 sm:gap-3"
            >
              <div className="hidden text-right md:block">
                <div className="text-xs font-semibold leading-tight">{user?.name ?? t('header.guest')}</div>
                <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                  {user?.role ?? t('header.noSession')}
                </div>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-semibold text-white">
                {initials}
              </div>
            </button>

            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="card absolute right-0 mt-2 w-56 overflow-hidden p-1.5"
                >
                  <div className="border-b border-neutral-200/60 px-3 py-2.5 dark:border-neutral-800/60">
                    <div className="text-xs font-semibold">{user?.name}</div>
                    <div className="truncate text-[11px] text-neutral-500 dark:text-neutral-400">
                      {user?.email}
                    </div>
                  </div>
                  <div className="py-1">
                    <MenuItem icon={User} label={t('header.profile')} />
                    <Link to="/configuracion" onClick={() => setOpen(false)}>
                      <MenuItem icon={SettingsIcon} label={t('header.settings')} />
                    </Link>
                  </div>
                  <div className="border-t border-neutral-200/60 py-1 dark:border-neutral-800/60">
                    <button
                      onClick={signOut}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-brand-700 hover:bg-brand-50 dark:text-brand-400 dark:hover:bg-brand-500/10"
                    >
                      <LogOut className="h-4 w-4" />
                      {t('header.signOut')}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile search expanded row */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-neutral-200/60 sm:hidden dark:border-neutral-800/60"
          >
            <div className="px-4 py-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                <input
                  autoFocus
                  type="text"
                  placeholder={t('header.search')}
                  className="input w-full pl-9"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function LangOption({
  code, label, current, onPick,
}: { code: Lang; label: string; current: Lang; onPick: (l: Lang) => void }) {
  const active = code === current;
  return (
    <button
      onClick={() => onPick(code)}
      className={cn(
        'flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition',
        active
          ? 'bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100'
          : 'text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800/60'
      )}
    >
      <span className="flex items-center gap-2">
        <span className="text-[10px] font-semibold uppercase opacity-60">{code}</span>
        {label}
      </span>
      {active && <Check className="h-3.5 w-3.5 text-brand-600" />}
    </button>
  );
}

function MenuItem({ icon: Icon, label }: { icon: typeof User; label: string }) {
  return (
    <button className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800/60">
      <Icon className="h-4 w-4 text-neutral-500" />
      {label}
    </button>
  );
}
