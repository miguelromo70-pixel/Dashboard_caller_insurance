# CallerAI · Dashboard de Seguros Chicago

Frontend del dashboard para el agente IA de captación y calificación de leads (auto, casa, bundle) en el área metropolitana de Chicago, IL.

> Este repo contiene **únicamente el front-end** con datos mockeados. La integración con backend, telefonía (Twilio), CRM, atribución de campañas y autenticación real queda pendiente.

## Stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** v3 (con dark/light mode por clase)
- **Framer Motion** para animaciones
- **Recharts** para gráficas
- **Lucide Icons**
- **React Router v6** con rutas protegidas

## Cómo correrlo localmente

```bash
npm install
npm run dev
```

Abre http://localhost:5173. Si no hay sesión te redirige a `/login`.

### Credenciales demo

```
email:    demo@callerai.app
password: demo1234
```

En la pantalla de login hay un banner que rellena estas credenciales con un click. La sesión se guarda en `localStorage` con la clave `caller-auth-user`. En el mock, cualquier otra combinación email/password también es aceptada.

### Idioma e idioma por defecto

La interfaz arranca **en inglés**. El usuario puede cambiar a español desde el toggle de idioma en el header (icono `Languages`). La preferencia se persiste en `localStorage` (`caller-lang`). Los textos de la UI están en `src/lib/i18n.tsx` (diccionario `en` + `es`).

### Otros scripts

```bash
npm run build       # bundle de producción
npm run preview     # servir el bundle ya compilado
npm run lint        # eslint
```

## Estructura

```
src/
├── App.tsx                      # rutas (públicas + protegidas)
├── main.tsx                     # AuthProvider + ThemeProvider + Router
├── index.css                    # Tailwind + utilidades globales
├── hooks/
│   ├── useTheme.tsx             # dark/light, persistido en localStorage
│   └── useAuth.tsx              # MOCK · reemplazar con API real
├── lib/
│   ├── utils.ts                 # cn() + formatters
│   └── mockData.ts              # leads, campañas, funnel, etc.
├── components/
│   ├── auth/
│   │   ├── AuthLayout.tsx       # split-screen branded
│   │   └── ProtectedRoute.tsx
│   ├── layout/
│   │   ├── AppLayout.tsx
│   │   ├── Sidebar.tsx          # navegación principal con animación de pill
│   │   └── Header.tsx           # search + theme toggle + user menu
│   ├── ui/
│   │   ├── Card.tsx             # con glow al hover
│   │   ├── Badge.tsx
│   │   ├── ScoreBadge.tsx       # HOT / WARM / COLD / DQ
│   │   ├── PageHeader.tsx
│   │   └── ThemeToggle.tsx
│   ├── dashboard/
│   │   ├── KpiCard.tsx
│   │   ├── TrendChart.tsx
│   │   ├── SourceChart.tsx
│   │   ├── ConversionFunnel.tsx # SVG con trapezoides animados
│   │   ├── ScoreDistribution.tsx
│   │   └── ActivityFeed.tsx
│   └── leads/
│       ├── LeadRow.tsx
│       └── LeadDetail.tsx       # panel lateral con scoring breakdown
└── pages/
    ├── Login.tsx
    ├── Register.tsx
    ├── ForgotPassword.tsx
    ├── Overview.tsx             # home con KPIs + funnel + actividad
    ├── Leads.tsx
    ├── Calls.tsx
    ├── Messages.tsx             # conversaciones SMS / Email
    ├── Campaigns.tsx            # inbound + outbound
    ├── Calendar.tsx             # vista semanal
    ├── Reports.tsx              # atribución y costos
    └── Settings.tsx             # scoring, TCPA, idioma, números, integraciones
```

## Diseño

- **Marca:** rojo (`brand` en `tailwind.config.js`), blanco, negro y grises neutros
- **Dark / Light mode:** toggle en header. Preferencia persistida en `localStorage` y respeta `prefers-color-scheme` en primer load.
- **Animaciones:** entradas con stagger (Framer Motion), card glow que sigue al cursor, transiciones de tema sin flash (script en `index.html`).
- **Tipografía:** Inter para UI, JetBrains Mono para números (clase `.num`).

## Mock data

Toda la data viene de [`src/lib/mockData.ts`](src/lib/mockData.ts):

- 42 leads con nombres, ZIPs y zonas reales de Chicago
- Mezcla bilingüe (~60% ES, 40% EN)
- Scoring categórico HOT / WARM / COLD / DQ derivado del PDF de diseño
- Campañas inbound (Google, Meta, radio) y outbound (CSV)
- Conversaciones SMS / email con flujos realistas
- Citas de calendario distribuidas en 5 días

## Qué falta (para la programadora que recibe el repo)

### Backend / API
- [ ] Reemplazar `useAuth.tsx` con llamadas reales (sign in, sign up, forgot password, refresh token)
- [ ] Reemplazar `mockData.ts` por fetchers (React Query / SWR sugerido)
- [ ] Endpoints sugeridos:
  - `GET /api/leads?status=&source=&q=`
  - `GET /api/leads/:id`
  - `POST /api/leads/:id/transfer` (warm transfer)
  - `POST /api/leads/:id/schedule`
  - `GET /api/campaigns`
  - `POST /api/campaigns/:id/upload-csv`
  - `GET /api/calls?direction=`
  - `GET /api/calls/:id/recording`
  - `GET /api/calls/:id/transcript`
  - `GET /api/threads` y `POST /api/threads/:id/message`
  - `GET /api/appointments`
  - `GET /api/reports/attribution`
  - `GET/PATCH /api/settings/scoring`
  - `GET/PATCH /api/settings/compliance`

### Integraciones esperadas
- **Telefonía:** Twilio (Voice + SMS) para inbound y outbound
- **Atribución:** Google Ads conversions + Meta CAPI
- **CRM:** sincronizar leads, llamadas y citas
- **Calendario:** Google Calendar / Calendly de los agentes humanos
- **Compliance:** validación de TCPA, integración con DNC federal y estatal

### Realtime
- Activity feed y "llamadas activas" deben venir por WebSocket / SSE
- Notificaciones en el badge del header (header.tsx)

### TCPA / Compliance
- El front ya tiene la UI para los toggles. El backend debe **enforce** estos flags.
- STOP en SMS → registrar en DNC inmediatamente
- Bloquear envíos fuera de horario 8am-9pm hora local del lead

## Convenciones

- Imports con alias `@/` que apunta a `src/`
- Para clases condicionales usar `cn()` de `lib/utils.ts`
- Las páginas reciben los datos de `mockData.ts` directamente — al integrar API, sustituirlos por hooks de fetching
- No hay testing aún; sugerencia: Vitest + React Testing Library

---

Cualquier duda sobre intención de UI, revisar el documento de diseño funcional original (`flujo_agente_ia_seguros_chicago.pdf`).
