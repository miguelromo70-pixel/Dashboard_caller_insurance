import {
  LayoutDashboard,
  Users,
  PhoneCall,
  MessageSquare,
  Megaphone,
  Calendar,
  BarChart3,
  Settings as SettingsIcon,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  to: string;
  labelKey: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', labelKey: 'nav.overview', icon: LayoutDashboard },
  { to: '/leads', labelKey: 'nav.leads', icon: Users },
  { to: '/llamadas', labelKey: 'nav.calls', icon: PhoneCall },
  { to: '/mensajes', labelKey: 'nav.messages', icon: MessageSquare },
  { to: '/campanas', labelKey: 'nav.campaigns', icon: Megaphone },
  { to: '/calendario', labelKey: 'nav.calendar', icon: Calendar },
  { to: '/reportes', labelKey: 'nav.reports', icon: BarChart3 },
  { to: '/configuracion', labelKey: 'nav.settings', icon: SettingsIcon },
];
