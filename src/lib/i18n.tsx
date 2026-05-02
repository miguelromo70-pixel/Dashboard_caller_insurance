import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'es';

const STORAGE_KEY = 'caller-lang';

type Dict = Record<string, string>;

const en: Dict = {
  // Sidebar nav
  'nav.overview': 'Overview',
  'nav.leads': 'Leads',
  'nav.calls': 'Calls',
  'nav.messages': 'Messages',
  'nav.campaigns': 'Campaigns',
  'nav.calendar': 'Calendar',
  'nav.reports': 'Reports',
  'nav.settings': 'Settings',
  'nav.online': 'AI Agent online',
  'nav.online.hint': 'Handling inbound · Outbound cadence active · TCPA compliant',
  'brand.tagline': 'Chicago Insurance',

  // Header
  'header.search': 'Search lead, phone, ZIP, campaign...',
  'header.notifications': 'Notifications',
  'header.newLead': 'New lead',
  'header.profile': 'My profile',
  'header.settings': 'Settings',
  'header.signOut': 'Sign out',
  'header.guest': 'Guest',
  'header.noSession': 'No session',

  // Common
  'common.filters': 'Filters',
  'common.export': 'Export',
  'common.exportPdf': 'Export PDF',
  'common.uploadCsv': 'Upload CSV',
  'common.save': 'Save changes',
  'common.add': 'Add',
  'common.edit': 'Edit',
  'common.delete': 'Delete',
  'common.cancel': 'Cancel',
  'common.confirm': 'Confirm',
  'common.all': 'All',
  'common.today': 'Today',
  'common.yesterday': 'Yesterday',
  'common.viewDetail': 'View detail',
  'common.viewLead': 'View lead',
  'common.send': 'Send',
  'common.search': 'Search',
  'common.warmTransfer': 'Warm transfer',
  'common.schedule': 'Schedule',
  'common.live': 'LIVE',

  // Overview
  'overview.title': 'Overview',
  'overview.subtitle': 'AI agent summary · inbound and outbound · last 30 days',
  'overview.kpi.leads': 'Total leads',
  'overview.kpi.leads.hint': 'Inbound + outbound',
  'overview.kpi.callsToday': 'Calls today',
  'overview.kpi.callsToday.hint': '32 inbound · 52 outbound',
  'overview.kpi.transfers': 'Warm transfers',
  'overview.kpi.transfers.hint': 'HOT + WARM transferred',
  'overview.kpi.qualRate': 'Qualification rate',
  'overview.kpi.qualRate.hint': 'HOT + WARM / total',
  'overview.kpi.deltaWeek': 'vs. last week',

  // Trend chart
  'trend.title': 'Leads by status · 14 days',
  'trend.subtitle': 'Daily distribution by score category',

  // Source chart
  'source.title': 'Source attribution',
  'source.subtitle': 'Total leads by channel',
  'source.total': 'Total',

  // Funnel
  'funnel.title': 'Conversion funnel',
  'funnel.subtitle': 'From first touch to issued policy · last 30 days',
  'funnel.hover': 'Hover each stage',
  'funnel.contacted': 'Contacted',
  'funnel.responded': 'Responded',
  'funnel.qualified': 'Qualified',
  'funnel.transferred': 'Transferred',
  'funnel.policies': 'Policies issued',
  'funnel.passes': '% pass',
  'funnel.dropoff': 'drop-off',
  'funnel.closeRate': 'Close rate',
  'funnel.closeRate.hint': 'Contact → policy',
  'funnel.cpa': 'Cost per policy',
  'funnel.cpa.hint': 'Average CPA',
  'funnel.qualToClose': 'Qualified → close',
  'funnel.qualToClose.hint': 'Qualified only',

  // Activity
  'activity.title': 'Live activity',
  'activity.subtitle': 'Latest AI agent interactions',

  // Score distribution
  'scoredist.title': 'Scoring distribution',
  'scoredist.subtitle': 'Current state of leads in pipeline',

  // Leads
  'leads.title': 'Leads',
  'leads.subtitle.count': '{n} of {total} leads · inbound + outbound',
  'leads.search': 'Search by name, phone, ZIP, email...',
  'leads.empty': 'No leads match the current filters.',
  'leads.detail.score': 'Current score',
  'leads.detail.aiSummary': 'AI summary',
  'leads.detail.requiredQualifiers': 'Required qualifiers',
  'leads.detail.boosters': 'Quality boosters',
  'leads.detail.disqualifiers': 'Disqualifiers',
  'leads.detail.product': 'Product',
  'leads.detail.source': 'Source',
  'leads.detail.premium': 'Current premium',
  'leads.detail.renewsIn': 'Renews in',
  'leads.detail.lastContact': 'Last contact',
  'leads.detail.spanish': 'Spanish',
  'leads.detail.english': 'English',
  'leads.detail.daysShort': 'days',

  // Calls
  'calls.title': 'Calls',
  'calls.subtitle': 'Full inbound and outbound call log · recordings + transcripts',
  'calls.stats.today': 'Calls today',
  'calls.stats.today.hint': '+12% vs. yesterday',
  'calls.stats.avg': 'Avg. duration',
  'calls.stats.avg.hint': 'min:sec',
  'calls.stats.transfer': 'Transfer rate',
  'calls.stats.transfer.hint': 'HOT + WARM',
  'calls.stats.voicemail': 'Voicemail',
  'calls.stats.voicemail.hint': 'outbound',
  'calls.live.title': '3 active calls right now',
  'calls.live.subtitle': 'AI agent handling · you can intervene any of them',
  'calls.live.cta': 'View live calls',
  'calls.tab.all': 'All',
  'calls.tab.inbound': 'Inbound',
  'calls.tab.outbound': 'Outbound',
  'calls.col.lead': 'Lead',
  'calls.col.direction': 'Direction',
  'calls.col.language': 'Language',
  'calls.col.duration': 'Duration',
  'calls.col.score': 'Score',
  'calls.col.outcome': 'Outcome',
  'calls.col.when': 'When',

  // Messages
  'messages.title': 'Messages',
  'messages.subtitle': 'AI agent SMS and email conversations · auto-replies and handoff',
  'messages.searchThread': 'Search conversation...',
  'messages.placeholder': 'Type a message or take over the bot...',
  'messages.aiHint': 'AI suggestion: confirm time and schedule warm transfer',

  // Campaigns
  'campaigns.title': 'Campaigns',
  'campaigns.subtitle': 'Inbound (Google, Meta) and outbound (lead CSVs)',
  'campaigns.new': 'New campaign',
  'campaigns.section.inbound': 'Inbound · Paid campaigns',
  'campaigns.section.outbound': 'Outbound · Lists and sequences',
  'campaigns.field.leads': 'Leads',
  'campaigns.field.qualified': 'Qualified',
  'campaigns.field.cpl': 'CPL',
  'campaigns.field.qualRate': 'Qualification rate',
  'campaigns.field.spend': 'Spend',

  // Calendar
  'calendar.title': 'Calendar',
  'calendar.subtitle': 'Appointments scheduled with human agents · warm transfer and follow-ups',
  'calendar.new': 'New appointment',
  'calendar.upcoming.title': 'Upcoming appointments',
  'calendar.upcoming.subtitle': 'Today and tomorrow',
  'calendar.availability.title': 'Agent availability',

  // Reports
  'reports.title': 'Reports',
  'reports.subtitle': 'Attribution, conversion and cost per policy · last 30 days',
  'reports.kpi.spend': 'Ad spend',
  'reports.kpi.spend.hint': 'Google + Meta',
  'reports.kpi.policies': 'Policies issued',
  'reports.kpi.policies.hint': '+18% vs. last month',
  'reports.kpi.cpa': 'CPA per policy',
  'reports.kpi.cpa.hint': 'Cost per acquisition',
  'reports.kpi.ltv': 'Estimated LTV',
  'reports.kpi.ltv.hint': '24-month average',
  'reports.cpl.title': 'Cost per lead by source',
  'reports.transfers.title': 'Warm transfers · 14 days',
  'reports.attribution.title': 'Performance by source',
  'reports.attribution.subtitle': 'Full attribution: leads → qualified → transferred → issued',
  'reports.col.source': 'Source',
  'reports.col.policies': 'Policies',
  'reports.col.roi': 'ROI',

  // Settings
  'settings.title': 'Settings',
  'settings.subtitle': 'AI agent configuration · scoring, compliance, integrations',
  'settings.section.scoring': 'Scoring rules',
  'settings.section.compliance': 'TCPA · DNC · Compliance',
  'settings.section.language': 'Languages and scripts',
  'settings.section.numbers': 'Numbers and campaigns',
  'settings.section.integrations': 'Integrations · CRM',

  // Auth
  'auth.signIn.title': 'Welcome back',
  'auth.signIn.subtitle': 'Sign in to access the dashboard.',
  'auth.signIn.cta': 'Sign in',
  'auth.signIn.loading': 'Signing in...',
  'auth.email': 'Email',
  'auth.email.placeholder': 'you@email.com',
  'auth.password': 'Password',
  'auth.password.placeholder': '••••••••',
  'auth.forgot': 'Forgot your password?',
  'auth.remember': 'Keep me signed in on this device',
  'auth.or': 'or',
  'auth.google': 'Continue with Google',
  'auth.noAccount': "Don't have an account?",
  'auth.createAccount': 'Create an account',
  'auth.haveAccount': 'Already have an account?',
  'auth.signIn.link': 'Sign in',

  'auth.signUp.title': 'Create your account',
  'auth.signUp.subtitle': 'Start qualifying leads in under 2 minutes.',
  'auth.signUp.cta': 'Create account',
  'auth.signUp.loading': 'Creating account...',
  'auth.fullName': 'Full name',
  'auth.fullName.placeholder': 'Miguel Romo',
  'auth.workEmail': 'Work email',
  'auth.workEmail.placeholder': 'you@company.com',
  'auth.password.create': 'Create a strong password',
  'auth.password.confirm': 'Confirm password',
  'auth.password.confirmPh': 'Repeat your password',
  'auth.password.minChars': 'At least 8 characters',
  'auth.password.upper': 'One uppercase letter',
  'auth.password.number': 'One number',
  'auth.password.symbol': 'One symbol',
  'auth.password.weak': 'Weak',
  'auth.password.ok': 'OK',
  'auth.password.good': 'Good',
  'auth.password.excellent': 'Excellent',
  'auth.terms.pre': 'I accept the',
  'auth.terms.tos': 'Terms of service',
  'auth.terms.and': 'and',
  'auth.terms.privacy': 'Privacy policy',
  'auth.terms.dot': '.',

  'auth.error.fillAll': 'Fill in all fields.',
  'auth.error.bothRequired': 'Enter your email and password.',
  'auth.error.passMismatch': 'Passwords do not match.',
  'auth.error.passWeak': 'Password is not strong enough.',
  'auth.error.terms': 'You must accept the terms and privacy policy.',
  'auth.error.signIn': 'We could not sign you in. Try again.',
  'auth.error.signUp': 'We could not create your account. Try again.',

  'auth.forgot.title': 'Reset password',
  'auth.forgot.subtitle': 'We will send you a secure link to reset your password.',
  'auth.forgot.cta': 'Send recovery link',
  'auth.forgot.loading': 'Sending link...',
  'auth.forgot.error.email': 'Enter your email.',
  'auth.forgot.error.send': 'We could not send the email. Try again.',
  'auth.forgot.sent.title': 'Check your inbox',
  'auth.forgot.sent.body':
    'If the account exists, we sent a link to {email} to reset your password. The link expires in 30 minutes.',
  'auth.forgot.sent.tryOther': 'Try another email',
  'auth.forgot.back': 'Back to sign in',

  'auth.demo.title': 'Demo account',
  'auth.demo.body': 'Use these test credentials to log in:',
  'auth.demo.fill': 'Click to autofill',

  // Auth brand panel (left side of split-screen)
  'auth.brand.title.1': 'Qualify insurance leads',
  'auth.brand.title.2': '24/7 with AI',
  'auth.brand.body':
    'Handle inbound from Google and Meta · run outbound cadences · warm transfer to human agent with structured summary on screen.',
  'auth.brand.h1.title': 'Real warm transfer',
  'auth.brand.h1.desc': 'The bot hands off to the agent with a summary on screen, not just the number.',
  'auth.brand.h2.title': 'Bilingual from second one',
  'auth.brand.h2.desc': 'English and Spanish detected automatically.',
  'auth.brand.h3.title': 'TCPA compliant',
  'auth.brand.h3.desc': 'Documented opt-in, automatic STOP and DNC respected.',
  'auth.brand.footer': '© {year} CallerAI · Chicago, IL',

  // Score / status
  'status.HOT': 'HOT',
  'status.WARM': 'WARM',
  'status.COLD': 'COLD',
  'status.DQ': 'DQ',
};

