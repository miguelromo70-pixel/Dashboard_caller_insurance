import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  PhoneCall,
  MessageSquare,
  Megaphone,
  Calendar,
  BarChart3,
  Settings as SettingsIcon,
  Sparkles,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';

export default function Sidebar() {
  const { t } = useI18n();
  const NAV = [
    { to: '/', label: t('nav.overview'), icon: LayoutDashboard },
    { to: '/leads', label: t('nav.leads'), icon: Users },
    { to: '/llamadas', label: t('nav.calls'), icon: PhoneCall },
    { to: '/mensajes', label: t('nav.messages'), icon: MessageSquare },
    { to: '/campanas', label: t('nav.campaigns'), icon: Megaphone },
    { to: '/calendario', label: t('nav.calendar'), icon: Calendar },
    { to: '/reportes', label: t('nav.reports'), icon: BarChart3 },
    { to: '/configuracion', label: t('nav.settings'), icon: SettingsIcon },
  ];

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-neutral-200/80 bg-white/60 px-4 py-6 backdrop-blur-xl dark:border-neutral-800/80 dark:bg-surface-dark/60 lg:flex">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="relative">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-[0_6px_20px_-4px_rgba(220,38,38,0.6)]">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="absolute -inset-1 -z-10 rounded-2xl bg-brand-600/20 blur-xl" />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-semibold tracking-tight">CallerAI</span>
          <span className="text-[11px] text-neutral-500 dark:text-neutral-400">{t('brand.tagline')}</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              cn('nav-item relative', isActive && 'nav-item-active')
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="active-pill"
                    className="absolute inset-0 -z-10 rounded-xl bg-brand-600"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <item.icon className="h-[18px] w-[18px]" />
                <span>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="card mt-6 p-4">
        <div className="mb-2 flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-xs font-medium">{t('nav.online')}</span>
        </div>
        <p className="text-[11px] leading-relaxed text-neutral-500 dark:text-neutral-400">
          {t('nav.online.hint')}
        </p>
      </div>
    </aside>
  );
}