const es: Dict = {
  // Sidebar nav
  'nav.overview': 'Overview',
  'nav.leads': 'Leads',
  'nav.calls': 'Llamadas',
  'nav.messages': 'Mensajes',
  'nav.campaigns': 'Campañas',
  'nav.calendar': 'Calendario',
  'nav.reports': 'Reportes',
  'nav.settings': 'Configuración',
  'nav.online': 'Agente IA en línea',
  'nav.online.hint': 'Atendiendo inbound · Cadencia outbound activa · TCPA compliant',
  'brand.tagline': 'Seguros Chicago',

  'header.search': 'Buscar lead, teléfono, ZIP, campaña...',
  'header.notifications': 'Notificaciones',
  'header.newLead': 'Nuevo lead',
  'header.profile': 'Mi perfil',
  'header.settings': 'Configuración',
  'header.signOut': 'Cerrar sesión',
  'header.guest': 'Invitado',
  'header.noSession': 'Sin sesión',

  'common.filters': 'Filtros',
  'common.export': 'Exportar',
  'common.exportPdf': 'Exportar PDF',
  'common.uploadCsv': 'Subir CSV',
  'common.save': 'Guardar cambios',
  'common.add': 'Agregar',
  'common.edit': 'Editar',
  'common.delete': 'Eliminar',
  'common.cancel': 'Cancelar',
  'common.confirm': 'Confirmar',
  'common.all': 'Todos',
  'common.today': 'Hoy',
  'common.yesterday': 'Ayer',
  'common.viewDetail': 'Ver detalle',
  'common.viewLead': 'Ver lead',
  'common.send': 'Enviar',
  'common.search': 'Buscar',
  'common.warmTransfer': 'Warm transfer',
  'common.schedule': 'Agendar',
  'common.live': 'EN VIVO',

  'overview.title': 'Overview',
  'overview.subtitle': 'Resumen del agente IA · inbound y outbound · últimos 30 días',
  'overview.kpi.leads': 'Leads totales',
  'overview.kpi.leads.hint': 'Inbound + outbound',
  'overview.kpi.callsToday': 'Llamadas hoy',
  'overview.kpi.callsToday.hint': '32 inbound · 52 outbound',
  'overview.kpi.transfers': 'Warm transfers',
  'overview.kpi.transfers.hint': 'HOT + WARM transferidos',
  'overview.kpi.qualRate': 'Tasa de calificación',
  'overview.kpi.qualRate.hint': 'HOT + WARM / total',
  'overview.kpi.deltaWeek': 'vs. semana pasada',

  'trend.title': 'Leads por estado · 14 días',
  'trend.subtitle': 'Distribución diaria por categoría de score',

  'source.title': 'Atribución por fuente',
  'source.subtitle': 'Leads totales por canal',
  'source.total': 'Total',

  'funnel.title': 'Embudo de conversión',
  'funnel.subtitle': 'De primer contacto a póliza emitida · últimos 30 días',
  'funnel.hover': 'Hover sobre cada etapa',
  'funnel.contacted': 'Contactados',
  'funnel.responded': 'Respondieron',
  'funnel.qualified': 'Calificados',
  'funnel.transferred': 'Transferidos',
  'funnel.policies': 'Pólizas emitidas',
  'funnel.passes': '% pasa',
  'funnel.dropoff': 'drop-off',
  'funnel.closeRate': 'Tasa de cierre',
  'funnel.closeRate.hint': 'Contacto → póliza',
  'funnel.cpa': 'Costo por póliza',
  'funnel.cpa.hint': 'CPA promedio',
  'funnel.qualToClose': 'Calificado → cierre',
  'funnel.qualToClose.hint': 'Solo calificados',

  'activity.title': 'Actividad en vivo',
  'activity.subtitle': 'Últimas interacciones del agente IA',

  'scoredist.title': 'Distribución del scoring',
  'scoredist.subtitle': 'Estado actual de leads en pipeline',

  'leads.title': 'Leads',
  'leads.subtitle.count': '{n} de {total} leads · inbound + outbound',
  'leads.search': 'Buscar por nombre, teléfono, ZIP, email...',
  'leads.empty': 'No hay leads que coincidan con los filtros.',
  'leads.detail.score': 'Score actual',
  'leads.detail.aiSummary': 'Resumen IA',
  'leads.detail.requiredQualifiers': 'Calificadores obligatorios',
  'leads.detail.boosters': 'Sumadores de calidad',
  'leads.detail.disqualifiers': 'Descalificadores',
  'leads.detail.product': 'Producto',
  'leads.detail.source': 'Fuente',
  'leads.detail.premium': 'Prima actual',
  'leads.detail.renewsIn': 'Renueva en',
  'leads.detail.lastContact': 'Último contacto',
  'leads.detail.spanish': 'Español',
  'leads.detail.english': 'Inglés',
  'leads.detail.daysShort': 'días',

  'calls.title': 'Llamadas',
  'calls.subtitle': 'Log completo de llamadas inbound y outbound · grabaciones + transcripts',
  'calls.stats.today': 'Llamadas hoy',
  'calls.stats.today.hint': '+12% vs. ayer',
  'calls.stats.avg': 'Duración promedio',
  'calls.stats.avg.hint': 'min:seg',
  'calls.stats.transfer': 'Tasa de transfer',
  'calls.stats.transfer.hint': 'HOT + WARM',
  'calls.stats.voicemail': 'Voicemail',
  'calls.stats.voicemail.hint': 'outbound',
  'calls.live.title': '3 llamadas activas en este momento',
  'calls.live.subtitle': 'Agente IA atendiendo · puedes intervenir cualquiera',
  'calls.live.cta': 'Ver llamadas en vivo',
  'calls.tab.all': 'Todas',
  'calls.tab.inbound': 'Inbound',
  'calls.tab.outbound': 'Outbound',
  'calls.col.lead': 'Lead',
  'calls.col.direction': 'Dirección',
  'calls.col.language': 'Idioma',
  'calls.col.duration': 'Duración',
  'calls.col.score': 'Score',
  'calls.col.outcome': 'Resultado',
  'calls.col.when': 'Cuándo',

  'messages.title': 'Mensajes',
  'messages.subtitle': 'Conversaciones SMS y email del agente IA · respuestas automáticas y handoff',
  'messages.searchThread': 'Buscar conversación...',
  'messages.placeholder': 'Escribir mensaje o tomar control del bot...',
  'messages.aiHint': 'Sugerencia IA: confirmar horario y agendar warm transfer',

  'campaigns.title': 'Campañas',
  'campaigns.subtitle': 'Inbound (Google, Meta) y outbound (CSV de leads)',
  'campaigns.new': 'Nueva campaña',
  'campaigns.section.inbound': 'Inbound · Campañas pagadas',
  'campaigns.section.outbound': 'Outbound · Listas y secuencias',
  'campaigns.field.leads': 'Leads',
  'campaigns.field.qualified': 'Calificados',
  'campaigns.field.cpl': 'CPL',
  'campaigns.field.qualRate': 'Tasa de calificación',
  'campaigns.field.spend': 'Gasto',

  'calendar.title': 'Calendario',
  'calendar.subtitle': 'Citas agendadas con agentes humanos · warm transfer y follow-ups',
  'calendar.new': 'Nueva cita',
  'calendar.upcoming.title': 'Próximas citas',
  'calendar.upcoming.subtitle': 'Hoy y mañana',
  'calendar.availability.title': 'Disponibilidad de agentes',

  'reports.title': 'Reportes',
  'reports.subtitle': 'Atribución, conversión y costo por póliza · últimos 30 días',
  'reports.kpi.spend': 'Gasto en ads',
  'reports.kpi.spend.hint': 'Google + Meta',
  'reports.kpi.policies': 'Pólizas emitidas',
  'reports.kpi.policies.hint': '+18% vs. mes pasado',
  'reports.kpi.cpa': 'CPA por póliza',
  'reports.kpi.cpa.hint': 'Costo por adquisición',
  'reports.kpi.ltv': 'LTV estimado',
  'reports.kpi.ltv.hint': '24 meses promedio',
  'reports.cpl.title': 'Costo por lead por fuente',
  'reports.transfers.title': 'Warm transfers · 14 días',
  'reports.attribution.title': 'Performance por fuente',
  'reports.attribution.subtitle':
    'Atribución completa: leads → calificados → transferidos → emitidos',
  'reports.col.source': 'Fuente',
  'reports.col.policies': 'Pólizas',
  'reports.col.roi': 'ROI',

  'settings.title': 'Configuración',
  'settings.subtitle': 'Ajustes del agente IA · scoring, compliance, integraciones',
  'settings.section.scoring': 'Reglas de scoring',
  'settings.section.compliance': 'TCPA · DNC · Compliance',
  'settings.section.language': 'Idiomas y guiones',
  'settings.section.numbers': 'Números y campañas',
  'settings.section.integrations': 'Integraciones · CRM',

  'auth.signIn.title': 'Bienvenido de vuelta',
  'auth.signIn.subtitle': 'Inicia sesión para entrar al dashboard.',
  'auth.signIn.cta': 'Iniciar sesión',
  'auth.signIn.loading': 'Entrando...',
  'auth.email': 'Correo electrónico',
  'auth.email.placeholder': 'tu@email.com',
  'auth.password': 'Contraseña',
  'auth.password.placeholder': '••••••••',
  'auth.forgot': '¿Olvidaste tu contraseña?',
  'auth.remember': 'Mantenerme conectado en este dispositivo',
  'auth.or': 'o',
  'auth.google': 'Continuar con Google',
  'auth.noAccount': '¿No tienes cuenta?',
  'auth.createAccount': 'Crear una cuenta',
  'auth.haveAccount': '¿Ya tienes cuenta?',
  'auth.signIn.link': 'Iniciar sesión',

  'auth.signUp.title': 'Crea tu cuenta',
  'auth.signUp.subtitle': 'Comienza a calificar leads en menos de 2 minutos.',
  'auth.signUp.cta': 'Crear cuenta',
  'auth.signUp.loading': 'Creando cuenta...',
  'auth.fullName': 'Nombre completo',
  'auth.fullName.placeholder': 'Miguel Romo',
  'auth.workEmail': 'Correo electrónico de trabajo',
  'auth.workEmail.placeholder': 'tu@empresa.com',
  'auth.password.create': 'Crea una contraseña segura',
  'auth.password.confirm': 'Confirmar contraseña',
  'auth.password.confirmPh': 'Repite tu contraseña',
  'auth.password.minChars': 'Mínimo 8 caracteres',
  'auth.password.upper': 'Una mayúscula',
  'auth.password.number': 'Un número',
  'auth.password.symbol': 'Un símbolo',
  'auth.password.weak': 'Débil',
  'auth.password.ok': 'Aceptable',
  'auth.password.good': 'Buena',
  'auth.password.excellent': 'Excelente',
  'auth.terms.pre': 'Acepto los',
  'auth.terms.tos': 'Términos del servicio',
  'auth.terms.and': 'y la',
  'auth.terms.privacy': 'Política de privacidad',
  'auth.terms.dot': '.',

  'auth.error.fillAll': 'Llena todos los campos.',
  'auth.error.bothRequired': 'Ingresa tu correo y contraseña.',
  'auth.error.passMismatch': 'Las contraseñas no coinciden.',
  'auth.error.passWeak': 'La contraseña debe ser más segura.',
  'auth.error.terms': 'Debes aceptar los términos y la política de privacidad.',
  'auth.error.signIn': 'No pudimos iniciar sesión. Intenta de nuevo.',
  'auth.error.signUp': 'No pudimos crear tu cuenta. Intenta de nuevo.',

  'auth.forgot.title': 'Recuperar contraseña',
  'auth.forgot.subtitle': 'Te enviamos un enlace seguro para restablecerla.',
  'auth.forgot.cta': 'Enviar enlace de recuperación',
  'auth.forgot.loading': 'Enviando enlace...',
  'auth.forgot.error.email': 'Ingresa tu correo electrónico.',
  'auth.forgot.error.send': 'No pudimos enviar el correo. Intenta de nuevo.',
  'auth.forgot.sent.title': 'Revisa tu correo',
  'auth.forgot.sent.body':
    'Si la cuenta existe, te enviamos un enlace a {email} para restablecer tu contraseña. El enlace expira en 30 minutos.',
  'auth.forgot.sent.tryOther': 'Probar con otro correo',
  'auth.forgot.back': 'Volver a iniciar sesión',

  'auth.demo.title': 'Cuenta demo',
  'auth.demo.body': 'Usa estas credenciales de prueba para entrar:',
  'auth.demo.fill': 'Click para autocompletar',

  'auth.brand.title.1': 'Califica leads de seguros',
  'auth.brand.title.2': '24/7 con IA',
  'auth.brand.body':
    'Atiende inbound de Google y Meta · ejecuta cadencias outbound · transfiere en caliente al agente humano con resumen estructurado en pantalla.',
  'auth.brand.h1.title': 'Warm transfer real',
  'auth.brand.h1.desc': 'El bot pasa al agente con resumen en pantalla, no solo el número.',
  'auth.brand.h2.title': 'Bilingüe desde el primer segundo',
  'auth.brand.h2.desc': 'Inglés y español detectados automáticamente.',
  'auth.brand.h3.title': 'TCPA compliant',
  'auth.brand.h3.desc': 'Opt-in documentado, STOP automático y respeto a DNC.',
  'auth.brand.footer': '© {year} CallerAI · Chicago, IL',

  'status.HOT': 'HOT',
  'status.WARM': 'WARM',
  'status.COLD': 'COLD',
  'status.DQ': 'DQ',
};

const dictionaries: Record<Lang, Dict> = { en, es };

interface I18nContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

function getInitial(): Lang {
  if (typeof window === 'undefined') return 'en';
  const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
  if (saved === 'en' || saved === 'es') return saved;
  return 'en'; // default to English
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitial);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  function t(key: string, params?: Record<string, string | number>) {
    const dict = dictionaries[lang];
    let s = dict[key] ?? dictionaries.en[key] ?? key;
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        s = s.replace(`{${k}}`, String(v));
      }
    }
    return s;
  }

  const value: I18nContextValue = {
    lang,
    setLang: setLangState,
    toggle: () => setLangState((l) => (l === 'en' ? 'es' : 'en')),
    t,
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
